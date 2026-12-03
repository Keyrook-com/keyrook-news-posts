---
title: "Claude runs on-premises for the first time through AWS AI Factories"
summary: "Anthropic and AWS said on 2 December that Claude models can now run inside a customer's own data center, with prompts and outputs staying on site."
date: 2026-12-03T09:00:00Z
section: tech
tags: [ai, anthropic, aws, cloud]
layout: standard
accent: blue
kicker: "Enterprise AI"
points:
  - "Claude Opus, Sonnet and Haiku can now run in a customer's own data center through AWS AI Factories; Fable varies by region."
  - "Inference stays on site, and Nitro v7 hardware is meant to block access by AWS and Anthropic staff alike."
  - "Claude Managed Agents for Bedrock, in public preview, runs long tasks under the customer's own AWS controls."
affects:
  - { name: "Anthropic" }
  - { name: "Amazon Web Services", logo: amazonwebservices }
sources:
  - url: https://claude.com/resources/articles/new-ways-to-build-with-claude-on-aws
    title: "New ways to build with Claude on AWS"
    publisher: "Anthropic"
  - url: https://dealroom.co/news/177644-aws-puts-anthropic-s-claude-in-customer-data-centres-for-first-time/
    title: "AWS puts Anthropic's Claude in customer data centres for first time"
    publisher: "Dealroom"
  - url: https://dev.to/damogallagher/aws-ai-factories-now-run-claude-and-openai-models-on-prem-what-is-stated-5ejb
    title: "AWS AI Factories Now Run Claude and OpenAI Models On-Prem: What Is Stated"
    publisher: "DEV Community"
---

Anthropic's Claude has always lived in the cloud. From this week, it can live in a customer's own building instead. Anthropic and Amazon Web Services said on 2 December that Claude models are available inside customer data centers for the first time, through AWS AI Factories, with OpenAI models arriving the same way.

An AI Factory is AWS infrastructure installed and operated inside the customer's facility: Trainium chips or Nvidia GPUs, networking, storage and databases, plus managed services such as Amazon Bedrock and SageMaker AI. The customer supplies the building and the power; AWS runs the stack. Until now, the models on offer through that setup did not include Claude. Anthropic had never allowed its closed models to run in a customer data center before.

```compare
wide: true
columns:
  - title: "Claude in the cloud"
    tone: blue
    icon: globe
    items:
      - "Requests run in an AWS region, through Bedrock or Anthropic's own platform"
      - "Suits teams that accept a cloud provider as data processor"
      - "Includes select models in AWS GovCloud (US)"
  - title: "Claude via AI Factories"
    tone: green
    icon: shield-check
    items:
      - "Inference runs entirely in the customer's own data center"
      - "Prompts and outputs stay on premises by default"
      - "Suits regulated sectors with data-sovereignty rules"
```

## Why some customers need it on site

Regulation and data-sovereignty rules require some organisations to keep their most sensitive data in their own data centers, and for those customers Claude was simply unavailable. Anthropic gives the example of a bank in a country where account records must stay on site, using Claude for fraud prevention and anti-money-laundering investigations that correlate sensitive financial activity across millions of transactions.

The safeguard that made Anthropic agree is hardware isolation. AWS Nitro v7, the new version of Amazon's custom hardware, provides what AWS calls Zero Operator Access for Trainium and Nvidia GPUs: the setup is designed so that neither AWS staff nor Anthropic employees can reach prompts, outputs or file uploads, and customer data is not used to train new models. Access to the models varies by geography — Claude Opus, Sonnet and Haiku are the named models, with Fable depending on location.

## Managed agents, run by AWS

Alongside the on-premises move, the two companies introduced Claude Managed Agents for Amazon Bedrock, now in public preview. It is aimed at work that runs for hours rather than seconds: a manufacturer moving a decades-old system to a modern language, a financial firm testing controls ahead of an audit, or a software company embedding agents in its own product. AWS operates the service that keeps the agent running and saves its progress, and teams manage it under the AWS controls they already use, including IAM for access and CloudTrail for logging.

Anthropic's Enterprise Frontier Safeguards, a misuse-detection service built with more than 100 customers, is in public beta for eligible customers and will also be available in AI Factories. It analyses data stored on infrastructure the customer controls, and neither Anthropic nor AWS retains the customer's data. It does not currently cover Claude Managed Agents sessions.

## What to expect

This is an enterprise rollout, not a consumer launch: there is no public pricing, and availability varies by geography. Customers interested in either option are told to contact their AWS or Anthropic account team. For regulated industries, though, the change is concrete — the most widely used frontier models can now run behind their own walls, and the companies that build them have agreed not to look over the wall.
