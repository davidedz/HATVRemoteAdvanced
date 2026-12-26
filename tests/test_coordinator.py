"""Coordinator tests; they need the homeassistant package but no running instance."""
import asyncio
import os
import tempfile
import time
from datetime import datetime, timedelta, timezone
from types import SimpleNamespace

import pytest

pytest.importorskip("homeassistant")

from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import UpdateFailed

from custom_components.advanced_tv_remote import async_setup_entry
from custom_components.advanced_tv_remote import config_flow, coordinator as module, websocket
from custom_components.advanced_tv_remote.const import DOMAIN
from custom_components.advanced_tv_remote.provider import XmlTvProvider

START = datetime(2026, 1, 1, 12, tzinfo=timezone.utc)


def feed(*programmes):
    return ("<tv><channel id='a'><display-name>A</display-name></channel>" + "".join(
        f"<programme channel='a' start='{s:%Y%m%d%H%M%S} +0000' stop='{e:%Y%m%d%H%M%S} +0000'><title>{t}</title></programme>"
        for s, e, t in programmes) + "</tv>").encode()


GOOD = feed((START, START + timedelta(hours=1), "Good"))


class Provider(XmlTvProvider):
    def __init__(self, payload=GOOD):
        super().__init__(None, "")
        self.payload = payload
        self.calls = 0

    async def async_download(self):
        self.calls += 1
        if isinstance(self.payload, Exception):
            raise self.payload
        return self.payload


def run(test):
    async def main():
        with tempfile.TemporaryDirectory() as folder:
            hass = HomeAssistant(folder)
            try:
                await test(hass)
            finally:
                await hass.async_stop(force=True)
    asyncio.run(main())


def make(hass, provider):
    return module.EpgCoordinator(hass, provider, "id", 360, 24)


def test_setup_schedules_periodic_refresh(monkeypatch):
    async def check(hass):
        provider = Provider()
        created = []

        def factory(*args):
            assert args[-1] is entry
            item = make(hass, provider)
            item.update_interval = item.normal_interval = timedelta(seconds=0.1)
            item.async_config_entry_first_refresh = item.async_refresh
            created.append(item)
            return item

        monkeypatch.setattr("custom_components.advanced_tv_remote.EpgCoordinator", factory)
        monkeypatch.setattr("custom_components.advanced_tv_remote.async_get_clientsession", lambda _: None)
        unload = []
        entry = SimpleNamespace(
            data={"url": "x"}, options={}, entry_id="id", async_on_unload=unload.append,
            add_update_listener=lambda _: lambda: None,
        )
        assert await async_setup_entry(hass, entry)
        assert hass.data[DOMAIN]["id"] is created[0]
        for _ in range(60):
            await asyncio.sleep(0.1)
            if provider.calls >= 3:
                break
        assert provider.calls >= 3
        for callback in unload:
            callback()
        await asyncio.sleep(0.2)
        calls = provider.calls
        await asyncio.sleep(1.5)
        assert provider.calls == calls
    run(check)


@pytest.mark.parametrize("bad", [OSError("offline"), b"<tv></tv>", b"<html"])
def test_failure_uses_cache_and_retries_soon(bad):
    async def check(hass):
        provider = Provider()
        item = make(hass, provider)
        await item._async_update_data()
        provider.payload = bad
        data = await item._async_update_data()
        assert data["a"][0].title == "Good"
        assert item.update_interval == timedelta(minutes=15)
        provider.payload = GOOD
        await item._async_update_data()
        assert item.update_interval == timedelta(minutes=360)
        # An expired cache must not be served.
        old = time.time() - 24 * 3600 - 60
        os.utime(item.cache_path, (old, old))
        provider.payload = bad
        with pytest.raises(UpdateFailed):
            await item._async_update_data()
    run(check)


def test_cache_write_error_keeps_new_data(monkeypatch):
    async def check(hass):
        item = make(hass, Provider())

        def fail(_):
            raise OSError("disk full")
        monkeypatch.setattr(item, "_write_cache", fail)
        assert (await item._async_update_data())["a"][0].title == "Good"
    run(check)


def test_overlap_prefers_most_recent_programme():
    async def check(hass):
        item = make(hass, Provider(feed(
            (START, START + timedelta(hours=3), "Old"),
            (START + timedelta(hours=1), START + timedelta(hours=2), "New"),
            (START + timedelta(hours=2), START + timedelta(hours=4), "Next"),
        )))
        item.data = await item._async_update_data()
        current, following = item.programme_pair("a", START + timedelta(minutes=90))
        assert (current.title, following.title) == ("New", "Next")
    run(check)


def test_schedule_starts_on_air_and_is_limited():
    async def check(hass):
        item = make(hass, Provider(feed(
            (START - timedelta(hours=1), START, "Past"),
            (START, START + timedelta(hours=1), "Now"),
            (START + timedelta(hours=1), START + timedelta(hours=2), "Next"),
            (START + timedelta(hours=5), START + timedelta(hours=6), "Late"),
        )))
        assert item.schedule("a", timedelta(hours=24)) == []
        item.data = await item._async_update_data()

        def titles(hours, now):
            return [p.title for p in item.schedule("a", timedelta(hours=hours), now)]
        assert titles(3, START + timedelta(minutes=30)) == ["Now", "Next"]
        assert titles(24, START + timedelta(minutes=30)) == ["Now", "Next", "Late"]
        # Nothing on air, and an unknown channel.
        assert titles(24, START + timedelta(hours=3)) == ["Late"]
        assert item.schedule("missing", timedelta(hours=24), START) == []
    run(check)


def test_schedule_websocket(monkeypatch):
    async def check(hass):
        item = make(hass, Provider())
        item.data = await item._async_update_data()
        monkeypatch.setattr(module.dt_util, "now", lambda: START)
        hass.data[DOMAIN] = {"id": item}
        results, errors = [], []
        connection = SimpleNamespace(send_result=lambda _, r: results.append(r), send_error=lambda *a: errors.append(a))
        message = {"id": 1, "type": "advanced_tv_remote/schedule", "config_entry_id": "id", "channel_id": "a"}
        handler = websocket.websocket_schedule
        message = handler._ws_schema(message)
        assert message["hours"] == 24
        await handler.__wrapped__(hass, connection, message)
        assert results[0]["channel"]["name"] == "A"
        assert [p["title"] for p in results[0]["programmes"]] == ["Good"]
        await handler.__wrapped__(hass, connection, {**message, "config_entry_id": "gone"})
        assert len(results) == 1 and errors[0][1] == "not_found"
    run(check)


def test_options_flow_does_not_set_read_only_config_entry():
    flow = config_flow.AdvancedTvRemoteConfigFlow.async_get_options_flow(SimpleNamespace())
    assert "config_entry" not in vars(flow)
