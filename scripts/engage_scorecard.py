#!/usr/bin/env python3
"""Weekly comment -> DM -> click -> sign-up scorecard for @getdivvyupp (engage/PLAN.md).

Joins four sources that already live in this repo, one row per ISO week:

  metrics/<date>.json   Reel comment counts from Windsor (`comments`, per Reel, by post week)
  engage/dm-stats.csv   ManyChat counts copied by hand each Monday (counts only, never names)
  funnel/<week>.json    the `instagram_dm` source: people who tapped a DM link and what they did
  followers.csv         follower total per day

and writes engage/scorecard.csv. Stdlib only. Run from the repo root:

  python3 scripts/engage_scorecard.py

This repo is PUBLIC. dm-stats.csv must hold counts only: a row containing "@" or a
keyword that is not one upper-case word is refused and nothing is written.
Exit 0 = written, 1 = bad input.
"""
import csv
import datetime as dt
import glob
import json
import os
import re
import sys

# Indexes into the export's `reach` array. They follow FunnelStages in the app
# (apps/api/internal/services/funnelStages.go): 0 landing, 1 get_started_clicked,
# 6 signed_up, 9 bank_linked.
STAGES = {"dm_landings": 0, "dm_get_started": 1, "dm_signed_up": 6, "dm_bank_linked": 9}
DM_COLUMNS = ["week", "keyword", "comments_matched", "dms_sent", "dm_opened", "link_clicks"]
COUNT_COLUMNS = DM_COLUMNS[2:]
OUT_COLUMNS = (["week", "reel_comments", "keyword_comments", "dms_sent", "dm_opened", "link_clicks"]
               + list(STAGES) + ["follower_change"])
WEEK_RE = re.compile(r"^\d{4}-W\d{2}$")
KEYWORD_RE = re.compile(r"^[A-Z]{2,12}$")


class InputError(Exception):
    pass


def iso_week(day: dt.date) -> str:
    year, week, _ = day.isocalendar()
    return f"{year}-W{week:02d}"


def week_bounds(week: str):
    """Monday and Sunday of an ISO week string."""
    year, num = int(week[:4]), int(week[6:])
    monday = dt.date.fromisocalendar(year, num, 1)
    return monday, monday + dt.timedelta(days=6)


def read_dm_stats(path):
    """{week: {column: total}} summed over keywords. Refuses anything that looks like personal data."""
    out = {}
    if not os.path.exists(path):
        return out
    with open(path, newline="", encoding="utf-8") as fh:
        reader = csv.DictReader(fh)
        if reader.fieldnames != DM_COLUMNS:
            raise InputError(f"{path}: header must be {','.join(DM_COLUMNS)}")
        for n, row in enumerate(reader, start=2):
            if any("@" in (v or "") for v in row.values()) or None in row:
                raise InputError(f"{path} line {n}: counts only, no handles or extra columns")
            if not WEEK_RE.match(row["week"]):
                raise InputError(f"{path} line {n}: week must look like 2026-W49")
            if not KEYWORD_RE.match(row["keyword"]):
                raise InputError(f"{path} line {n}: keyword must be one upper-case word")
            cell = out.setdefault(row["week"], {c: 0 for c in COUNT_COLUMNS})
            for c in COUNT_COLUMNS:
                try:
                    v = int(row[c])
                except (TypeError, ValueError):
                    raise InputError(f"{path} line {n}: {c} must be a whole number") from None
                if v < 0:
                    raise InputError(f"{path} line {n}: {c} must not be negative")
                cell[c] += v
    return out


def read_reel_comments(root):
    """{week: comments} using each Reel's latest non-null comment count, bucketed by post week."""
    latest = {}
    for path in sorted(glob.glob(os.path.join(root, "metrics", "*.json"))):
        with open(path, encoding="utf-8") as fh:
            doc = json.load(fh)
        for reel in doc.get("reels") or []:
            if reel.get("comments") is None or not reel.get("posted"):
                continue
            latest[reel.get("permalink") or reel.get("media_id")] = (reel["posted"], reel["comments"])
    out = {}
    for posted, comments in latest.values():
        week = iso_week(dt.date.fromisoformat(posted))
        out[week] = out.get(week, 0) + comments
    return out


def read_dm_funnel(root):
    """{week: {stage: count}} from the instagram_dm section of weekly funnel exports."""
    out = {}
    for path in sorted(glob.glob(os.path.join(root, "funnel", "*-W*.json"))):
        with open(path, encoding="utf-8") as fh:
            doc = json.load(fh)
        section = doc.get("instagram_dm")
        if not isinstance(section, dict):
            continue
        cell = {k: 0 for k in STAGES}
        for day in section.get("days") or []:
            for src in day.get("sources") or []:
                if src.get("source") != "instagram_dm":
                    continue
                reach = src.get("reach") or []
                for key, idx in STAGES.items():
                    cell[key] += reach[idx] if idx < len(reach) else 0
        out[doc["week"]] = cell
    return out


def read_followers(path):
    """Sorted [(date, count)]."""
    rows = []
    if not os.path.exists(path):
        return rows
    with open(path, newline="", encoding="utf-8") as fh:
        for rec in csv.reader(fh):
            try:
                rows.append((dt.date.fromisoformat(rec[0]), int(rec[1])))
            except (IndexError, ValueError):
                continue  # header or blank line
    return sorted(rows)


def follower_change(followers, week):
    """Followers at the week's last reading minus the last reading before it; None if either is missing."""
    monday, sunday = week_bounds(week)
    before = [c for d, c in followers if d < monday]
    during = [c for d, c in followers if monday <= d <= sunday]
    if not before or not during:
        return None
    return during[-1] - before[-1]


def build_rows(root):
    dm = read_dm_stats(os.path.join(root, "engage", "dm-stats.csv"))
    comments = read_reel_comments(root)
    funnel = read_dm_funnel(root)
    followers = read_followers(os.path.join(root, "followers.csv"))
    rows = []
    for week in sorted(set(dm) | set(comments) | set(funnel)):
        d, f = dm.get(week), funnel.get(week)
        rows.append({
            "week": week,
            "reel_comments": comments.get(week),
            "keyword_comments": d["comments_matched"] if d else None,
            "dms_sent": d["dms_sent"] if d else None,
            "dm_opened": d["dm_opened"] if d else None,
            "link_clicks": d["link_clicks"] if d else None,
            **{k: (f[k] if f else None) for k in STAGES},
            "follower_change": follower_change(followers, week),
        })
    return rows


def run(root):
    try:
        rows = build_rows(root)
    except InputError as e:
        print(f"engage scorecard: {e}; nothing written", file=sys.stderr)
        return 1
    path = os.path.join(root, "engage", "scorecard.csv")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=OUT_COLUMNS, lineterminator="\n")
        w.writeheader()
        for r in rows:
            w.writerow({k: ("" if v is None else v) for k, v in r.items()})
    print(f"wrote {path} ({len(rows)} weeks)")
    return 0


if __name__ == "__main__":  # pragma: no cover
    sys.exit(run(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
