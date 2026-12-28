# Scribe Saathi (working name)

> A volunteer matching and briefing tool that connects students who need an exam scribe or reader with trained volunteers by subject, language and city.

Part of the **[Open-Source Arena](https://github.com/tarun-km/opensource-arena)**: free, open-source tools that help disabled people live independently. Read [why this exists](ABOUT.md).

Status: **Build**: a real gap remains, and this project designs and builds the answer.

## At a glance

| Metric | Value |
|---|---|
| Problems solved | 1 |
| Highest priority | 48/125 |
| Average severity / reach / feasibility | 4.0 / 3.0 / 4.0 (out of 5) |
| How well existing tools cover it | 2.0/5 on average (lower = bigger gap) |
| People it serves | Dyslexia |
| India-specific problems | 1 of 1 |
| Estimated effort for v1 | M (1-3 months) |
| Problems backed by published sources | 1 of 1 (3 citations) |

## Who it is for

A Class 10/12 or college student with dyslexia or dysgraphia, eligible for a scribe, in a city where the school offers none and finding one takes weeks.

## The one job it must do flawlessly

Find, confirm and brief an eligible scribe for a specific exam date, subject and language.

## Version 1

- Student request with exam, subject, language, date, city
- Volunteer profile with subject, language, eligibility vs board rules (e.g. academic level)
- Matching and confirmation with reminders
- Briefing sheet for scribe (how to write verbatim, what not to help with) in local language
- Post-exam feedback and volunteer reliability score

**Deliberately not in v1:**

- Speech-to-text exam mode
- Payments
- Board integration

## Run the MVP

No install and no internet needed. Open `app/index.html` in a browser, or serve it so that it can be installed and used offline:

```powershell
python -m http.server 8000 --bind 127.0.0.1 --directory app
```

Then open <http://127.0.0.1:8000>. Run the tests (Node 20 or newer):

```powershell
node --test tests/
```

**Try this:** Coordinator > *Maths, Class 10* > tick the box > *Ask Asha* > *Said yes* > ask Ravi as backup > *Said yes* > on Asha choose *Cannot come*. Ravi becomes the scribe.

| | |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Ask for a scribe](docs/screenshots/request.png) |
| ![My exam](docs/screenshots/my-exam.png) | ![Join as a volunteer](docs/screenshots/volunteer.png) |
| ![Coordinator list](docs/screenshots/coordinator.png) | ![Matching with reasons](docs/screenshots/match.png) |
| ![Reminders](docs/screenshots/reminders.png) | ![Scribe briefing](docs/screenshots/briefing.png) |

![Four screens on a phone](docs/screenshots/phone.png)

### What works

- Student request, volunteer sign-up, identity check, matching with reasons, ask and confirm, backup, reminders, briefing with quick check, result after the exam
- English and Hindi screens, three text sizes, extra spacing, listen (if the device has a voice), print
- Data stays in the browser. You can save a copy, load it, or delete everything

### What is mock

- All people and exams are made up
- Student, volunteer and coordinator share **one browser**. There is no server and no sign-in, so anyone using that browser can see and change everything
- The app sends nothing. The coordinator copies the message, or opens WhatsApp or SMS, and records the reply by hand
- "I checked their identity" is only a button. It is not a vetting process

### What is not built or not checked

- **DRAFT rules.** Who may be a scribe comes from [two official documents](docs/mvp/02-landscape.md#who-may-be-a-scribe-draft-needs-expert-review). No lawyer or exam body has checked our reading. State board and college rules are a guess, and marked as one
- **DRAFT Hindi.** Machine-drafted, not checked by a native speaker
- **Not tested with disabled users, volunteers or an NGO**, or with a screen reader, or on a real phone
- Do not use it for a real student yet

More: [problem](docs/mvp/01-problem.md), [landscape and rules](docs/mvp/02-landscape.md), [solution](docs/mvp/03-solution.md). All app text is in [app/strings.js](app/strings.js).

## Usability bar (non-negotiable)

- Works via WhatsApp-style simple flows and SMS
- Minimal personal data, minors protected
- Local languages

## How we will know it works

Success is measured with real users, not demos:

- 70 percent of requests matched at least 2 weeks before exam in pilot city
- No scribe no-shows in 90 percent of matched exams

## Why people will use it

Currently word-of-mouth and NGO helplines; this makes availability visible and removes last-minute scramble.

## What exists today, and the gap

| Problem | Best existing solution | Covers it | What is still missing |
|---|---|---:|---|
| LRN-051 Finding and briefing a scribe for exams | Volunteer scribe groups and NGO helplines (existing networks not verified in detail) | 2/5 | No open platform that matches by subject, language and eligibility rules. |

**Update, December 2026:** two free apps, Scribe Finder and Scribe4.Me, already match scribes with blind students. The gap is narrower than the table says. See [the landscape](docs/mvp/02-landscape.md).

We only build where a real gap remains. If you know a free, working solution we missed, please open an issue: we would rather point people to it than duplicate it.

## Problems this project solves

Each row is also an open issue you can pick up.

| ID | Problem | Group | Severity | Reach | Feasibility | Priority | Existing solution covers it | Verdict |
|---|---|---|---:|---:|---:|---:|---:|---|
| [LRN-051](docs/problems/LRN-051.md) | Finding and briefing a scribe for exams | Dyslexia | 4/5 | 3/5 | 4/5 | **48**/125 | 2/5 | Build |

Scores are 1 to 5 and are researcher judgements, not measurements. Priority = severity x reach x feasibility (max 125).

## How it reaches people

Partner with NGOs, college disability cells and volunteer groups in 2-3 cities.

## Technical direction

Simple web app (Django or Next.js) plus WhatsApp/SMS notifications via open gateways; open data model.

**Builds on or contributes to:**

- Open-source volunteer/CRM tooling (e.g. Frappe)

## Risks

Safeguarding of minors and volunteer vetting; board rules vary; existing volunteer networks not verified; needs an NGO operator.

## Validate with

NGOs running scribe volunteers, college disability cells, students needing scribes.

## Citations

1. <https://scroll.in/latest/1078741/scroll_in>
2. <https://www.scobserver.in/?p=15864>
3. <https://www.livelaw.in/amp/top-stories/supreme-court-allows-all-disabled-candidates-to-take-scribe-in-exams-without-meeting-benchmark-disability-282803>

Market context for assistive technology (prices, market sizes, WHO access figures) is in the hub: [market-context.md](https://github.com/tarun-km/opensource-arena/blob/main/research/market-context.md).

## Contributing

Everyone is welcome: fork this repo, create your own branch, and send a pull request. I am open to changes to anything here, including the scope and the design, as long as it serves the people this is for. If you live with the disability this project serves, your feedback matters most. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## Disclaimer

This project is at the research and design stage. The problem statements were researched with AI-assisted web research; unsourced entries and verdicts about existing tools are researcher judgement and may be wrong. It is not a medical device or an emergency service, and nothing here should be relied on for health or safety until it has been tested with real users and qualified professionals. Product names mentioned belong to their owners. Full disclaimer: [ABOUT.md](ABOUT.md#disclaimer-these-projects-belong-to-everyone).

## Licence

[MIT](LICENSE). Free for everyone, forever.
