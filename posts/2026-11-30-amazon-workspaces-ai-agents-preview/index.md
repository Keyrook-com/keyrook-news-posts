---
title: "Amazon WorkSpaces now pairs every cloud desktop with an AI agent"
summary: "AWS opened a 29 November preview that puts a role-tuned AI agent inside every Amazon WorkSpaces cloud desktop, at no extra charge during the preview in US East (Ohio)."
date: 2026-11-30T06:30:00Z
section: tech
tags: [amazon-workspaces, aws, ai-agents, cloud-desktops]
layout: feature
accent: blue
kicker: "Preview"
pointsTitle: "In short"
points:
  - "Every WorkSpace in the preview ships with an AI agent tuned to the holder's role, ready from first login."
  - "People work with the agent through chat, a terminal, or the full desktop, without installing separate tools."
  - "Administrators set the Bedrock model, approved connectors, skills, and policies for each role."
  - "The preview runs in US East (Ohio) at no additional charge; standard WorkSpaces and Bedrock rates still apply."
affects:
  - name: "Amazon WorkSpaces"
    logo: amazonwebservices
image:
  file: "cloud-desktop.jpg"
  alt: "A person at a desk waving during a video call on a desktop screen"
  caption: "Image: AWS"
sources:
  - url: https://aws-news.com/article/2026-11-29-amazon-workspaces-now-lets-people-and-ai-agents-collaborate-side-by-side-securely-from-first-login-preview
    title: "Amazon WorkSpaces now lets people and AI agents collaborate side by side, securely, from first login (Preview)"
    publisher: "AWS News Feed"
  - url: https://aws.amazon.com/workspaces/
    title: "Amazon WorkSpaces"
    publisher: "Amazon Web Services"
---

Amazon's cloud desktops are getting a coworker. AWS announced on 29 November a preview that places an AI agent inside Amazon WorkSpaces, so the person and the agent share the same desktop from the moment the person signs in. There is nothing extra to install, configure, or secure on the user's side: the agent arrives as part of the WorkSpace, already shaped around the job its holder does.

The idea is simple enough. Instead of handing staff a chatbot in a separate window, the desktop itself becomes the place where the work happens together. A developer can ask the agent to write a function and then review the result. An analyst can hand it a dataset and ask what stands out. A manager can ask for a first draft and then edit it into shape. All of it happens through chat, a terminal, or the full desktop, and none of it leaves the WorkSpace.

```cards
columns: 3
wide: true
items:
  - title: "Developers"
    tone: blue
    body: "Ask the agent to write code, review a change, or explain a piece of logic, then keep working in the same desktop."
  - title: "Analysts"
    tone: green
    body: "Hand the agent a dataset to explore and summarise, with the files and tools for that task already approved."
  - title: "Managers"
    tone: yellow
    body: "Get a first draft of a document or a summary of a thread, then shape it into the final version."
```

## One governed rollout, not a dozen side projects

The pitch to IT teams is control. Until now, a company that wanted AI help for its staff often ended up with a patchwork: one team on one assistant, another on a different tool, each with its own access rules and billing. WorkSpaces turns that into a single rollout. Administrators hand out WorkSpaces that are already set up for a role, with the model, connectors, skills, and policies that role needs baked in.

That setup happens in the WorkSpaces console. Administrators pick which Amazon Bedrock models each persona may use, connect the agent to approved tools such as GitHub and Asana, and publish the organisation's own standards as reusable skills and workflows. Policies decide what the agent may reach on the internet, which folders it may open, and which tools it may call. The agent itself runs in a sandbox inside the user's WorkSpace, and it only touches the files and approved tools a given task needs.

```steps
title: "How an administrator rolls it out"
items:
  - title: "Choose the model per role"
    body: "Pick which Amazon Bedrock models each persona may use, in the WorkSpaces console."
  - title: "Connect approved tools"
    body: "Link the agent to tools the organisation has approved, such as GitHub and Asana."
  - title: "Publish house standards"
    body: "Turn the organisation's own standards into reusable skills and workflows the agent follows."
  - title: "Assign role-based WorkSpaces"
    body: "Hand each person a WorkSpace already configured for their role, with policies governing internet, file, and tool access."
```

## What stays under the customer's control

AWS says customers keep control of their data. Billing stays inside the customer's own AWS account, because the models run through Bedrock there, under the account controls the customer already uses. The agent's sign-in details for its models and connectors live outside the desktop itself, and administrators choose which folders and tools it may touch. Usage records are sent to the customer's own CloudWatch, S3, or Data Firehose, so audits can trace what the models did. Requests are handled in US Regions, with inference crossing regions when needed.

```callout
tone: blue
title: "The guardrails travel with the agent"
icon: shield-check
body: |
  The agent runs in a sandbox inside the user's WorkSpace, and policies govern its internet access, file access, and tools. Credentials for its models and connectors are not kept on the WorkSpace itself, and usage logs flow to the customer's own CloudWatch, S3, or Data Firehose for audit.
```

## Where this fits in the wider WorkSpaces story

This preview is not the same as WorkSpaces for AI Agents, the service AWS made generally available in June for letting agents operate business software on their own. That service gives an agent a desktop to drive by itself. This preview goes the other way: it puts an agent beside the person in the desktop they already use, for the everyday work of writing, reviewing, and drafting. AWS has spent November adding controls to both sides — sign-in through more identity providers, session replay for review, and wider operating system support — and this preview is the latest step in that push.

For now, the preview is limited to the US East (Ohio) Region, and AWS charges nothing extra for the capability while it is in preview. Standard rates for WorkSpaces and for Bedrock usage still apply. Readers who already run WorkSpaces can enable it in the WorkSpaces console, and the [Amazon WorkSpaces page](https://aws.amazon.com/workspaces/) has more on the service itself.

```faq
items:
  - summary: "Which region is the preview in?"
    body: "US East (Ohio) only, for now."
  - summary: "Does the preview cost extra?"
    body: "No additional charge during the preview. Standard rates for WorkSpaces and Amazon Bedrock usage still apply."
  - summary: "What tools can the agent connect to?"
    body: "Administrators connect it to approved tools such as GitHub and Asana, and publish the organisation's standards as reusable skills and workflows."
  - summary: "Where do usage logs go?"
    body: "To the customer's own Amazon CloudWatch, Amazon S3, or Amazon Data Firehose, for audit."
```
