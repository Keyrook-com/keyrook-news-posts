---
title: "Hyundai Motor Securities breach exposed account data of 19,225 customers"
summary: "Hyundai Motor Securities confirmed on 21 December 2026 that a mobile website intrusion on 18 December exposed up to 11 data fields for 19,225 customers."
date: 2026-12-22T12:55:00Z
section: breach-watch
tags: [data-breach, passwords, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Hyundai Motor Securities confirmed the breach on 21 December 2026, covering 19,225 customers."
  - "Attackers reached a mobile website inquiry service that needed no login late on 18 December."
  - "Up to 11 fields were exposed, including account numbers, birth dates, addresses and phone numbers."
  - "Real-name verification numbers and account passwords were encrypted, the brokerage said."
  - "No financial loss or follow-on misuse had been confirmed as of 21 December 2026."
affects:
  - { name: "Hyundai Motor Securities" }
sources:
  - url: https://www.ajupress.com/view/20261221142870290
    title: "Hyundai Motor Securities Hacked, Personal Data of Over 19,000 Customers Exposed"
    publisher: "Aju Press"
  - url: https://skylancesecurity.com/briefings/global-2026-12-21-hyundai-motor-securities-breach
    title: "Hyundai Motor Securities: Mobile Web Breach Exposes 19,225 Customer Records"
    publisher: "Skylance Security"
  - url: https://www.matt.security/incidents/hyundai-motor-securities-2026
    title: "Hyundai Motor Securities data breach, December 2026"
    publisher: "MATT Security"
related: [security]
---

A service that needed no login became the way in. Hyundai Motor Securities confirmed on 21 December 2026 that an intrusion through the general customer inquiry section of its mobile website exposed personal data belonging to 19,225 customers.

The brokerage noticed abnormal external access attempts late on 18 December, blocked the attacking internet address within about 30 minutes and suspended the affected service. It confirmed the following afternoon, 19 December, that customer information had leaked. Blocking the address quickly did not undo the exposure: the records were already out.

```stats
wide: true
caption: "Figures confirmed by Hyundai Motor Securities on 21 December 2026"
items:
  - value: "19,225"
    label: "Customers affected"
    tone: red
  - value: "11"
    label: "Data fields at most per customer"
  - value: "18 Dec"
    label: "Intrusion, about 11 p.m. Korean time"
    tone: yellow
  - value: "30 min"
    label: "Time before the address was blocked"
```

## What was exposed

The fields vary by customer. Across the affected group they cover user IDs, account numbers, names in Korean and English, dates of birth, mobile and home phone numbers, home addresses and email addresses. Two further items, the real-name verification number and the account password, were stored in encrypted form, which the company says cannot be read without a key.

That split matters. Encrypted passwords are not the same as usable passwords, and the brokerage says no financial loss or secondary harm had been confirmed as of 21 December. The plain fields are still enough for convincing impersonation: a caller or message that already knows a name, account number, birth date and address can sound like the brokerage itself.

```compare
wide: true
columns:
  - title: "Readable fields exposed"
    tone: red
    icon: warning
    items:
      - "User IDs and account numbers"
      - "Names, dates of birth and home addresses"
      - "Mobile and home phone numbers, email addresses"
  - title: "Encrypted, the company says"
    tone: green
    icon: lock
    items:
      - "Real-name verification numbers"
      - "Account passwords"
      - "No financial loss confirmed by 21 December"
```

## How it unfolded

```timeline
title: "From intrusion to public confirmation"
items:
  - date: "18 Dec 2026"
    title: "Intrusion through the mobile website"
    body: "Abnormal access attempts hit the general customer inquiry service, which could be reached without logging in, at about 11 p.m. Korean time."
    tone: red
  - date: "18 Dec 2026"
    title: "Address blocked, service suspended"
    body: "Within about 30 minutes the brokerage blocked the attacking internet address and stopped the affected service."
  - date: "19 Dec 2026"
    title: "Leak confirmed"
    body: "At about 3:30 p.m. the company confirmed that customer information had been exposed."
  - date: "21 Dec 2026"
    title: "Breach made public"
    body: "Hyundai Motor Securities confirmed 19,225 affected customers, said it had reported the incident to the Financial Supervisory Service and other authorities, and opened a lookup service and consultation centre."
```

The brokerage has not named the weakness in the inquiry service that made the access possible, nor said whether the records left before the address was blocked. It says other systems are being checked and security reviews strengthened.

## What affected customers should do

```steps
title: "Steps for Hyundai Motor Securities customers"
items:
  - title: "Check which fields were exposed"
    body: "Use the lookup service reached through the brokerage homepage, typed in directly rather than through a link in a message, to see which of your own items were involved."
  - title: "Change the account password"
    body: "Encryption lowers the risk, but a fresh password closes the question. Change it anywhere else the same password was reused."
  - title: "Treat informed callers as unproven"
    body: "A call, text or email quoting an account number or birth date proves only that the sender has the leaked fields. End the contact and reach the brokerage through a number found independently."
  - title: "Watch the account itself"
    body: "Check balances and recent activity for trades or transfers that were not authorised, and report anything unfamiliar through the official consultation centre."
```

The question still open is the entry point. Until Hyundai Motor Securities explains how a no-login inquiry service could reach account numbers and addresses for 19,225 people, customers have the field list and the timeline, but not the cause.
