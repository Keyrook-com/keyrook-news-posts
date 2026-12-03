---
title: "AI pentest tool abused to breach an ISP and steal customer data in minutes"
summary: "Microsoft said attackers used an AI-assisted pentest platform to breach an ISP's Linux server, query subscriber records after 7 minutes and plant shells on three more servers after 13 minutes."
date: "2026-12-03T03:05:00Z"
updated: "2026-12-03T07:23:26Z"
section: "threat-brief"
tags: [cyberstrikeai, microsoft, ai-attacks, linux, isps, web-shells]
layout: "standard"
accent: "blue"
kicker: "AI-assisted attack"
pointsTitle: "In short"
points:
  - "Attackers used a self-hosted copy of CyberStrikeAI to coordinate the intrusion into an ISP's Linux server."
  - "Subscriber records were queried after about 7 minutes; PHP shells appeared on three more servers after 13 minutes."
  - "Microsoft stresses there is no evidence the attack ran fully on its own — the human operator's role is still unclear."
  - "Microsoft recorded seven more intrusions showing signs of AI-assisted attack tools, in government, retail, telecoms, rail and schools."
affects:
  - { name: "Microsoft" }
  - { name: "Linux" }
sources:
  - url: "https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/"
    title: "Threat actors use AI-assisted framework to target Linux systems"
    publisher: "Microsoft Security Blog"
  - url: "https://www.bleepingcomputer.com/news/security/ai-pentest-tool-used-to-breach-isps-linux-servers-steal-customer-data/"
    title: "AI pentest tool used to breach ISP's Linux servers, steal customer data"
    publisher: "BleepingComputer"
  - url: "https://thehackernews.com/2026/12/microsoft-details-ai-assisted-isp.html"
    title: "Microsoft Details AI-Assisted ISP Attack That Compromised Three Peer Servers in 13 Minutes"
    publisher: "The Hacker News"
related: ["security"]
---

On 1 December, Microsoft published details of an intrusion into an internet service provider's systems, in which the attackers used an AI-assisted pentest platform to move at an alarming speed: subscriber records were queried just about 7 minutes after the first command Microsoft collected, and malicious shells were on three more servers after 13 minutes.

The abused tool is CyberStrikeAI, a Go-written penetration testing platform designed for authorised testing. The attackers ran a copy of it on infrastructure they controlled, then used it to coordinate the attack instead of only generating scripts for an operator to run by hand.

## Speed is the biggest difference

The incident began with a custom PHP application running on a Linux server. Through this application, the attackers probed the first server, took database credentials from a configuration file, then used the application's own code to call a database on another server and run SQL commands. About 7 minutes after the first recorded command, they had queried subscriber records including phone numbers, account codes, names, addresses, connection locations and device identifiers.

In parallel with the data theft, the attackers surveyed the file-upload component of a peer application, then used that route to plant PHP shells on three more servers within 13 minutes. When two peer servers could not connect directly to the outside, they set up another server as an internal relay and rerouted traffic through it within minutes. Microsoft said the speed of diagnosing a failed connection and building a workaround is a strong sign of AI coordination.

```timeline
title: "How fast the intrusion moved"
items:
  - date: "Minute 0"
    title: "First command recorded"
    body: "The attackers probed the first Linux server through a custom PHP application and read the application configuration."
  - date: "About 7 minutes"
    title: "Subscriber records queried"
    body: "They used the stolen credentials to call the database and query subscriber names, addresses, phone numbers and device codes."
  - date: "13 minutes"
    title: "PHP shells on three more servers"
    body: "The attackers used the peer application's file-upload component to plant malicious shells on three servers."
  - date: "A few minutes later"
    title: "Internal relay set up"
    body: "When direct outbound connections failed, they configured a peer server as a relay and rerouted traffic through it."
```

Microsoft also noted an important point: the techniques used in this incident were familiar, but the way they were chained together was new. Data collection, moving to other servers and setting up communications happened in parallel rather than in sequence, and the attackers almost never treated a failed step as the end — after each wrong login or broken connection, they switched accounts, service names, ports or routes and tried again at once. Microsoft assessed that AI assistance may have shortened this iteration time, but the evidence does not show the attack ran fully automatically, nor that there was one continuous operator session from start to finish.

```gallery
columns: 1
wide: true
caption: "The stages of the attack in the order observed, from Microsoft's report"
items:
  - file: "ms-cyberstrikeai-figure1.webp"
    alt: "Diagram of the stages of the attack on the ISP, from Microsoft"
    caption: "Image: Microsoft"
```

## The evidence linking the incident to CyberStrikeAI

The compromised servers communicated with the address 2[.]26[.]80[.]51. When Microsoft analysed the incident, the web interface at this address, together with the domain internet-money[.]xyz tied to it, turned out to be a CyberStrikeAI control panel. That links the incident to an attacker-controlled copy of CyberStrikeAI, but it does not show whether each action was chosen by AI or by a human operator.

In the past month, the operator replaced the CyberStrikeAI control panel on the same infrastructure with a modified version of ARTEX, renamed Hounded. Because ARTEX has been used by many unrelated groups, that change alone is not enough to link the incident to previously known ARTEX activity.

## Seven more intrusions with similar signs

Beyond the ISP incident, Microsoft recorded seven more intrusions with the same task-naming patterns and shell command patterns, the same fast pace and the same adaptation after each failure. Microsoft assesses these were most likely also driven by AI-assisted attack tools, but could not tie them to a specific AI control panel, and it is also unclear whether the same operator was behind them. The intrusions hit several different environments:

- **A government agency:** the attackers got in through WebLogic, then moved to remote administration and authentication relaying, aimed at identity infrastructure.
- **A retailer:** heavy activity on two Talend integration servers, including gift-card data queries and access to an enterprise resource planning server.
- **A telecoms and payments provider:** many successive patched versions of a custom database client program, along with an interactive shell and reading of privileged user credentials.
- **A national rail transport provider:** the attackers collected application configuration, cryptographic keys and local credentials, then probed ticket booking and travel services.
- **A business school, a hosting provider and a university** also appear in the list, with the same pattern of execution from an application and fast use of stolen credentials.

Microsoft said these incidents show how fast an AI-assisted tool campaign can move from one application to identity systems and business data, and how it adapts whenever a step fails.

## The tool has been discontinued

CyberStrikeAI is an open-source project. ThreatBook bought the platform at the end of September 2026, then last week announced it was discontinuing development immediately after discovering the tool had been abused by attackers. A legitimate testing tool turned into a weapon is nothing new, but this incident shows clearly how the gap between penetration testing and real attacks is narrowing, when the same control panel can plan, run commands, and manage shells and communications in a single workflow.

## What system administrators should do

```callout
tone: blue
title: "Response time is now measured in minutes"
icon: info
body: |
  The incident shows the time from intrusion to data being queried can be just a few minutes. Detection based on abnormal behaviour — repeated commands, internal probing, unfamiliar relays — matters more than only blocking known malicious addresses.
```

```steps
title: "Microsoft's recommendations"
items:
  - title: "Patch internet-facing applications"
    body: "Prioritise web applications and file-upload interfaces, because that was the entry point in the ISP incident."
  - title: "Limit service account privileges"
    body: "Narrow service account privileges and outbound traffic, so a compromised application cannot open a path to databases and identity systems."
  - title: "Watch for signs of fast adaptation"
    body: "Alert on commands retried repeatedly after errors, unusual internal probing and relays that have never appeared before."
  - title: "When an intrusion is detected"
    body: "Isolate the affected server while preserving logs as evidence, rotate exposed credentials, revoke tokens and check the database and related identity systems."
```

Much is still unknown: the victim ISP's identity, how many subscribers were affected, whether data was actually taken out or only queried in place, and how the attackers got into the first PHP application. But Microsoft's message is clear: AI-assisted attack tools do not make old techniques new, they make old techniques run faster — and defenders need to detect them sooner, instead of waiting for a familiar indicator to appear.
