"""Rule-based matching of exam requests to volunteers.

Every rule is explicit so an NGO operator can read why a volunteer was or was not
offered. Matching is deterministic: the same inputs always give the same ranking.
"""

from __future__ import annotations

from collections.abc import Iterable

from .models import ExamRequest, Verdict, Volunteer

# Operators aim to confirm a scribe at least this many days before the exam.
LEAD_TIME_DAYS = 14


def check(request: ExamRequest, volunteer: Volunteer) -> Verdict:
    """Return whether one volunteer can be offered this request, with reasons."""
    reasons: list[str] = []

    if not volunteer.vetted:
        reasons.append("not vetted (safeguarding and identity checks incomplete)")
    if volunteer.city.strip().lower() != request.city.strip().lower():
        reasons.append("different city")
    if request.subject.strip().lower() not in {s.strip().lower() for s in volunteer.subjects}:
        reasons.append("subject not covered")
    if request.language.strip().lower() not in {l.strip().lower() for l in volunteer.languages}:
        reasons.append("language not covered")
    if volunteer.completed_class < request.required_scribe_class:
        reasons.append(
            f"completed class {volunteer.completed_class} is below required "
            f"{request.required_scribe_class}"
        )
    if request.exam_date not in volunteer.available_dates:
        reasons.append("not available on exam date")

    return Verdict(volunteer.volunteer_id, not reasons, tuple(reasons))


def match(request: ExamRequest, volunteers: Iterable[Volunteer]) -> tuple[list[Verdict], list[Verdict]]:
    """Split volunteers into (offers, rejections).

    Offers are ranked by reliability (highest first), then by volunteer_id so the
    order is stable. Rejections keep their reasons for the operator.
    """
    by_id = {v.volunteer_id: v for v in volunteers}
    verdicts = [check(request, v) for v in by_id.values()]
    offers = [verdict for verdict in verdicts if verdict.eligible]
    rejections = [verdict for verdict in verdicts if not verdict.eligible]

    offers.sort(key=lambda verdict: (-by_id[verdict.volunteer_id].reliability, verdict.volunteer_id))
    rejections.sort(key=lambda verdict: verdict.volunteer_id)
    return offers, rejections


def days_until_exam(request: ExamRequest, today) -> int:
    return (request.exam_date - today).days


def lead_time_ok(request: ExamRequest, today) -> bool:
    """True when there is enough time to confirm a scribe (see LEAD_TIME_DAYS)."""
    return days_until_exam(request, today) >= LEAD_TIME_DAYS
