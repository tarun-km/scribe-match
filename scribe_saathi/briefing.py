"""Briefing sheet for the scribe, in plain text.

The sheet tells the scribe how to write what the student dictates and what not to
do. The rules here are the core of the job, so they are kept short and fixed.
Translations into local languages go through TRANSLATIONS; English is the fallback.
"""

from __future__ import annotations

from .models import ExamRequest

RULES_EN = (
    "Write exactly what the student dictates, word for word, including mistakes.",
    "Do not correct spelling, grammar or answers.",
    "Do not suggest answers, hints or words.",
    "Read back the question only when the student asks you to.",
    "Tell the invigilator if you cannot hear or understand the student.",
)

TRANSLATIONS: dict[str, dict[str, object]] = {
    # Add reviewed translations here, one entry per language, keyed by the
    # language name as used in requests. Until a translation is reviewed by a
    # native speaker, the English text is used.
}


def briefing_text(request: ExamRequest, language: str | None = None) -> str:
    lang = (language or request.language).strip().lower()
    pack = TRANSLATIONS.get(lang, {})
    rules = pack.get("rules", RULES_EN)
    header = pack.get("header", "Scribe briefing")
    lines = [
        header,
        f"Exam date: {request.exam_date.isoformat()}",
        f"Subject: {request.subject}",
        f"Language: {request.language}",
        "",
        "Rules:",
    ]
    lines += [f"{i}. {rule}" for i, rule in enumerate(rules, start=1)]
    return "\n".join(lines) + "\n"
