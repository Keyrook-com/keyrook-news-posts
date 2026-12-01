---
title: "Amazon takes on Word and Google Docs with AI-native Quick Docs, Sheets and Slides"
summary: "Amazon announced Quick Docs, Quick Sheets and Quick Slides on 30 November 2026: AI-native office apps inside AWS Quick where agents edit files, with Docs in preview in December and paid plans from $20 per user a month."
date: "2026-12-01T11:30:00Z"
section: tech
tags: ["amazon", "aws", "aws-quick", "office-apps", "ai-agents"]
layout: split
accent: blue
kicker: "AI Office"
pointsTitle: "In short"
points:
  - "Quick Docs, Quick Sheets and Quick Slides are AI-native office apps inside AWS Quick, built so agents work inside the file, not beside it."
  - "Agents make tracked edits, answer comments and keep figures fresh through live links to sources such as S3 and Aurora."
  - "Quick Docs opens in preview in December 2026; Sheets and Slides follow in January 2027."
  - "Paid plans start at $20 per user a month, and Quick is coming to select HP AI PCs in 2027."
affects:
  - { name: "Amazon Web Services" }
image:
  file: "aws-quick-ai-office-apps-hero.png"
  alt: "The AWS Quick logo surrounded by colourful geometric characters"
  caption: "Image: Amazon"
sources:
  - url: https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work
    title: "AWS Quick: One AI workspace for work, starting on your PC"
    publisher: "Amazon"
  - url: https://techcrunch.com/2026/11/30/amazon-launches-ai-native-docs-sheets-and-slides-to-challenge-microsoft-and-google/
    title: "Amazon launches AI-native Docs, Sheets, and Slides to challenge Microsoft and Google"
    publisher: "TechCrunch"
---

Amazon is now a direct rival to Word and Google Docs. On 30 November, AWS announced Quick Docs, Quick Sheets and Quick Slides — office apps built inside [AWS Quick](https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work), its AI workspace, where agents do not just draft text on request but keep working inside the file itself. The pitch is simple: documents that update themselves as the business changes.

## Agents inside the file

Most office software was designed decades before agents existed, and AI was bolted on afterwards. Amazon's argument is that this ceiling is now the product: in Quick, the file itself is built around people and agents working together from the first draft to the final version.

An agent in a Quick file can keep data current, leave comments or answer them, and make tracked edits that a person reviews. Each agent has its own cursor, so staff can see where it is working at any moment. A sales lead might tag an agent to rewrite a paragraph on a slide using feedback a customer sent by email the previous week; a finance colleague might ask theirs to add new pricing agreed in a chat to a spreadsheet.

Quick also tracks the progress and decisions behind each file through a knowledge graph and a changelog, so when staff ask for more help it offers fresh suggestions rather than repeating earlier ones. And it can flag new information that affects a draft — a teammate's comment, a client's email, breaking news — and propose the edit, leaving the author to decide.

## Live data, not pasted numbers

The feature that separates Quick's apps from a chatbot with a document attached is live data. A figure in a doc, sheet or slide can be linked to the databases and apps Quick already connects to, plus AWS services such as Amazon S3 and Amazon Aurora, and the agent keeps it current as the numbers move. When the sales team closes a deal and updates the CRM, the finance team's projections in Quick Sheets update with the latest numbers. Every update arrives as a suggestion tied to its source, so people stay in control.

Quick Sheets runs on an in-memory columnar engine and supports more than 500 spreadsheet functions, plus pivot tables, so teams can keep the formulas they already know. Companies already using Quick include 3M, Allianz, BMW Group, GoDaddy, Hyundai and New York Life, and Amazon says the technology behind Quick Docs is already used by more than 150,000 Amazon employees each month.

```timeline
title: "When each piece arrives"
items:
  - date: "December 2026"
    title: "Quick Docs preview opens"
    tone: green
    body: "The first of the three apps reaches customers in preview this month."
  - date: "January 2027"
    title: "Quick Sheets and Quick Slides previews"
    tone: blue
    body: "The spreadsheet and presentation apps follow a month later."
  - date: "2027"
    title: "Quick on select HP AI PCs"
    tone: neutral
    body: "AWS and HP plan a turnkey Quick experience on business laptops, with hybrid AI that splits work between cloud and device."
```

## The wider package

The office apps are one part of a broader AWS Quick update. A new industry catalog, in preview now, offers specialised agents, connectors and skills for seven sectors — automotive, financial services, legal, life sciences, oil and gas, power and utilities, and telecom — with providers including Benchling, FactSet, Morningstar, S&P Global Energy and Thomson Reuters. Quick also connects with Kiro, Amazon's agentic coding system, so a project brief prepared in Quick can be handed to Kiro to build, and a new voice mode lets staff run Quick hands-free between meetings.

The HP partnership is the most interesting piece for the longer term. In 2027, AWS and HP plan to make Quick available on select HP AI PCs as the first devices offering it with hybrid AI: Quick plans each request in the cloud, then does most of the work on the device, which Amazon says saves tokens, speeds up answers and keeps more data on the PC — even letting it keep working on planned tasks without an internet connection.

## The contest for the office

```compare
wide: true
columns:
  - title: "AWS Quick"
    tone: blue
    icon: cloud
    items:
      - "Docs, Sheets and Slides built agent-first, with agents editing inside the file"
      - "Live links to S3, Aurora and CRM data that update figures automatically"
      - "In preview from December 2026, paid plans from $20 per user a month"
      - "Hybrid AI on HP PCs in 2027, with work split between cloud and device"
  - title: "Microsoft 365 and Google Workspace"
    tone: neutral
    icon: grid
    items:
      - "Copilot and Gemini add AI to decades-old Word, Excel, PowerPoint and Docs"
      - "Agents mostly work alongside files, rather than inside them"
      - "Entrenched in most companies, with vast ecosystems and file compatibility"
      - "Amazon must win over teams that already pay for one of the two"
```

Amazon is not the first to put agents in office apps — Microsoft's Copilot and Google's Gemini have been doing it for years — but it is the first to rebuild the apps around the agent instead of adding the agent to the app. Whether that difference matters will depend on the previews: Docs lands this month, Sheets and Slides in January, and none has a general-availability date yet. The price is also a business one, not a consumer one: paid plans start at $20 per user a month. For companies already paying for AWS Quick, the Docs preview is the part to watch; for everyone else, the question is whether documents that update themselves are finally enough to break a duopoly that has held for decades.
