# Step 2: What exists, and what the rules say

Checked on 28 December 2026 from public pages. No app was installed or tested. "Not mentioned" means the page does not say it, not that the feature is missing.

## Finding that changes our assumptions

The problem statement says there is "no open platform" for matching. **At least two free apps already match scribes with students**: Scribe Finder and Scribe4.Me. We found no source code for either, and both are aimed at blind students. The remaining gap is narrower than we thought: checking the level rules, briefing, backup scribes, Indian-language screens and dyslexia. Talk to both teams before building further. Partnering may serve students better than a third app.

## Products

| Product | Features | Does well | Does badly, or not mentioned |
|---|---|---|---|
| [Scribe4.Me](https://apps.apple.com/bb/app/scribe4-me/id6742074403) ([Product Hunt](https://www.producthunt.com/posts/scribe4-me)) | Post an exam with date, time, place and subject; scribes nearby show interest; chat; ratings | Free, active in 2025, talkback fixes. Its maker reports about 300 students and 100 volunteers | App Store lists English only. Not mentioned: level rules, reminders, briefing, backup. Links name, contact and rough location to the user |
| [Scribe Finder](https://www.thehansindia.com/hans/young-hans/making-visually-impaired-students-happy-606335) | Search nearby, or broadcast a request with place, date, language and centre | Free, Android, talkback. Reported 3,000+ volunteers in 2020 | We could not confirm it is still running. Not mentioned: level rules, reminders, briefing, backup |
| [Volunteer Planner](https://github.com/coders4help/volunteer_planner) | Organisations, places and shifts; volunteers pick shifts | Open source (AGPL-3.0), translatable, used in real crises | General purpose. Needs a server. Nothing about exams or eligibility |
| [VRMS](https://github.com/hackforla/VRMS) | Volunteer sign-up, attendance and retention | Open source, tracks who turns up | General purpose. Needs a server. Its page gives two different licences |
| [CiviVolunteer](https://civicrm.org/node/2288) (search listing only) | Sign-up, scheduling and volunteer records inside CiviCRM | Fits charities that already use CiviCRM | Heavy to set up. Nothing about exams |
| NGO and college networks, such as [those in these reports](https://www.thenewsminute.com/article/visually-impaired-bengaluru-students-struggle-find-scribes-colleges-play-their-own-rules) | A person finds a scribe by phone and message | Trust, local knowledge, real vetting | Hard to search. [Reports](https://www.thenewsminute.com/article/why-exam-season-nightmare-students-visual-impairments-and-scribes-126425) of scribes not turning up and getting no subject briefing |

## Who may be a scribe (DRAFT: needs expert review)

This decides who can be matched at all, so we read the originals.

| Exam | Rule | Source |
|---|---|---|
| CBSE Class 10 and 12, own scribe | One step **below** the student. We read this as Class 9 for Class 10, and Class 11 for Class 12 | [CBSE circular, 12 April 2019](https://www.cbse.gov.in/cbsenew/list-of-circulars-related-to-student/CWSN%20April%202019.pdf), item 3(iii) |
| CBSE, scribe from the centre | Matriculation or above, and not above the exam's minimum qualification | Same, item 3(ii) |
| Entrance and job exams | Two to three academic years below the minimum qualification. The exam body provides the scribe; an own scribe only if it cannot | [DEPwD memo, 1 August 2025](https://tgtet.aptonline.in/Documents/PWD-F.No.p-13013-75-2023-Policy-DD-III_01082025.pdf), para 5B |
| State boards, colleges | **Not checked.** The app guesses one step below and says so. The 2025 memo says it does not cover these exams (para 2) | None |

Also used: one scribe per subject, change allowed in an emergency, and meeting the scribe two days before (CBSE item 3); no conflict of interest, not a candidate in the same exam, one candidate per own scribe (2025 memo, 5B xi to xiv); at least 20 extra minutes an hour (2025 memo, para 6; CBSE item 2).

**Limits of this check**

- The CBSE circular is from 2019. We did not find a newer one, but there may be one.
- A 10 September 2025 clarification to the memo is [reported in the news](https://news.careers360.com/ssc-restores-own-scribe-facility-for-pwbd-candidates-applies-exams-notified-december-31-new-age-limit-aadhaar-verification-rules/amp). We could not read it, or the article. It may bring back own scribes for some exams.
- "One step below" could mean "exactly one" or "at least one". We use exactly one, the stricter reading.

**What this means:** the usual helper, a graduate volunteer, is often not allowed. For CBSE own scribes the volunteers needed are school students, so most are under 18. A real service needs guardians and schools involved.

## Correction

The first version of this repo (commit `7b5a3bc`, never released) required a scribe *above* the student's class. That was wrong, and would have offered scribes CBSE rejects. It has been replaced.
