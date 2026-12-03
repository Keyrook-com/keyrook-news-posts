---
title: "Foxconn confirms breach after WhiteArmor demands $15 million in Bitcoin"
summary: "Foxconn confirmed on 2 December 2026 that attackers got into its servers, days after WhiteArmor claimed 55 GB of staff and applicant data and demanded $15 million in Bitcoin."
date: 2026-12-03T00:09:00Z
section: breach-watch
tags: [foxconn, breach, ransomware, extortion, whitearmor]
layout: feature
accent: red
kicker: "Confirmed breach"
points:
  - "Foxconn confirmed on 2 December that attackers got into some of its servers; no files were encrypted and operations are normal."
  - "WhiteArmor claims 55 GB of recruitment and staff records, including Chinese national ID numbers, and wants $15 million in Bitcoin by 19 December."
  - "Foxconn has not confirmed what or how much data was taken, and the size of the haul is disputed."
affects:
  - { name: "Foxconn" }
image:
  file: "foxconn-careers.jpg"
  alt: "People at work on Foxconn's careers page, with icons for AI, 5G, electric vehicles and semiconductors"
  caption: "Image: Foxconn"
sources:
  - url: "https://www.bleepingcomputer.com/news/security/foxconn-confirms-security-breach-after-hackers-demand-15-million/"
    title: "Foxconn confirms security breach after hackers demand $15 million"
    publisher: "BleepingComputer"
  - url: "https://breachnews.com/ransomware/foxconn-whitearmor-ransomware-claim/"
    title: "WhiteArmor Claims Foxconn HR Data Theft, Demands $15M"
    publisher: "BreachNews"
related: ["security"]
---

Foxconn has confirmed that attackers broke into its servers, ending three days of silence after the extortion group WhiteArmor listed the world's largest contract electronics maker on its leak site and demanded $15 million in Bitcoin. The company, which assembles devices for Apple and other technology brands and builds AI servers, says its factories and IT services are running normally.

## What WhiteArmor claims

WhiteArmor posted its claim on 29 November, describing the haul as Foxconn's "HR and recruitment backbone". The listing, which misspells the company as "Foxxcon" while naming its parent, Hon Hai Precision Industry, correctly, says the group holds:

```stats
wide: true
caption: "WhiteArmor's claims — none of them verified"
items:
  - value: "205,512"
    label: "Job candidate records"
    note: "With Chinese national ID numbers, the group says"
    tone: red
  - value: "30,120"
    label: "Files claimed"
    note: "First listed as 12 GB, later raised to 55 GB"
    tone: red
  - value: "$15M"
    label: "Bitcoin ransom"
    note: "Files to be published 19 December if unpaid"
    tone: yellow
  - value: "236,580"
    label: "Factory pass records"
    note: "Logs or permits tied to site access, the group says"
    tone: red
```

The group also claims 1,546 employee identities with phone numbers, job roles and business units, 19,734 supplier records, 751 bidding sessions with their configuration data, and employee vehicle records that it says include home addresses. It has not said how it got in, when the theft supposedly happened, or which Foxconn business or region the records come from. No samples have been independently verified.

## What Foxconn confirmed

Hon Hai Precision Industry disclosed the attack on 2 December, at 10:13 UTC, in a filing with the Taiwan Stock Exchange, and Foxconn then confirmed the intrusion in a statement to [BleepingComputer](https://www.bleepingcomputer.com/news/security/foxconn-confirms-security-breach-after-hackers-demand-15-million/). The company says its security team secured the compromised servers and patched the flaws involved, and that it will keep inspecting its systems.

```compare
wide: true
columns:
  - title: "Confirmed by Foxconn"
    tone: green
    icon: shield-check
    items:
      - "Attackers got into some group systems, and company data appeared on the dark web"
      - "Compromised servers secured and the flaws involved patched"
      - "No malicious encryption found; IT services and operations normal"
      - "No material impact on finances or business"
  - title: "Claimed by WhiteArmor, not confirmed"
    tone: red
    icon: warning
    items:
      - "55 GB of recruitment and staff records taken"
      - "205,512 job candidate records with national ID numbers"
      - "Supplier, bidding and factory access records"
      - "$15 million in Bitcoin, or the files go public on 19 December"
```

```quote
tone: neutral
text: "No instances of malicious encryption of host systems have been detected; the Group's IT system services continue to operate normally."
by: "Foxconn"
role: "Statement to BleepingComputer, 2 December 2026"
```

Crucially, Foxconn confirmed the intrusion but not the contents of WhiteArmor's listing. It did not confirm the types or the volume of data the group says it took, and it said nothing about the $15 million demand.

## The size question

Two different numbers are circulating for the same haul, and both come from the group itself. Early reports put the listing at 12 GB across 30,120 files; [BreachNews](https://breachnews.com/ransomware/foxconn-whitearmor-ransomware-claim/) later reported that WhiteArmor now claims 55 GB, and BleepingComputer's 2 December report cites the larger figure. Until Foxconn or investigators say more, both numbers should be treated as the group's own figures, not as established fact.

```timeline
title: "How the week unfolded"
items:
  - date: "29 Nov 2026"
    title: "WhiteArmor lists Foxconn"
    body: "The group posts its claim on its leak site: 30,120 files, first described as 12 GB, with a countdown to 19 December."
  - date: "2 Dec 2026, 10:13 UTC"
    title: "Hon Hai files with the Taiwan Stock Exchange"
    body: "The parent company discloses that some group systems were attacked and data appeared on the dark web."
  - date: "2 Dec 2026"
    title: "Foxconn confirms to BleepingComputer"
    body: "The company says servers are secured and patched, no encryption was found, and operations are normal. It does not confirm what was taken."
  - date: "19 Dec 2026"
    title: "WhiteArmor's deadline"
    body: "The group threatens to publish the files if the $15 million Bitcoin demand is not met."
    tone: red
```

## Not WhiteArmor's first big name

WhiteArmor emerged only in October, and most of its earlier claims are still unverified. Last month it claimed to have breached shipping giant Maersk, demanding $5 million after allegedly taking 100 GB from the company's logistics and supply-chain platform. Maersk later confirmed that systems from a company it had bought earlier were hit, while stressing the incident was contained and would not interrupt its business.

Foxconn has been here before, too. In May it confirmed a separate cyberattack affecting some of its North American factories, saying its security team had kept production and deliveries going while the affected sites returned to normal operations.

## What to do if your details may be in the haul

```steps
title: "If you applied, work there, or supply Foxconn"
items:
  - title: "Expect messages that use your real details"
    body: "Recruitment records carry names, phone numbers and national ID numbers. Treat any message that quotes them and asks for money, a code or a download as a scam attempt."
  - title: "Lock down the accounts tied to your application"
    body: "Change any password you reused with your Foxconn application or supplier portal, and turn on two-factor authentication where it is offered."
  - title: "Watch for identity theft"
    body: "National ID numbers can be used to open accounts or pass checks. Check statements and credit reports for activity you do not recognise, and report it at once."
  - title: "Suppliers: check your inbox, not just your systems"
    body: "Bidding and supplier records were in the claimed haul. Be wary of fake purchase orders or payment changes that arrive by email."
```

Foxconn has not said when the intrusion happened or how the attackers got in. The story will be updated if the company or investigators publish more.
