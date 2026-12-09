import csv
import json

import pytest

import engage_scorecard as es

HEADER = ",".join(es.DM_COLUMNS) + "\n"


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)


def write_json(path, doc):
    write(path, json.dumps(doc))


def read_out(root):
    with open(root / "engage" / "scorecard.csv", newline="") as fh:
        return list(csv.DictReader(fh))


def reach(landed, started, signed, bank):
    r = [0] * 14
    r[0], r[1], r[6], r[9] = landed, started, signed, bank
    return r


def seed(root):
    write(root / "engage" / "dm-stats.csv", HEADER
          + "2026-W49,CALL,4,4,3,2\n"
          + "2026-W49,PLAN,2,2,1,1\n")
    # Two pulls of the same Reel: the later count wins. A null count is ignored.
    write_json(root / "metrics" / "2026-12-01.json", {"reels": [
        {"permalink": "p1", "posted": "2026-11-30", "comments": 3},
        {"permalink": "p2", "posted": "2026-12-01", "comments": None},
        {"permalink": "p3", "posted": None, "comments": 9},
    ]})
    write_json(root / "metrics" / "2026-12-02.json", {"reels": [
        {"permalink": "p1", "posted": "2026-11-30", "comments": 5},
        {"media_id": "m4", "posted": "2026-12-02", "comments": 1},
    ]})
    write_json(root / "metrics" / "2026-11-20.json", {"date": "2026-11-20"})  # older file: no reels key
    write_json(root / "funnel" / "2026-W49.json", {"week": "2026-W49", "instagram_dm": {"days": [
        {"date": "2026-11-30", "sources": [
            {"source": "instagram_dm", "reach": reach(3, 2, 1, 0)},
            {"source": "instagram", "reach": reach(50, 9, 9, 9)},
        ]},
        {"date": "2026-12-01", "sources": [{"source": "instagram_dm", "reach": [1, 1]}]},
        {"date": "2026-12-02"},
    ]}})
    write_json(root / "funnel" / "2026-W48.json", {"week": "2026-W48", "instagram": {"days": []}})
    write(root / "followers.csv", "date,followers_count\n2026-11-28,4\n2026-11-29,5\n\n2026-12-01,9\n2026-12-03,12\n")


def test_joins_all_sources_into_one_row_per_week(tmp_path, capsys):
    seed(tmp_path)
    assert es.run(str(tmp_path)) == 0
    rows = read_out(tmp_path)
    assert [r["week"] for r in rows] == ["2026-W49"]
    r = rows[0]
    assert r["reel_comments"] == "6"            # p1's latest 5 + m4's 1
    assert (r["keyword_comments"], r["dms_sent"], r["dm_opened"], r["link_clicks"]) == ("6", "6", "4", "3")
    assert (r["dm_landings"], r["dm_get_started"], r["dm_signed_up"], r["dm_bank_linked"]) == ("4", "3", "1", "0")
    assert r["follower_change"] == "7"          # 12 at week end minus 5 before Monday
    assert "1 weeks" in capsys.readouterr().out


def test_missing_sources_leave_cells_blank(tmp_path):
    write_json(tmp_path / "metrics" / "2026-12-02.json", {"reels": [
        {"permalink": "p1", "posted": "2026-12-02", "comments": 2}]})
    assert es.run(str(tmp_path)) == 0
    r = read_out(tmp_path)[0]
    assert r["reel_comments"] == "2"
    assert r["dms_sent"] == "" and r["dm_signed_up"] == "" and r["follower_change"] == ""


def test_empty_repo_writes_header_only(tmp_path):
    assert es.run(str(tmp_path)) == 0
    assert read_out(tmp_path) == []


def test_follower_change_needs_a_reading_before_and_during():
    f = [(es.dt.date(2026, 12, 1), 9)]
    assert es.follower_change(f, "2026-W49") is None
    f = [(es.dt.date(2026, 11, 29), 5)]
    assert es.follower_change(f, "2026-W49") is None


@pytest.mark.parametrize("body, message", [
    ("week,keyword\n", "header must be"),
    (HEADER + "2026-W49,CALL,1,1,1,1,@someone\n", "counts only"),
    (HEADER + "2026-W49,@someone,1,1,1,1\n", "counts only"),
    (HEADER + "Dec 1,CALL,1,1,1,1\n", "week must look like"),
    (HEADER + "2026-W49,call me,1,1,1,1\n", "one upper-case word"),
    (HEADER + "2026-W49,CALL,one,1,1,1\n", "whole number"),
    (HEADER + "2026-W49,CALL,1,1,1,\n", "whole number"),
    (HEADER + "2026-W49,CALL,1,-1,1,1\n", "must not be negative"),
])
def test_bad_dm_stats_write_nothing(tmp_path, capsys, body, message):
    write(tmp_path / "engage" / "dm-stats.csv", body)
    assert es.run(str(tmp_path)) == 1
    assert not (tmp_path / "engage" / "scorecard.csv").exists()
    assert message in capsys.readouterr().err


def test_week_bounds_and_iso_week_agree():
    monday, sunday = es.week_bounds("2026-W53")
    assert (monday.isoformat(), sunday.isoformat()) == ("2026-12-28", "2027-01-03")
    assert es.iso_week(sunday) == "2026-W53"
