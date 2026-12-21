import unittest
from datetime import date

from scribe_saathi.briefing import briefing_text
from scribe_saathi.matching import check, lead_time_ok, match
from scribe_saathi.models import ExamRequest, Volunteer

EXAM = date(2027, 3, 10)


def request(**overrides):
    base = dict(
        request_id="R1",
        exam_date=EXAM,
        subject="Mathematics",
        language="Hindi",
        city="Pune",
        student_class=10,
    )
    base.update(overrides)
    return ExamRequest(**base)


def volunteer(vid="V1", **overrides):
    base = dict(
        volunteer_id=vid,
        city="Pune",
        subjects=frozenset({"Mathematics", "Science"}),
        languages=frozenset({"Hindi", "English"}),
        completed_class=11,
        available_dates=frozenset({EXAM}),
        vetted=True,
        reliability=0.5,
    )
    base.update(overrides)
    return Volunteer(**base)


class CheckTests(unittest.TestCase):
    def test_eligible_volunteer_passes(self):
        v = check(request(), volunteer())
        self.assertTrue(v.eligible)
        self.assertEqual(v.reasons, ())

    def test_each_rule_rejects_with_reason(self):
        cases = {
            "vetted": volunteer(vetted=False),
            "different city": volunteer(city="Delhi"),
            "subject not covered": volunteer(subjects=frozenset({"History"})),
            "language not covered": volunteer(languages=frozenset({"English"})),
            "below required": volunteer(completed_class=10),
            "available on exam date": volunteer(available_dates=frozenset()),
        }
        for expected, v in cases.items():
            with self.subTest(expected):
                verdict = check(request(), v)
                self.assertFalse(verdict.eligible)
                self.assertTrue(any(expected in r for r in verdict.reasons), verdict.reasons)

    def test_matching_is_case_insensitive(self):
        v = volunteer(city="pune", subjects=frozenset({"mathematics"}), languages=frozenset({"hindi"}))
        self.assertTrue(check(request(), v).eligible)

    def test_explicit_min_class_overrides_default(self):
        req = request(min_scribe_completed_class=12)
        self.assertFalse(check(req, volunteer(completed_class=11)).eligible)
        self.assertTrue(check(req, volunteer(completed_class=12)).eligible)


class MatchTests(unittest.TestCase):
    def test_offers_ranked_by_reliability_then_id(self):
        vs = [
            volunteer("B", reliability=0.9),
            volunteer("A", reliability=0.9),
            volunteer("C", reliability=0.2),
        ]
        offers, rejections = match(request(), vs)
        self.assertEqual([o.volunteer_id for o in offers], ["A", "B", "C"])
        self.assertEqual(rejections, [])

    def test_rejections_keep_reasons(self):
        offers, rejections = match(request(), [volunteer("X", city="Delhi")])
        self.assertEqual(offers, [])
        self.assertEqual(rejections[0].volunteer_id, "X")
        self.assertIn("different city", rejections[0].reasons)


class LeadTimeTests(unittest.TestCase):
    def test_lead_time(self):
        self.assertTrue(lead_time_ok(request(), date(2027, 2, 24)))   # 14 days
        self.assertFalse(lead_time_ok(request(), date(2027, 2, 25)))  # 13 days


class BriefingTests(unittest.TestCase):
    def test_briefing_contains_core_rules_and_no_student_identifiers(self):
        text = briefing_text(request())
        self.assertIn("word for word", text)
        self.assertIn("2027-03-10", text)
        self.assertNotIn("R1", text)  # request id is internal, not printed


if __name__ == "__main__":
    unittest.main()
