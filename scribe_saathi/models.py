"""Data model for the Scribe Saathi first slice.

Privacy: a request carries only what matching and the briefing need. No student
name, school or contact details are stored here. Volunteers are identified by an
opaque id, and phone numbers stay out of this module.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date


@dataclass(frozen=True)
class ExamRequest:
    """A student's need for a scribe for one exam paper."""

    request_id: str
    exam_date: date
    subject: str
    language: str
    city: str
    student_class: int  # class being examined, e.g. 10 or 12
    # Lowest completed class a scribe must have. Defaults to one class above the
    # student's. Board rules differ and must be checked by the operator before use.
    min_scribe_completed_class: int | None = None

    @property
    def required_scribe_class(self) -> int:
        if self.min_scribe_completed_class is not None:
            return self.min_scribe_completed_class
        return self.student_class + 1


@dataclass(frozen=True)
class Volunteer:
    """A vetted volunteer who can act as a scribe."""

    volunteer_id: str
    city: str
    subjects: frozenset[str]
    languages: frozenset[str]
    completed_class: int
    available_dates: frozenset[date]
    vetted: bool  # safeguarding and identity checks completed by the operator
    reliability: float = 0.5  # 0 to 1, updated from post-exam feedback
    extra: dict = field(default_factory=dict, compare=False)


@dataclass(frozen=True)
class Verdict:
    volunteer_id: str
    eligible: bool
    reasons: tuple[str, ...]  # why it failed, or an empty tuple when eligible
