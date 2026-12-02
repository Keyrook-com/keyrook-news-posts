---
title: "BreachForums breached: 711,500 accounts exposed, including private messages"
summary: "HIBP added the BreachForums breach on 2 Dec 2026: 711,500 email addresses, usernames and Argon2 password hashes, plus forum posts and private messages."
date: "2026-12-02T11:55:00Z"
section: "breach-watch"
tags: [breachforums, data-breach, passwords, have-i-been-pwned, cybercrime]
layout: "standard"
accent: "red"
kicker: "Confirmed breach"
pointsTitle: "In short"
points:
  - "BreachForums was itself breached in December 2026, exposing 711,500 email addresses."
  - "Usernames, Argon2 password hashes, forum posts and private messages were also exposed."
  - "About 97% of the addresses were already known to HIBP from earlier breaches."
  - "Change any reused password and treat forum messages as now public."
affects:
  - { name: "BreachForums" }
sources:
  - url: "https://haveibeenpwned.com/Breach/BreachForums2026"
    title: "BreachForums (2026) Data Breach"
    publisher: "HIBP"
  - url: "https://undercodenews.com/breachforums-suffers-major-data-breach-as-711000-email-addresses-and-password-hashes-are-exposed-video/"
    title: "BreachForums Suffers Major Data Breach as 711,000 Email Addresses and Password Hashes Are Exposed + Video"
    publisher: "Undercode News"
related: ["security"]
---

BreachForums, a cybercrime forum where stolen databases change hands, has itself been breached. [HIBP](https://haveibeenpwned.com/Breach/BreachForums2026) added the incident to its database on 2 December 2026, recording 711,500 affected email addresses alongside usernames, Argon2 password hashes, forum posts and private messages. The breach itself took place in December 2026.

The forum was reportedly compromised by a rival forum, though that attribution still needs independent verification. Repeated shutdowns, leadership disputes and competing copies have left several incarnations of BreachForums in circulation, and rivalry between them has become a source of leaks in its own right.

```stats
wide: true
caption: "Figures from HIBP, 2 Dec 2026"
items:
  - value: "711,500"
    label: "Email addresses exposed"
    note: "Added to HIBP on 2 Dec 2026"
    tone: red
  - value: "97%"
    label: "Addresses already known to HIBP"
    note: "From earlier breaches, not this forum"
    tone: neutral
  - value: "Dec 2026"
    label: "When the breach occurred"
    note: "Rival-forum attribution unverified"
    tone: neutral
```

## Private messages are the sensitive part

Email addresses and usernames attract the headline number, but the private messages may matter more. Conversations on a forum of this kind can reveal relationships between threat actors, negotiations over stolen data, marketplace activity and disputes between administrators. Anyone who sent messages there should assume the contents are now public.

An email address or username in the dump does not by itself prove the real-world identity of its owner, or that the owner committed any crime. What it does prove is that the address was registered on the forum — and that the messages attached to it are no longer private.

```callout
tone: red
title: "Assume forum messages are now public"
icon: warning
body: |
  Treat anything posted or sent by private message on BreachForums as visible to others from now on — including conversations that name other people or describe illegal activity.
```

## Argon2 slows attackers down — it does not stop them

Argon2 is a strong password-hashing algorithm, designed to make cracking expensive in time and computing power. That raises the cost of recovering passwords from the stolen hashes, especially for long, unique passwords. Weak or reused passwords remain vulnerable to offline guessing, and any password recovered this way can be tried against other services where the same credentials were used.

## Most of the addresses were already known

About 97% of the exposed email addresses were already in HIBP's database from earlier breaches. That overlap means the new exposure is largely a repeat for most addresses — but the remaining 3% appeared for the first time, and the posts and private messages are new regardless of whether an address was seen before.

## Not the first BreachForums breach

HIBP already lists separate BreachForums incidents, including one in 2025 covering about 672,200 addresses and a Version 5 incident covering about 339,800. Those are distinct records and should not be added to the new 711,500 figure.

```steps
title: "If you ever had a BreachForums account"
items:
  - title: "Change the password"
    body: "Change it on BreachForums and everywhere else the same password was used."
  - title: "Turn on two-factor authentication"
    body: "Add it to every account that offers it, starting with email."
  - title: "Check exposure"
    body: "Search your email address at [HIBP](https://haveibeenpwned.com)."
  - title: "Watch for phishing"
    body: "Expect targeted phishing at the exposed addresses. Treat unexpected password-reset messages with suspicion."
  - title: "Assume messages are public"
    body: "Treat anything posted or sent by private message on the forum as now visible to others."
```
