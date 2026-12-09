---
title: "Hyundai Card breach exposes data of 800,000 merchant owners"
summary: "Hyundai Card said on 8 December 2026 that data of about 800,000 merchant owners leaked after attackers abused a public lookup page. Resident registration numbers and card payment data were not leaked."
date: 2026-12-09T00:50:00Z
section: breach-watch
tags: [data-breach, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
points:
  - "Attackers abused a public merchant lookup page that needed no login, then pulled owners' personal data through it."
  - "About 800,000 merchant owners are affected. Resident registration numbers and card payment data were not leaked."
  - "Hyundai Card blocked the suspect addresses, reported the breach, and will notify owners individually and cover proven losses."
affects:
  - { name: Hyundai Card }
image:
  file: "hyundai-card-logo.jpg"
  alt: "The Hyundai Card logo"
  caption: "Image: Seoul Economic Daily"
sources:
  - url: https://www.koreajoongangdaily.com/business/hyundai-card-data-leak-affects-about-800000-merchant-owners/13013111
    title: "Hyundai Card data leak affects 800,000 merchant owners in Korea"
    publisher: "Korea JoongAng Daily"
  - url: https://en.sedaily.com/finance/2026/12/08/hyundai-card-hack-leaks-data-on-800000-merchant-owners
    title: "Hyundai Card Hack Leaks Data on 800,000 Merchant Owners"
    publisher: "Seoul Economic Daily"
---

Hyundai Card, one of South Korea's largest card issuers, says personal data of about 800,000 merchant owners leaked after attackers abused a page on its own website that anyone could use without logging in.

The page let anyone look up a merchant's name, address, phone number and point reward rate — no account needed. On 6 December, Hyundai Card noticed an unusually large volume of queries hitting it. Reviewing the logs, the company found signs that attackers had pulled far more than the public merchant details: the personal data of the owners behind those businesses.

```stats
wide: true
caption: "The breach in figures"
items:
  - value: "800,000"
    label: "Merchant owners affected"
    tone: red
  - value: "6 Dec"
    label: "Unusual queries detected"
    tone: yellow
  - value: "8 Dec"
    label: "Breach reported to regulators"
    tone: blue
```

## What was taken — and what was not

```compare
wide: true
columns:
  - title: "Leaked or suspected leaked"
    tone: red
    icon: warning
    items:
      - "Owners' names, mobile and home phone numbers, home addresses and email addresses"
      - "Encrypted bank account numbers"
      - "Merchant names, addresses, phone numbers and point reward rates"
  - title: "Not leaked"
    tone: green
    icon: shield-check
    items:
      - "Resident registration numbers"
      - "Card payment information"
      - "No secondary damage confirmed so far"
```

The company stressed that resident registration numbers and card payment information were not queried or leaked, and that no secondary damage to merchant owners has been confirmed so far. The exact scope is still under investigation.

## How Hyundai Card responded

Hyundai Card blocked the internet addresses behind the abnormal access, including addresses used to route around its controls, and tightened security monitoring. It reported the breach to the Financial Supervisory Service and the Personal Information Protection Commission on 8 December, and said it will notify affected owners one by one by email and text message. The company also said it will compensate owners for proven financial losses from the leak, in line with the law.

The disclosure came the same day NHN Payco reported a breach affecting about 6 million users — the latest in a run of incidents hitting South Korea's financial industry.

```timeline
title: "How the breach unfolded"
items:
  - date: "6 Dec 2026"
    title: "Unusual queries spotted"
    body: "Hyundai Card notices a large volume of queries on its public merchant reward-rate lookup page and confirms signs of a data leak."
  - date: "8 Dec 2026"
    title: "Breach reported"
    body: "The company reports the incident to the Financial Supervisory Service and the Personal Information Protection Commission, and starts notifying affected owners."
```

## What to do

```steps
title: "If you are a Hyundai Card merchant owner"
items:
  - title: "Watch for the official notice"
    body: "Hyundai Card is contacting affected owners individually by email and text message. Expect that notice before acting on any other message about the leak."
  - title: "Expect phishing attempts"
    body: "Treat calls, texts or emails claiming to be from Hyundai Card with suspicion. The company will not ask for card numbers, passwords or one-time codes by text."
  - title: "Check your accounts"
    body: "Review bank statements for unfamiliar transactions and report anything odd to your bank and to Hyundai Card."
  - title: "Keep records of any loss"
    body: "If you suffer a financial loss linked to the leak, keep the evidence: the company says it will compensate proven losses."
```

```faq
items:
  - summary: "Was my card number leaked?"
    body: "No. Hyundai Card says card payment information was not accessed or leaked."
  - summary: "Should merchant owners change a password or card?"
    body: "Nothing in the disclosure points to passwords or card details, so no change is needed on this evidence — but stay alert for phishing that uses leaked contact details."
```
