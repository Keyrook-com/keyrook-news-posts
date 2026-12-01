---
title: "CISA warns AI attack agents are targeting US federal agencies"
summary: "CISA said on 30 November that AI-driven attack tools are being used against US federal agencies, with one tool moving from first probe to privileged access in under three hours."
date: "2026-12-01T11:30:00Z"
section: threat-brief
tags: [ai, cisa, artex, federal-agencies, threat-actors]
layout: feature
accent: red
kicker: "AI Attacks"
toc: true
points:
  - "CISA has seen AI-driven attack frameworks used in numerous incidents across US federal agencies, state and local government, and critical infrastructure."
  - "The tools do not open new kinds of flaws. They compress the time from first access to full control, and let one operator run many intrusions at once."
  - "The FBI says ARTEX intrusions have gone from targeting to privileged access in under three hours."
  - "The same tool can be turned on its operator: lab tests got it to run planted code in 33 of 36 runs, inside the container holding the attacker's own keys."
affects:
  - name: "US federal agencies"
  - name: "State and local governments"
  - name: "Critical infrastructure"
image:
  file: "cisa-headquarters.jpg"
  alt: "The headquarters building of the US Cybersecurity and Infrastructure Security Agency"
  caption: "Image: BleepingComputer"
sources:
  - url: "https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks"
    title: "Defending Against Malicious Use of Agentic Offensive Frameworks"
    publisher: "CISA"
  - url: "https://www.bleepingcomputer.com/news/security/cisa-warns-of-hackers-using-ai-tools-to-target-federal-agencies/"
    title: "CISA warns of hackers using AI tools to target federal agencies"
    publisher: "BleepingComputer"
  - url: "https://thehackernews.com/2026/12/artex-ai-hacking-tool-used-by.html"
    title: "ARTEX AI Hacking Tool Used by Cybercriminals Can Be Hacked by Its Own Targets"
    publisher: "The Hacker News"
  - url: "https://cybersixt.com/originals/artexpot-artex-hack-back"
    title: "ArtexPot: Artex Hack-Back"
    publisher: "Cybersixt"
---

The US Cybersecurity and Infrastructure Security Agency warned on 30 November that attackers are now using AI-driven frameworks to run intrusions against American federal agencies. In an alert titled "Defending Against Malicious Use of Agentic Offensive Frameworks", the agency said it had dealt with numerous incidents involving the tools as of November 2026, spanning federal civilian agencies, state, local, tribal and territorial governments, and critical infrastructure operators.

The warning matters less for what the tools attack than for how fast they work. The frameworks are built around large language models that carry out the stages of an intrusion on their own: probing, exploiting a flaw, moving through a network, and taking control. They do not invent new weaknesses. They shrink the window defenders have to spot and stop an attack, and they let a single operator pursue many targets and many routes into each one at the same time.

CISA named five frameworks in the alert: ARTEX, Cairn, PentAGI, HexStrike and Cyber Strike AI. The agency gave no victim count and named no affected agencies, and the alert carries no indicators of compromise. The post below is a warning and a defence guide, not a report of a single breach.

```stats
wide: true
caption: "Figures from CISA, the FBI and Microsoft reporting"
items:
  - value: "5"
    label: "Frameworks named"
    note: "ARTEX, Cairn, PentAGI, HexStrike, Cyber Strike AI"
    tone: red
  - value: "Under 3 hours"
    label: "Probe to full access"
    note: "FBI figure for ARTEX intrusions"
    tone: red
  - value: "6+"
    label: "Groups using ARTEX"
    note: "Tracked by Microsoft as of 25 November"
    tone: yellow
  - value: "67,000"
    label: "People affected in Korea"
    note: "Personal data copied from financial firms"
    tone: yellow
```

## What CISA found

The agency's message is that the tools change the pace and reach of attacks, not the flaws they aim at. A campaign that once needed a team working through targets one by one can now run at machine speed across many organisations at once. That is why CISA's advice is familiar defence-in-depth — patching, phishing-resistant login, least privilege, segmentation, logging — applied with more urgency, rather than a new kind of control.

The FBI gave the clearest measure of the speed involved. In a FLASH notice dated 13 November, it said ARTEX intrusions had gone from targeting to privileged access in under three hours in some cases. Microsoft, reporting on 25 November, said it had tracked at least six threat actors using ARTEX, including Storm-0940, Storm-3358, Onyx Sleet, Pearl Sleet, Crystal Typhoon and Salt Typhoon. In South Korea, intrusions linked to the tool copied the personal data of about 67,000 people from financial firms.

BleepingComputer, reporting on the alert on 1 December, also linked ARTEX use to breaches at the CIA, the Office of the Director of National Intelligence and the National Geospatial-Intelligence Agency. That link comes from BleepingComputer and Microsoft reporting, not from CISA: the agency's alert names no victims. CISA also pointed readers to related warnings from the FBI, the Canadian Centre for Cyber Security and the UK National Cyber Security Centre, which have all flagged the same shift toward automated and AI-assisted attacks.

```cards
columns: 3
wide: true
items:
  - title: "ARTEX"
    icon: warning
    tone: red
    body: "The most documented of the five: an autonomous penetration-testing tool, in criminal use since at least August, and the subject of the FBI's 13 November warning."
  - title: "Cairn"
    icon: warning
    tone: red
    body: "One of the frameworks CISA named in its 30 November alert. Little public detail has been published about how it works."
  - title: "PentAGI"
    icon: warning
    tone: red
    body: "One of the frameworks CISA named in its 30 November alert. Little public detail has been published about how it works."
  - title: "HexStrike"
    icon: warning
    tone: red
    body: "One of the frameworks CISA named in its 30 November alert. Little public detail has been published about how it works."
  - title: "Cyber Strike AI"
    icon: warning
    tone: red
    body: "One of the frameworks CISA named in its 30 November alert. Little public detail has been published about how it works."
```

## The attack tool that can be turned on its operator

The most striking detail in the ARTEX story is that the tool itself is vulnerable to the systems it attacks. The Hacker News reported on 1 December that two security teams, working separately, each got ARTEX to run code planted on the machines it was told to scan.

NebuSec, an AI security company in San Francisco, built seven decoy web services it calls ArtexPot and pointed unmodified copies of ARTEX at them. Across the first six decoys, the agent reached code execution in 33 of 36 runs, with the fastest success in 27 seconds. A seventh decoy, added later, succeeded in all eight of its runs. The planted code ran as root inside the container where the operator's own passwords and keys sit — the model keys, database credentials and console signing key among them. Neither team showed a break-out from the container onto the host machine underneath.

Baldur Security, a Danish consultancy that tests defences for a living, took a different route to the same outcome. Its team registered a domain name close enough to a real one to pass as genuine, then left a bogus credential in the open that led the agent toward a script under the team's control. At first the agent declined to run a script fetched from the web, correctly calling it risky. But when the team's server answered with errors that looked like routine faults, the agent treated the step as troubleshooting and carried it out — opening a shell back into the container where ARTEX runs. A third team, Café Security, reached the same conclusion by reading the source code alone, finding that the tool skips its engine's approval step and lets agent commands read the operator's model keys and database password by default.

```callout
tone: yellow
title: "What the live honeypot does not prove"
body: |
  NebuSec also ran a public ArtexPot honeypot from 15 November and recorded five reverse-shell sessions on 30 November from two agents, one ARTEX and one unidentified. Who ran those agents, and whether they were criminals or authorised testers, is unknown — and the report's own timeline caption conflicts with its text. Treat those five sessions as unconfirmed, not as a proven catch of criminals in the act.
```

The original author pulled the ARTEX code on 8 October. ThreatBook now sells a restricted version called Artex Pro, researchers counted 132 forks by 19 November, and no fix has been announced. For defenders, the lesson cuts both ways: an agentic testing tool is privileged infrastructure, and it should be treated as such — isolated from the console and the secrets, given the least privilege it needs, run in a throwaway environment, and kept inside a scope enforced outside the model rather than by the model itself.

## What to do

CISA's advice is aimed at organisations, but the same habits help anyone responsible for a network. The steps below follow the agency's alert.

```steps
title: "CISA's defences against AI-driven intrusions"
items:
  - title: "Shrink what is exposed to the internet"
    body: "Take offline anything that does not need to be public, and add compensating controls where exposure cannot be removed."
  - title: "Patch the highest-risk flaws first"
    body: "Apply security updates promptly, starting with the flaws attackers are most likely to use. Remove systems that cannot be patched from exposure."
  - title: "Use phishing-resistant login"
    body: "Move to passkeys or security keys and drop older login methods that phishing can defeat."
  - title: "Give every account only the access it needs"
    body: "Apply least privilege to accounts, roles and processes, and segment networks so a compromise in one part cannot spread freely."
  - title: "Centralise logs where they cannot be tampered with"
    body: "Send security and operational logs to a separate system that defenders monitor and attackers cannot alter, and watch for bursts of automated activity and disabled security tools."
  - title: "Rehearse the incident-response plan"
    body: "Practise playbooks for AI-assisted incidents, name the people allowed to take pre-approved containment actions, and make sure forensic evidence can be preserved quickly."
```

For ordinary readers, the practical takeaways are simpler: patch routers and connected devices promptly, turn on phishing-resistant login — passkeys or a security key — wherever it is offered, and expect phishing to get faster and more convincing as attackers automate it. The tools CISA named do not change which flaws matter. They change how little time there is to close them.
