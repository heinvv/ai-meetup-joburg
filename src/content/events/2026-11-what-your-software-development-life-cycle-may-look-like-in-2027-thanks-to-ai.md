---
title: What your Software Development Life Cycle may look like in 2027, thanks to AI
date: 2026-11-26T19:00:00+02:00
location: Online
summary: 'Simon Stewart on the 2027 SDLC: specs in the repo, parallel agents, adversarial and mutation testing, and why human taste matters more than ever.'
speakers: [simon-stewart]
meetupUrl: https://www.meetup.com/johannesburg-build-automate-with-ai/events/316946419/
banner: ../../assets/events/2026-11-what-your-software-development-life-cycle-may-look-like-in-2027-thanks-to-ai.png
rsvps: 69
recording: https://drive.google.com/file/d/1jAdlfFH-OWuZzAmBcqW1w5rPZI_uQ-Z3/view?usp=sharing
slides: https://drive.google.com/file/d/1ql5Vdv9dVBtxj6Xmaqej7H0WUSFLWfEN/view?usp=sharing
---

**Writing code by hand is becoming the exception. Designing what to build is now the real work.**

In November, **Simon Stewart** of [**CyberPro Consulting**](https://cpconsulting.co.za/) came back with a look at how software teams are likely to work in 2027. More than 90% of the code he writes is now AI-generated, up from a small share 18 months ago. He has also spoken to computer science students at Nelson Mandela University who are anxious about what that means for their degrees. His message to them was that this is an opportunity, not a threat.

### Design moves to the front

When code costs almost nothing to write, the craft moves to up-front design and clear business requirements. Simon's practical advice:

- **Keep specs in the repo** as living documents, not only in tickets.
- **Maintain a glossary**, in the spirit of domain-driven design, so agents don't misread your terms.
- **Write architecture decision records** so people and agents know why choices were made.

### From one agent to a software factory

Simon described a progression: coding by hand, then working with one agent, then running several in parallel with git worktrees, and finally a "software factory" where people orchestrate proactive agents. Those agents watch CloudWatch logs or performance metrics and suggest fixes such as a missing database index. His bar for a real factory: the team stays productive even when no human writes or reads most of the code.

### Don't let AI mark its own homework

If you can't review every line, your checks have to do that work:

- **Adversarial tests**, written by a different model or provider.
- **Mutation testing**, which changes your code to see whether the tests notice.
- **Property-based testing**, suggested by an attendee joining from Nairobi, to cover edge cases in input data.
- **Architecture tests, linters and PR bots** such as CodeRabbit to enforce boundaries.

For teams that want structure, Simon pointed to the BMAD Method and Matt Pocock's agent skills, with TLA+ for checking a design's logic before anyone builds it.

### An honest debate

Not everyone agreed that code is now cheap. One attendee argued that today's prices are subsidised, and that senior engineers do well with agents because they can spot nonsense. If we stop hiring juniors, who will have that judgement in five to ten years? Simon agreed: the tools work best with human business and technical taste behind them.

### Practical takeaways

- Start now with Claude Code or a similar tool. Hands-on practice beats another course.
- Learn git worktrees.
- Add mutation testing to your pipeline.
- Protect deep work: interruptions cost more when an agent is mid-change.

### What's next?

There's no meetup in December. We'll be back in January, so follow the Meetup group for the announcement.
