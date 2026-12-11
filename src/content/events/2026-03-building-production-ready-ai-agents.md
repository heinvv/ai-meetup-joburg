---
title: Building Production-Ready AI Agents
date: 2026-03-10T19:00:00+02:00
location: Online
summary: 'Simon Stewart on Amazon Bedrock AgentCore: the runtime, memory, tools and observability you need to take agents past the demo.'
speakers: [simon-stewart]
sponsors: [cyberpro-consulting]
meetupUrl: https://www.meetup.com/johannesburg-build-automate-with-ai/events/313442544/
rsvps: 43
banner: ../../assets/events/2026-03-building-production-ready-ai-agents.png
recording: https://drive.google.com/file/d/1ChuBltB1Z8NtzPxm6kpjKc9pUOSM45Re/view?usp=sharing
slides: https://drive.google.com/file/d/1xKGNEjZD7R6J5ez5PharGTA8ZzVtN8lr/view?usp=sharing
---

**Getting an agent to answer a prompt is easy. Running one in production is the hard part.**

In March, **Simon Stewart**, Principal Consultant at **CyberPro Consulting**, walked us through Amazon Bedrock AgentCore with live Python demos. Before the code, he gave us his take on where the industry is heading.

### Re-evaluate every three months

Simon has written code for a long time, and he called the last three and a half years a "manic acceleration" unlike anything he has seen. A tool that wasn't good enough last year may well be good enough now, so his advice was to re-check your choices every three months at most. Waiting for a big vendor to make the move is no longer safe, and neither is assuming your competitors haven't moved yet. He also argued, knowing it's a privilege, that a $20 subscription is now the cost of staying in the game.

### Why AgentCore exists

Before platforms like this, teams hand-built agents on Lambda functions and containers, then made up memory handling and data flow as they went along. The result worked, but it was brittle. AgentCore takes over that plumbing:

- **Runtime.** A couple of CLI commands deploy an agent to try it out. In production, use Terraform or CloudFormation. Agents can run for up to about eight hours.
- **Memory.** Short-term conversation history is injected into the prompt for you, and long-term memory keeps user preferences and summaries. Sessions stay separated, so one user's data never leaks into another's.
- **Tools.** You describe functions in plain language and the model decides which to call. Simon warned that tool choice is non-deterministic, so two similarly described tools can trip the model up. For heavier or shared tools, the **Gateway** wraps them as MCP servers that agents discover.
- **Observability.** Agents, sessions, tool calls and token usage show up in one view, which beats hand-rolled logging.
- **Built-in tools.** A code interpreter, and a browser the model can drive, which you can watch live or hand to a human.

Frameworks such as Strands Agents keep the code tidy as a project grows.

### When to use it

Good fits are chatbot backends that go deeper than Q&A, such as Teams or Slack bots wired into business systems, and event-driven, long-running jobs like processing an uploaded invoice. For simple Q&A over documents it's probably overkill.

### Practical takeaways

- Re-evaluate your AI tooling every quarter, not every year.
- Let a managed runtime handle memory, security and observability so you can focus on agent logic.
- Write tool descriptions carefully. They are how the model decides what to call.
- Watch conversation history size, because tokens add up.

### Thanks to our sponsor

Thanks to [**CyberPro Consulting**](https://cyberproconsulting.co.za) for sponsoring the session. Five attendees each won a month of Claude Pro.
