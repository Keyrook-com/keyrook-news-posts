---
title: "AWS Greenlight puts guardrails on AI agents, and Bedrock Gateway caps the bill"
summary: "AWS Greenlight turns plain-English rules into checks that stop agents breaking them, Context maps company data for agents, and Bedrock Gateway caps AI spending per user. All three arrived at re:Invent on 1 December 2026."
date: 2026-12-02T09:05:00Z
section: tech
tags: [aws, ai-agents, re-invent, bedrock]
layout: feature
accent: blue
kicker: "re:Invent 2026"
pointsTitle: "In short"
points:
  - "AWS Greenlight, in preview, turns plain-English rules into checks enforced outside the model, so an agent cannot argue its way past them."
  - "AWS Context is generally available and builds a shared map of a company's data and business terms, free to create and store on supported services."
  - "Amazon Bedrock Gateway, in gated preview, sets dollar limits per user, group or role, and smart routing sends each request to the cheapest suitable model."
affects:
  - {name: "Amazon Web Services", logo: "amazonwebservices"}
image:
  file: "reinvent-2026-hero.jpg"
  alt: "The 2026 AWS re:Invent news briefing graphic with the AWS logo on a black background"
  caption: "Image: Amazon"
sources:
  - url: "https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates"
    title: "2026 AWS re:Invent News Briefing: AI innovations, AWS news and launches"
    publisher: "Amazon"
  - url: "https://www.eweek.com/news/aws-reinvent-2026-keynote-ai/"
    title: "AWS re:Invent 2026: AWS Context, Greenlight and Ergo"
    publisher: "eWeek"
---

AI agents have stopped waiting to be asked. Give one a goal and it plans the steps, calls the tools, checks its own work and finishes the job — including jobs that move money and customer data. That was the thread running through chief executive Matt Garman's re:Invent keynote in Las Vegas on 1 December: the next problem is not building agents, it is trusting them. Three launches from the keynote take aim at exactly that — one that sets the rules, one that gives agents a shared map of the business, and one that caps what they can spend.

```markdown
```stats
wide: true
caption: "Figures from the re:Invent keynote briefing"
items:
  - value: "300,000+"
    label: "Organizations running inference on Bedrock"
    note: "Amazon calls it the fastest-growing multi-billion-dollar service in AWS history"
    tone: blue
  - value: "60,000+"
    label: "Customers and partners at re:Invent 2026"
    tone: neutral
  - value: "14 sec"
    label: "Between AI chip installs in a typical week"
    note: "Tens of thousands of servers ship in the same span"
    tone: green
  - value: "40–50%"
    label: "Lower inference costs in early smart-routing tests"
    note: "Against always using the most capable model in the family"
    tone: yellow
```
```

## Greenlight: rules the agent cannot argue with

Greenlight is the headline of the three. It is a preview service built on automated reasoning — the same technique AWS has used for years to prove things about its own systems, such as whether an access policy really does what it claims. A team writes a rule in plain language, for example that refunds above $200 need approval, and Greenlight turns it into a check that runs outside the model itself. When an agent tries to act against the rule, the check blocks it.

That "outside the model" part is what matters. A rule written into a prompt is a suggestion the model can be talked out of; a rule enforced by a separate engine is a limit. Amazon says developers can reach Greenlight through Kiro, Claude Code and Codex, and the checks apply to actions that pass through the enforcement engine. Teams still have to write the rules carefully — a $200-per-order limit will not catch two $150 refunds against the same order unless the policy says so — but the point is that once the rule is set, the agent cannot improvise around it.

## Context: one shared map of the business

The second launch, AWS Context, is generally available now. It builds a context graph: a living map of how a company's data connects, what its business terms mean, and which rules and policies apply. Instead of searching scattered sources and guessing at definitions, agents query the graph and draw only on what is relevant to the task.

The problem it solves is easy to picture. Ask two teams how many orders shipped last week and finance may count an order once it is invoiced while operations counts it when it leaves the warehouse. An agent with access to both tables can write flawless queries and still give the wrong number. A shared graph gives every agent the same definitions, and corrections made by one team carry over to the others. Amazon says answers trace back to their source, agents inherit existing AWS identity permissions, and creating and storing graphs is free across supported services including Aurora, RDS, DynamoDB, Athena, Redshift and S3 Tables. In an early trial at 3M, accuracy on the most common supply-chain questions doubled.

```markdown
```gallery
columns: 1
wide: true
caption: "AWS Context, the shared business map for agents"
items:
  - file: "aws-context-graph.jpg"
    alt: "AWS Context graphic reading shared business knowledge for agents at scale over a colourful data map"
    caption: "Image: Amazon"
```
```

## Bedrock Gateway: a budget for every agent

The third launch is the one finance teams will notice first. Amazon Bedrock Gateway, in gated preview, lets administrators set a dollar spending limit for each user, group or AWS identity role. Once a limit is reached, requests stop before they reach a model. Limits can be raised when needed, every change is recorded in CloudTrail, and each response shows how much budget is left.

Paired with it is smart routing, also in gated preview. It sends each request to the best-fitting model inside a family: harder work goes to larger frontier models, routine work goes to cheaper ones. In early tests against always using the most capable model, Amazon reports inference costs 40% to 50% lower at comparable quality. Before switching routing on, teams can run it in trial mode against their own traffic to see which model it would pick for each request.

```markdown
```compare
wide: true
columns:
  - title: "Before these launches"
    tone: neutral
    icon: shield
    items:
      - "Rules for agents lived in prompts, where a persuasive customer could bend them"
      - "Each agent guessed at what company terms meant, so two agents could answer the same question differently"
      - "AI bills grew with every agent action, with no per-user ceiling"
  - title: "With Greenlight, Context and Gateway"
    tone: blue
    icon: shield-check
    items:
      - "Plain-English rules become checks enforced outside the model"
      - "Every agent works from the same map of data, terms and policies"
      - "Each user, group or role gets a dollar limit, and requests stop at it"
```
```

## What to do with it

The three launches answer the four questions any company handing work to agents should be able to answer: which definitions did the agent use, who gave it permission, what was it allowed to do, and how much did it spend. If agents already touch refunds, customer records or purchasing in your organisation, the practical step is to ask the team that runs them whether those actions are now rule-checked — and whether a spending limit is set before the next agent goes live. Greenlight and the Gateway are still in preview, so expect rough edges, but the direction is clear: the agent era is getting a seatbelt, a map and a budget.

The same keynote also introduced new chips and instances, including the Trainium3SR inference chip and EC2 instances built on NVIDIA Vera Rubin hardware. The full list of announcements is in [Amazon's re:Invent briefing](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates).

```markdown
```callout
tone: yellow
title: "The takeaway"
icon: warning
body: |
  Greenlight is the first mainstream seatbelt for agents that touch money and customer data — rules written in plain English, enforced where the model cannot reach them. And if your company runs workloads on Bedrock, the Gateway's per-user dollar limits are the tool that stops a runaway AI bill before it lands.
```
```
