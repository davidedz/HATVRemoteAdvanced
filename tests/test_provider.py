from datetime import timezone
from custom_components.advanced_tv_remote.provider import parse_xmltv


def test_parse_xmltv():
    data=b'''<tv><channel id="rai1"><display-name>Rai 1</display-name><icon src="https://example/rai1.png"/></channel><programme channel="rai1" start="20260101120000 +0000" stop="20260101130000 +0000"><title lang="it">TG1</title><category>News</category></programme></tv>'''
    channels,programmes=parse_xmltv(data)
    assert channels["rai1"].name=="Rai 1"
    assert programmes["rai1"][0].title=="TG1"
    assert programmes["rai1"][0].start.tzinfo==timezone.utc


def _feed(*channels):
    body = "".join(f'<channel id="{cid}"><display-name>{name}</display-name></channel>' for cid, name, _ in channels)
    body += "".join(
        f'<programme channel="{cid}" start="20260101120000 +0000" stop="20260101130000 +0000"><title>{title}</title></programme>'
        for cid, _, title in channels if title
    )
    return f"<tv>{body}</tv>".encode()


def test_empty_duplicate_channel_uses_schedule_of_its_twin():
    _, programmes = parse_xmltv(_feed(
        ("rt160", "Real Time HD  160", None), ("rt", "Real Time", "Cake"),
        ("g167", "GIALLO HD  167", None), ("g", "Giallo TV", "Marleau"),
    ))
    assert programmes["rt160"][0].title == "Cake"
    assert programmes["g167"][0].title == "Marleau"


def test_different_channels_are_not_merged():
    _, programmes = parse_xmltv(_feed(
        ("d1", "Discovery +1", None), ("d", "Discovery", "A"),
        ("s251", "Sky Sport  251", None), ("s", "Sky Sport", "B"), ("s4k", "Sky Sport 4K", "C"),
        ("own", "Discovery HD", "Own"),
    ))
    assert "d1" not in programmes and "s251" not in programmes
    assert programmes["own"][0].title == "Own"
