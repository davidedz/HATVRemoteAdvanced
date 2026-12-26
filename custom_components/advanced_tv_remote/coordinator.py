from __future__ import annotations

import logging
import time
from datetime import datetime, timedelta
from pathlib import Path

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util

from .models import Channel, Programme
from .provider import XmlTvProvider, parse_xmltv

_LOGGER = logging.getLogger(__name__)
RETRY_INTERVAL = timedelta(minutes=15)


class EpgCoordinator(DataUpdateCoordinator[dict[str, list[Programme]]]):
    def __init__(self, hass: HomeAssistant, provider: XmlTvProvider, entry_id: str, interval: int, cache_hours: int, config_entry: ConfigEntry | None = None) -> None:
        super().__init__(hass, logger=_LOGGER, config_entry=config_entry, name="Advanced TV Remote EPG", update_interval=timedelta(minutes=interval))
        self.provider = provider
        self.normal_interval = timedelta(minutes=interval)
        self.channels: dict[str, Channel] = {}
        self.cache_path = Path(hass.config.path(".storage", f"advanced_tv_remote_{entry_id}.xml"))
        self.cache_ttl = timedelta(hours=cache_hours)

    async def _async_update_data(self) -> dict[str, list[Programme]]:
        try:
            channels, programmes = await self.provider.async_fetch()
        except Exception as err:
            # Do not wait a whole interval (hours) after a temporary failure.
            self.update_interval = min(self.normal_interval, RETRY_INTERVAL)
            cached = await self.hass.async_add_executor_job(self._read_cache)
            if cached is not None:
                _LOGGER.warning("Unable to update XMLTV data, using the cached guide: %r", err)
                self.channels, programmes = await self.hass.async_add_executor_job(parse_xmltv, cached)
                return programmes
            raise UpdateFailed(f"Unable to update XMLTV data and no valid cache is available: {err!r}") from err
        self.update_interval = self.normal_interval
        self.channels = channels
        if self.provider.last_payload is not None:
            try:
                await self.hass.async_add_executor_job(self._write_cache, self.provider.last_payload)
            except OSError as err:
                _LOGGER.warning("Unable to write the XMLTV cache: %s", err)
        return programmes

    def _write_cache(self, payload: bytes) -> None:
        self.cache_path.parent.mkdir(parents=True, exist_ok=True)
        self.cache_path.write_bytes(payload)

    def _read_cache(self) -> bytes | None:
        if not self.cache_path.exists():
            return None
        age = timedelta(seconds=time.time() - self.cache_path.stat().st_mtime)
        return self.cache_path.read_bytes() if age <= self.cache_ttl else None

    def programme_pair(self, channel_id: str, now: datetime | None = None) -> tuple[Programme | None, Programme | None]:
        now = now or dt_util.now()
        items = self.data.get(channel_id, []) if self.data else []
        # Feeds may contain overlaps: the most recently started programme wins.
        current = next((p for p in reversed(items) if p.start <= now < p.stop), None)
        following = next((p for p in items if p.start >= (current.stop if current else now)), None)
        return current, following

    def schedule(self, channel_id: str, duration: timedelta, now: datetime | None = None) -> list[Programme]:
        """Return the programme on air, if any, and those starting within duration."""
        now = now or dt_util.now()
        current, _ = self.programme_pair(channel_id, now)
        start = current.stop if current else now
        items = self.data.get(channel_id, []) if self.data else []
        upcoming = [p for p in items if start <= p.start < now + duration]
        return [current, *upcoming] if current else upcoming
