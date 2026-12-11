---
title: 'Parallel AI Coding Agents: Build Fast, Keep Control'
date: 2026-10-15T19:00:00+02:00
location: Online
summary: 'Chaïm Zonnenberg on running 10 to 15 AI coding sessions in parallel with git worktrees, Kanban WIP limits and strict security guardrails.'
speakers: [chaim-zonnenberg]
meetupUrl: https://www.meetup.com/johannesburg-build-automate-with-ai/events/316675771/
rsvps: 50
recording: https://drive.google.com/file/d/1X_QgKDpEh5il48YXaCdMC9vyZ3Q3RJVg/view?usp=sharing
slides: https://www.software-assist.nl/talk/parallel-agents
---

**Parallel agents aren't about doing one task faster. They're about keeping the work flowing.**

In October, **Chaïm Zonnenberg**, a software architect with more than 20 years in enterprise .NET, joined us from the Netherlands. He runs two SaaS products, including invoicing software with more than 130 paying customers, and maintains both with AI coding agents. His stack is .NET, Vue 3 and Azure with Kubernetes, on GitHub, which he prefers because it has better agent support.

### One worktree per agent

Chaïm runs 10 to 15 sessions at once in Claude Code and Codex. Each gets its own git worktree, so every agent has its own folder and branch, created from the local git cache rather than a fresh clone. Work comes back as pull requests to review, test and merge.

Behind the main agents sit specialist sub-agents for product management, epic design, coding, bug fixing, Playwright testing, code review and security review, each with its own context. A "measure" agent reads Application Insights logs every day and opens GitHub issues for the top exceptions.

### Kanban keeps the agents in check

A GitHub Kanban board with strict work-in-progress limits (around three design issues and five coding or test issues) stops agents from flooding the pipeline. Chaïm named the common failure modes and how he handles them:

- **Double work.** Agents check open pull requests and worktrees before picking up a task.
- **Stale code.** Fetch from origin and rebase after a long design phase, before building.
- **Merge conflicts.** Ask the agent behind the second pull request to resolve them.

### Your attention is the bottleneck

Of those 15 sessions, only three to six are usually working at any moment. Chaïm compared it to a chess grandmaster playing many boards at once, making one move at each. To avoid "brain fry", review bots pick up feedback every 15 minutes and fix it over several rounds before a human looks. When his reviews turn into rubber-stamping, he lowers the WIP limit. To save tokens, he compacts sessions often and switches off plugins and tools he isn't using.

### Guardrails first

Agents get least-privilege access and no route to production databases. Shell hooks, sandboxing and network allow lists block risky commands, and every release gets a full security review against the OWASP Top 10.

### Practical takeaways

- Start slowly. Security, quality and maintainability come before speed.
- Pay down technical debt and strengthen your tests first, or agents will amplify the problems.
- Use skills for repeatable recipes in the current context, and agents for independent work.
- Set WIP limits for yourself as well as for the agents.
