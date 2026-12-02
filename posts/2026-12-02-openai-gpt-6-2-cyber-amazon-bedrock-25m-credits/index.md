---
title: "OpenAI's GPT-6.2 Cyber heads to Amazon Bedrock, with $25 million in credits"
summary: "At AWS re:Invent on 1 December, Amazon and OpenAI put GPT-6 Cyber on Bedrock, promised early access to GPT-6.2 Cyber, and offered $50,000 in AWS credits to eligible essential-services customers."
date: 2026-12-02T06:06:15Z
section: tech
tags: [openai, amazon, aws, bedrock, cybersecurity, ai]
layout: feature
accent: green
kicker: "AWS re:Invent"
points:
  - "Eligible AWS customers can now use GPT-6 Cyber on Bedrock through Daybreak Red."
  - "GPT-6.2 Cyber, stronger on cyber tasks, is coming soon with early access on Bedrock, the API and Codex."
  - "OpenAI is funding $50,000 in AWS credits per eligible essential-services customer, up to $25 million."
  - "AWS Continuum now plugs into Daybreak so code flaws found in Codex get fixed in one flow."
affects:
  - { name: OpenAI, logo: openai }
  - { name: Amazon Web Services, logo: amazonwebservices }
image:
  file: "aws-openai.jpeg"
  alt: "The AWS and OpenAI logos on a black background"
  caption: "Image: Amazon"
sources:
  - url: https://www.aboutamazon.com/news/aws/aws-openai-partnership-enterprise-ai
    title: "AWS and OpenAI partner to help enterprises scale AI securely"
    publisher: "Amazon"
  - url: https://www.geekwire.com/2026/sam-altman-makes-aws-cameo-as-amazon-and-openai-expand-cybersecurity-partnership/
    title: "Sam Altman makes AWS cameo as Amazon and OpenAI expand cybersecurity partnership"
    publisher: "GeekWire"
  - url: https://openai.com/business/partners/aws/
    title: "OpenAI and AWS partnership"
    publisher: "OpenAI"
---

OpenAI chief executive Sam Altman joined AWS chief executive Matt Garman on stage at AWS re:Invent in Las Vegas on 1 December, as the two companies widened a partnership that puts OpenAI's security models inside Amazon's cloud. Eligible AWS customers can now run GPT-6 Cyber on Amazon Bedrock, a stronger successor — GPT-6.2 Cyber — is coming soon, and OpenAI is funding up to $25 million in AWS credits to get security teams started.

```stats
wide: true
items:
  - value: "$25M"
    label: "AWS credits funded by OpenAI"
    tone: green
  - value: "$50,000"
    label: "Credits per eligible customer"
    tone: blue
  - value: "31 Mar 2027"
    label: "When the credits expire"
    tone: yellow
  - value: "Jun 2026"
    label: "OpenAI models first reached Bedrock"
    tone: blue
```

## What lands on Bedrock

The cyber models arrive through OpenAI's Daybreak programme. Eligible customers can use GPT-6 Cyber through Daybreak Red, and GPT-6 Sol and GPT-6 Luna through Daybreak Blue, to hunt for exploitable flaws in their own software and test whether their defences hold. GPT-6.2 Cyber — described by OpenAI as stronger on cyber tasks and more efficient with tokens — is coming soon to Bedrock and through OpenAI, with early access through the API, Codex and Bedrock. Altman said future cyber models should reach Bedrock on launch day, starting with GPT-6.2 Cyber.

GPT-6 Cyber itself launched on 5 November, so the new part of this announcement is the Bedrock availability, the successor model and the credits — not the model alone.

## The credits, and the limits

OpenAI is offering $50,000 in AWS credits to each eligible customer in essential-services industries — healthcare, financial services, transportation, food systems, water, communications and energy — up to $25 million in total. The credits expire on 31 March 2027, and customers can register interest through [OpenAI's AWS partnership page](https://openai.com/business/partners/aws/).

The offer is narrower than the keynote language. Daybreak on Bedrock is for eligible AWS customers, not every Bedrock account, and the credits are limited to essential-services industries. Teams that qualify can use the credits to test the cyber models against their own code before committing budget.

## Continuum meets Daybreak

The two companies also connected AWS Continuum with Daybreak. When a developer writes code in Codex, on-demand scans flag possible flaws, Continuum weighs them against the customer's AWS environment, and the findings go back to Daybreak to fix. AWS plans to use GPT-6 Cyber and GPT-6.2 Cyber inside Continuum for code vulnerabilities.

## Engineers on site

Alongside the models, AWS and OpenAI are launching a joint forward-deployed engineering offer — the first time a cloud provider and an AI lab have staffed such teams together. Engineers from AWS Forward Deployed Engineering, AWS Professional Services, OpenAI and the OpenAI Deployment Company work inside the customer's own environment, using its data, systems and controls, to put AI into production. When the engagement ends, what was built keeps running in the customer's AWS account.

## Who is already using it

OpenAI's models reached Bedrock in June 2026, and Amazon says they have grown faster than any other provider's in under six months. Named customers already running OpenAI workloads on AWS include AlphaSense, Amgen, Autodesk, Box and JPMorgan Chase. AlphaSense says it uses GPT-6.2 on Bedrock to power SuperAnalyst, a research agent that turns a due-diligence question into a sourced investment memo. JPMorgan Chase's security team is using the cyber models on Bedrock to look for flaws in its software.

```callout
tone: yellow
title: "Check eligibility before planning around it"
body: |
  Access to the Daybreak models and the $25 million credit pool is limited
  to eligible customers in essential-services industries, and the credits
  expire on 31 March 2027. GPT-6.2 Cyber is still listed as coming soon,
  with no release date given.
```

[Amazon's announcement](https://www.aboutamazon.com/news/aws/aws-openai-partnership-enterprise-ai) carries the full details of the expanded partnership.
