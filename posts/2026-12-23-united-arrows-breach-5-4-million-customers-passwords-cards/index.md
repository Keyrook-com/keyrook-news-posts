---
title: "United Arrows breach: data on 5.42 million people taken, hashed passwords included"
summary: "United Arrows confirmed on 22 December 2026 that intruders took data on about 5.42 million people, including hashed passwords and partial card details."
date: 2026-12-23T12:55:00Z
section: breach-watch
tags: [data-breach, passwords, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "United Arrows confirmed on 22 December 2026 that customer data was taken on 5 to 6 December."
  - "The three groups in its notice add up to about 5.42 million people."
  - "Names, addresses, birth dates, hashed passwords and partial card details were taken."
  - "Browsing and purchase history was taken from a separate analytics system."
  - "No misuse had been confirmed as of 22 December; customer emails began that day."
affects:
  - { name: "United Arrows" }
sources:
  - url: https://www.united-arrows.co.jp/news/16762/
    title: "Apology and notice on the leak of personal information from unauthorised access to our systems, second report"
    publisher: "United Arrows"
  - url: https://breachhistory.com/blog/united-arrows-data-breach-december-2026
    title: "United Arrows Breach: 5.42 Million Customers Affected"
    publisher: "BreachHistory"
related: [security]
---

Japanese fashion retailer United Arrows confirmed on 22 December 2026 that an intruder took personal data on about 5.42 million people from systems behind its online store. The company had first warned of a possible leak on 7 December. Its second report settles the question: data was copied out, and the affected fields include hashed passwords and fragments of payment cards.

The total needs one piece of arithmetic. United Arrows gives three non-overlapping groups rather than a single headline figure, and those groups add up to roughly 5.42 million people. Which fields were taken varies from customer to customer, so nobody should assume every item below applies to them.

```chart
type: hbar
title: "People affected, by system"
unit: million people
source: "United Arrows, second report, 22 December 2026"
labels: [Management only, Analytics only, Both systems]
series:
  - name: People
    values: [1.31, 2.75, 1.36]
```

## What happened

United Arrows said the outside company that runs its business systems reported the unauthorised access. Investigators found that on 5 and 6 December 2026 a third party bypassed access restrictions, entered the systems used to manage and analyse the online store, and took some of the information held on their servers.

The retailer said it then blocked the unauthorised traffic, restricted where connections could come from, invalidated related credentials and closed the entry route. The online store itself and the official app run on separate systems, were given the same extra protections, and kept operating.

How the intruder got past the access restrictions is still not explained. United Arrows said cause analysis and scope checks are continuing, and that it has filed a preliminary report with Japan's Personal Information Protection Commission and consulted police. As of 22 December it had confirmed no misuse of the leaked data and no secondary harm.

## What was taken

```compare
wide: true
columns:
  - title: "Store management system"
    tone: red
    icon: warning
    items:
      - "Name, address, phone number and email address"
      - "Date of birth, gender and member identifiers"
      - "Password in hashed form and loyalty points balance"
      - "For some orders: cardholder name, first six and last two card digits, expiry date"
  - title: "Analytics system"
    tone: yellow
    icon: eye
    items:
      - "Member identifier"
      - "Site browsing history and purchase history"
      - "Device, operating system and browser details"
      - "Actions taken on the site"
```

Two boundaries matter. United Arrows does not hold full card numbers or security codes, so neither was in the leak; the card fragment alone cannot be used to pay. Passwords were stored hashed, which makes them hard to reverse, but a weak or reused password can still be guessed offline once its hash is out.

The notice also covers two groups readers might not expect. For 569 people, records included support-contact history from an older online store that closed in 2022. Some former members are included too, because account data is deleted at the end of the month after cancellation while order records are kept longer for legal and accounting reasons.

## What to do now

United Arrows began emailing affected customers on 22 December and posted a notice in the online store account area. Where individual contact is not possible, the public notice stands in for it, so former members should check rather than wait for an email.

```steps
title: "Steps for United Arrows customers"
items:
  - title: "Change the store password, and any reuse of it"
    body: "Set a new, unique password for the United Arrows account. If the same password was used anywhere else, change it there too, starting with email and banking, because the hashed copy may be attacked offline."
  - title: "Expect convincing phishing"
    body: "Names, addresses, birth dates, purchase history and card fragments are exactly the material that makes a fake order or refund message look real. United Arrows says it never asks for passwords or card numbers by email, text message or phone; delete messages that do, without opening links or attachments."
  - title: "Check the notice through the store itself"
    body: "Open the online store or app directly and read the account-area notice instead of following links in an email. A genuine notification and a fake one can arrive the same way."
  - title: "Watch the card that was used for orders"
    body: "Only the first six and last two digits and the expiry date were taken, which is not enough to charge the card. Still, check statements for unfamiliar charges and tell the card issuer if anything looks wrong."
```

Questions go to a dedicated United Arrows customer desk on 0120-066-602, weekdays 10:00 to 17:00 Japan time, closed on weekends, public holidays and from 30 December to 3 January. The next update that matters is the entry route: until the company explains how access restrictions were bypassed, customers cannot judge whether the same route threatens other retailers using outside system operators.
