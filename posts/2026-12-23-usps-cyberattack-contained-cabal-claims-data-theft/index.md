---
title: "USPS confirms cyberattack contained as extortion group claims data theft"
summary: "USPS said on 22 December 2026 that a cyber incident is contained and mail systems stay up; it has not confirmed claims that customer data was stolen."
date: 2026-12-23T00:55:00Z
section: breach-watch
tags: [data-breach, passwords, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "USPS confirmed a cyber incident on 22 December 2026 and says it has been contained."
  - "Mail systems remain available through the holiday delivery period, USPS says."
  - "An extortion group claims customer, employee and payment records were taken."
  - "USPS has not confirmed any data theft, and the claimed haul is unverified."
  - "The claim includes about 5,700 passwords said to be stored in plain text."
affects:
  - { name: "United States Postal Service" }
sources:
  - url: https://www.bleepingcomputer.com/news/security/usps-confirms-cyberattack-after-the-cabal-claims-data-theft/
    title: "USPS confirms cyberattack after The Cabal claims data theft"
    publisher: "BleepingComputer"
  - url: https://protect.computer/news/2026-12-22-usps-cabal-cyberattack-contained/
    title: "USPS Says Cyberattack Contained After Cabal Data-Theft Claim"
    publisher: "Protect Computer"
related: [security]
---

Two different things happened here, and only one of them is confirmed. The United States Postal Service confirmed on 22 December 2026 that it found suspicious activity, ran its incident response process and contained the intrusion. The claim that customer and employee databases were stolen comes from the extortion group demanding payment, and USPS has not confirmed it.

That split matters for what readers should do. Deliveries are not the issue: USPS says its systems stayed available during the busiest shipping stretch of the year. Account safety is the open question, because the unverified claim includes thousands of user credentials.

```stats
wide: true
caption: "Confirmed by USPS versus claimed by the extortion group"
items:
  - value: "22 Dec"
    label: "USPS confirms incident contained"
    tone: green
  - value: "19 Dec"
    label: "Group lists USPS on extortion site"
    tone: yellow
  - value: "5,700"
    label: "Plain-text passwords claimed, unverified"
    tone: red
  - value: "7.7 MB"
    label: "Sample archive offered for payment"
```

## What USPS confirmed

In statements reported on 22 December, USPS said it acted as soon as suspicious activity was spotted, investigated and put remediation measures in place. It said investigators had found no sign of a broad attack across the whole Postal Service, and that systems remained operational through the holiday season.

USPS did not say when the intrusion began, when it was detected, which systems were involved, or whether any data left the building. Those unanswered points are the difference between a contained incident and a confirmed breach.

## What the group claims

A data theft extortion group calling itself The Cabal listed USPS on 19 December. It claims to hold databases covering customer records and addresses, employee directories, postage transactions and check payment records, along with thousands of user credentials, about 5,700 of them with passwords in plain text. It is asking for payment before releasing a 7.7 MB archive it describes as samples.

None of that has been independently verified, and USPS did not confirm the theft when asked. The same group has also claimed recent breaches at DoorDash and Nestle, which shows a pattern of claims, not proof of this one.

```compare
wide: true
columns:
  - title: "Confirmed"
    tone: green
    icon: shield-check
    items:
      - "Suspicious activity was found and investigated"
      - "The incident is contained, USPS says"
      - "No sign of a widespread enterprise attack"
      - "Mail systems remain available"
  - title: "Claimed, not confirmed"
    tone: yellow
    icon: warning
    items:
      - "Customer and employee databases stolen"
      - "Postage and check payment records taken"
      - "About 5,700 plain-text passwords held"
      - "Full databases ready to release for payment"
```

## What to do now

```steps
title: "Sensible steps while USPS investigates"
items:
  - title: "Change a reused USPS password"
    body: "Anyone who used the same password for a USPS account and another service should change it on the other service first, then on USPS, using a unique password each time."
  - title: "Turn on multi-factor authentication"
    body: "Add a second factor to email and financial accounts. Email is the reset key for most other accounts, so protect it first."
  - title: "Treat delivery messages with suspicion"
    body: "Holiday parcel scams already mimic postal tracking texts. A real address or transaction detail in a message does not prove the sender is genuine; open the official site or app directly instead of tapping links."
  - title: "Watch for an official notice"
    body: "If data theft is confirmed, USPS will need to say whose records were involved. Keep any letter or email notice, and check the claim through official channels before acting on it."
```

The next update that matters is a USPS answer on data theft itself: whether records were copied, which customers or employees they cover, and whether passwords were involved. Until then, the honest summary is a contained attack, running mail systems, and an unproven extortion claim.
