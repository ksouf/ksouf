[![Khaled Souf, co-founder and CPTO at Togethrust. Fractional CTO: AI from pilot to production](./assets/banner.png)](https://ksouf.com)

I'm Co-founder & CPTO at [Togethrust](https://togethrust.com) and Fractional CTO. Togethrust is
an ACPR-supervised fintech, incubated at the HEC Paris Incubator, that ships with AI behind
review gates and human approval. I help Seed to Series B founders get AI from pilot to
production. Nearly 20 years, five countries.

## What I'm doing now

**[Togethrust](https://togethrust.com), co-founder and CPTO.** One of three founders, based in Paris.

The tontine is the rotating savings circle that families and colleagues have run on WhatsApp
threads and spreadsheets for generations. We make it a regulated product: members join a pool,
contribute on a schedule, and receive the pot in turn, with identity verification, traced
transfers, and loan contracts that hold up in front of a bank. Togethrust is registered with
ORIAS as an Intermédiaire en Financement Participatif (n°24006639) and supervised by the
Banque de France. We came through the HEC Paris Incubator, Station F, Founder Institute and
Blue Factory.

We rebuilt the platform in 10 days, including the mobile, database and cloud migrations, and
took activation from 24% to 96%.

AI assistants write code across our repositories. Every change passes an automated review
before it is committed, each contribution stays traceable, and production still needs a named
human. [How we ship](https://ksouf.com/ai-native-sdlc.html) has the details, including what
does not work yet. I'm also building agent harnesses; that work is in stealth for now.

The regulation is what shapes the data model. A pool isn't a pot of money we hold. It's a set
of bilateral loans between members, which is what the IFP registration requires and what makes
the contracts enforceable. So every contribution and payout has to resolve into per-member
positions, and those positions have to reconcile against settlement events that arrive late,
out of order, or more than once. A discrepancy there isn't a display bug. It's a wrong answer
to who owes whom, and that answer is a contract.

## Advisory

I build a regulated fintech full-time. That is exactly why founders and investors bring me in.
The question I get most now is how to move AI out of a pilot and into production. I answer it
as a CTO who ships with AI every day, not as an AI researcher. I take at most two client
engagements at a time, alongside Togethrust.

| Engagement | Length | For | How it ends |
| --- | --- | --- | --- |
| Fractional CTO | 3 to 6 months | Seed to Series A companies without a senior technical leader | Handover to a permanent CTO |
| Engineering Velocity & Tech Audit | 2 to 4 weeks | Series A to B founders and CEOs whose engineering is slowing growth | A scored diagnostic and the 2 or 3 highest-leverage actions |
| Technical Due Diligence | 1 to 2 weeks | VCs and investors, before a term sheet or a round | An architecture, compliance and team risk memo for the investment committee |

Selected engagements:

- **Crypto bank, Zurich:** 40% faster delivery and 35% lower cloud cost.
- **Mobility company, Dubai:** led four teams as interim head of engineering.

I've also mentored 100+ developers. Start with 10 questions,
[Is your AI pilot ready for production?](https://ksouf.com/ai-production-check.html), or
[book a free 30-min call](https://cal.com/khaled-souf-wthqet/discovery-call).

## Origin

First computer: an 8MHz Amstrad, 1992, in Tunisia's Saharan south. At 14 I won a live
website-building duel on Tunisian national TV. [Full story](https://ksouf.com).

## Background

Nearly 20 years across 5 countries, including banking systems at BNP Paribas, Société Générale,
Crédit Agricole, and Desjardins. Most of that time has gone into systems where being wrong is
expensive: trading and back-office platforms, national infrastructure, and payments.

Domain-Driven Design, TDD, and event-driven architecture, held honest by trunk-based
development and DORA metrics as the feedback loop. Claude Code automation is heavy and daily
rather than experimental: compliance rules encoded as hooks, audit-before-act workflows. I
still write code.

| | |
| --- | --- |
| **Languages** | TypeScript, Java |
| **Backend** | NestJS, MongoDB |
| **Frontend** | Next.js, React Native (Expo) |
| **Platform** | GCP (Cloud Run), Terraform, GitHub Actions |
| **Observability** | OpenTelemetry, Grafana, Sentry |

I co-founded SOCRATES Canada (2019), and co-organized Software Crafters Montréal (2019 to
2021) and Romandie Software Crafters in Switzerland (2021 to 2024).

## Speaking

- [The challenges of Fractional CTOs](https://podcast.ausha.co/tech-lead-corner-3/khaled-souf-les-enjeux-des-fractional-cto), Tech Lead Corner #14 (French)
- [Building Self-Sustaining Systems in Tech Organizations](https://open.spotify.com/episode/5Gej3iO47yoTFOWrhWkEmP), Better Tech Leadership #90
- [Crossing the TDD Chasm and Ensemble Traps](https://www.youtube.com/watch?v=XFHzZMlckzU), The Mob Mentality Show
- [Track Down Dead Code and Delete It](https://maintainable.fm/episodes/khaled-souf-track-down-dead-code-and-delete-it), Maintainable
- [Interview micro-services](https://lescastcodeurs.com/2020/07/08/lcc-235-interview-micro-services-avec-@ygrenzinger-et-@khaledsouf/), Les Cast Codeurs #235 (French)
- [The Value of Creating Value](https://devjourney.info/Guests/90-KhaledSouf.html), DevJourney #90

That's six of 8 podcasts. On stage: a workshop at Software Architecture Alliance 2024 in Munich
(with Patrick Baumgartner), microservices at Alpes Craft 2023, a full-day workshop and a talk on
naming (with Sepehr Namdar) at DDD Europe 2022, and in 2020, two talks on legacy code at The
Legacy of SoCraTes and one at I.T.A.K.E Unconference. [Full list](https://ksouf.com/talks.html).
Hosts and organizers: [speaker kit](https://ksouf.com/speaker.html).

## Selected work

- **[fintech-architecture-patterns](https://github.com/ksouf/fintech-architecture-patterns)**:
  payment orchestration, event-sourced compliance, multi-tenant banking, and audit trails,
  each with the anti-pattern I've watched teams ship instead.
- **[fintech-cto-checklist](https://github.com/ksouf/fintech-cto-checklist)**:
  pre-seed to Series A technical readiness, plus ADR and incident post-mortem templates. What
  I'd want on day one of a diligence.
- **[dddeu22-let-me-be-free-typescript](https://github.com/ksouf/dddeu22-let-me-be-free-typescript)**:
  the codebase from my DDD Europe 2022 workshop. Hands-on Domain-Driven Design in TypeScript,
  modelling an interview-scheduling domain.
- **[presentations](https://github.com/ksouf/presentations)**:
  conference decks on DDD, architecture, and technical leadership (archive, last updated 2022).

## Links

- **Website:** [ksouf.com](https://ksouf.com), [writing](https://ksouf.com/writing.html), and in French, [CTO à temps partagé](https://ksouf.com/cto-temps-partage.html)
- **LinkedIn:** [khaled-souf-cto](https://www.linkedin.com/in/khaled-souf-cto/)
- **Togethrust:** [togethrust.com](https://togethrust.com)
- **Email:** [khaled.souf@gmail.com](mailto:khaled.souf@gmail.com)
- **Book a free 30-min call:** [cal.com/khaled-souf-wthqet](https://cal.com/khaled-souf-wthqet/discovery-call)

For fractional CTO work, AI deployment, a tech audit, or technical due diligence, email me or book directly. I reply to specifics faster than to introductions.
