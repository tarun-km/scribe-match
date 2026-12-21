"""Command-line entry point: match one request against a volunteer file.

Usage:
    python -m scribe_saathi match request.json volunteers.json [--today YYYY-MM-DD]
"""

from __future__ import annotations

import argparse
import json
import sys
from datetime import date

from .briefing import briefing_text
from .matching import lead_time_ok, match
from .models import ExamRequest, Volunteer


def load_request(path: str) -> ExamRequest:
    with open(path, encoding="utf-8") as f:
        d = json.load(f)
    return ExamRequest(
        request_id=d["request_id"],
        exam_date=date.fromisoformat(d["exam_date"]),
        subject=d["subject"],
        language=d["language"],
        city=d["city"],
        student_class=int(d["student_class"]),
        min_scribe_completed_class=d.get("min_scribe_completed_class"),
    )


def load_volunteers(path: str) -> list[Volunteer]:
    with open(path, encoding="utf-8") as f:
        rows = json.load(f)
    return [
        Volunteer(
            volunteer_id=r["volunteer_id"],
            city=r["city"],
            subjects=frozenset(r["subjects"]),
            languages=frozenset(r["languages"]),
            completed_class=int(r["completed_class"]),
            available_dates=frozenset(date.fromisoformat(x) for x in r["available_dates"]),
            vetted=bool(r["vetted"]),
            reliability=float(r.get("reliability", 0.5)),
        )
        for r in rows
    ]


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="scribe_saathi")
    sub = parser.add_subparsers(dest="command", required=True)
    m = sub.add_parser("match", help="offer volunteers for one request")
    m.add_argument("request")
    m.add_argument("volunteers")
    m.add_argument("--today", default=date.today().isoformat(), help="YYYY-MM-DD, for lead time")
    args = parser.parse_args(argv)

    req = load_request(args.request)
    volunteers = load_volunteers(args.volunteers)
    today = date.fromisoformat(args.today)
    offers, rejections = match(req, volunteers)

    print(f"Request {req.request_id}: {len(offers)} offer(s), {len(rejections)} rejected")
    if not lead_time_ok(req, today):
        print(f"WARNING: exam is in under 14 days ({(req.exam_date - today).days} days). Act now.")
    for v in offers:
        print(f"  OFFER   {v.volunteer_id}")
    for v in rejections:
        print(f"  REJECT  {v.volunteer_id}: {'; '.join(v.reasons)}")
    print()
    print(briefing_text(req))
    return 0


if __name__ == "__main__":
    sys.exit(main())
