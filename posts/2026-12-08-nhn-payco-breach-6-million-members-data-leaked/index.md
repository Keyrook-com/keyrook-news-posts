---
title: "Payco breach exposes data of 6 million users in South Korea"
summary: "NHN Payco said on 8 December that hackers stole personal data of about 5.7 million users and 360,000 merchants, including bank account numbers and, for some, resident registration numbers and ID scans."
date: 2026-12-08T13:00:00Z
section: breach-watch
tags: [data-breach, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
points:
  - "About 5.7 million individual users and 360,000 merchants had personal data stolen in an attack that ran from 29 November to 5 December."
  - "Names, addresses, phone numbers and bank account numbers were taken; for some users, resident registration numbers and ID document scans were also exposed."
  - "Login IDs, passwords, payment passwords and card information were not leaked, the company says."
  - "The attack exploited a software flaw in an infrastructure service run by NHN Cloud, which disclosed its own breach days earlier."
affects:
  - { name: NHN Payco }
image:
  file: "payco-app.jpg"
  alt: "Payco payment app screens showing payment and points features"
  caption: "Image: NHN"
sources:
  - url: https://www.mt.co.kr/en/tech/2026/12/08/2026120814171931611
    title: "NHN Payco data breach exposes personal information of 6.06 million users and merchants"
    publisher: "MoneyToday"
  - url: https://en.sedaily.com/business/2026/12/08/payco-leaks-606-million-records-hyundai-card-hit-for-800000
    title: "Payco Leaks 6.06 Million Records; Hyundai Card Hit for 800,000 Merchants"
    publisher: "Seoul Economic Daily"
  - url: https://www.reuters.com/world/asia-pacific/south-koreas-nhn-payco-says-data-breach-affects-more-than-57-million-users-2026-12-08/
    title: "South Korea's NHN Payco says data breach affects more than 5.7 million users, report says"
    publisher: "Reuters"
---

NHN Payco, the payment arm of South Korean internet company NHN, said on Tuesday 8 December that hackers stole personal information belonging to about 5.7 million individual users and 360,000 merchant members. The company confirmed the leak on 6 December and disclosed it two days later, as South Korea's financial sector faces a wave of hacking incidents — the same day, Hyundai Card confirmed a separate breach affecting about 800,000 merchant owners.

The attack began around 5:25 a.m. on 29 November. The attackers exploited a software vulnerability in an infrastructure service Payco uses, seized administrator privileges, and installed malicious programs on servers. Unauthorised access to personal data took place between 2 p.m. and 6 p.m. on 5 December. Payco uses the cloud service of NHN Cloud, which disclosed its own breach at its Gwangju data centre shortly before Payco's announcement. The company says it has blocked the attack, removed the intrusion routes, and reported the incident to the Personal Information Protection Commission and the Financial Supervisory Service.

```stats
wide: true
caption: "Figures from NHN Payco's disclosure of 8 December 2026"
items:
  - value: "5.7M"
    label: "Individual users affected"
    tone: red
  - value: "360,000"
    label: "Merchant members affected"
    tone: red
  - value: "6.06M"
    label: "People affected in total"
    tone: red
```

## What was taken

Names, addresses, mobile phone numbers and bank account numbers were leaked in an encrypted state. Dates of birth, gender, nationality and connecting information — the linked identifiers used to confirm identity — were leaked unencrypted. For some members, encrypted resident registration numbers, copies of identification documents and employment information were also exposed.

What was not taken matters as much. Payco says login IDs and passwords, payment passwords and card information were confirmed not to have been leaked, so the attackers did not get the credentials needed to sign in to accounts or spend from cards directly. The stolen data is still valuable for impersonation: names, phone numbers, addresses and bank details are exactly what a convincing scam call or message is built from.

## What Payco users should do

```steps
title: "If you use Payco"
items:
  - title: "Read Payco's notification"
    body: "Payco began notifying users individually by text message on 8 December, setting out which of their items were leaked. Check that message first, in the official Payco app, before acting on anything else."
  - title: "Watch your bank accounts"
    body: "Check your bank statements for transactions you do not recognise. Bank account numbers were among the data taken, so report anything unfamiliar to your bank at once."
  - title: "Do not hand over payment passwords"
    body: "Payment passwords were not leaked, so any call or message asking for one is a scam. Payco will not ask for your login or payment password in response to this incident."
  - title: "Be sceptical of calls and texts"
    body: "Attackers now hold names and phone numbers for millions of people. Treat unexpected calls claiming to be from Payco, a bank or the authorities with suspicion, and verify them through a number you already trust."
```

## How the attack unfolded

```timeline
title: "How the attack unfolded"
items:
  - date: "29 Nov 2026"
    title: "Attack begins"
    body: "At about 5:25 a.m., attackers start exploiting a software vulnerability in an infrastructure service used by Payco."
  - date: "5 Dec 2026"
    title: "Data accessed and malware installed"
    body: "Between 2 p.m. and 6 p.m., attackers gain unauthorised access and install malicious programs after seizing administrator privileges."
  - date: "6 Dec 2026"
    title: "Leak confirmed"
    body: "Payco confirms personal data of individual and merchant members was leaked in the attack."
  - date: "8 Dec 2026"
    title: "Breach disclosed"
    body: "Payco discloses the breach, reports it to the privacy regulator and the Financial Supervisory Service, and begins notifying affected users by text message."
    tone: red
```
