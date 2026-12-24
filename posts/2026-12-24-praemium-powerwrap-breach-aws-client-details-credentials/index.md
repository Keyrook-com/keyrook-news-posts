---
title: "Praemium Powerwrap breach: compromised credentials opened client data on AWS"
summary: "Praemium told the ASX on 24 December 2026 that compromised credentials opened a secondary Powerwrap data environment on AWS, possibly holding client details."
date: 2026-12-24T12:55:00Z
section: breach-watch
tags: [data-breach, privacy, aws]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Praemium disclosed the incident to the ASX on 24 December 2026 and reported it to the OAIC."
  - "Compromised credentials were used to reach a secondary Powerwrap data environment hosted on AWS."
  - "Names, contact details, dates of birth and account information may have been accessed."
  - "The environment is separate from the main platform, with no evidence client funds were accessed."
  - "Praemium has not said how many clients are affected or when the access happened."
affects:
  - name: "Praemium Powerwrap"
  - name: "Amazon Web Services"
    logo: amazonwebservices
sources:
  - url: https://www.privatebankerinternational.com/news/australias-praemium-reports-data-security-incident/
    title: "Australia's Praemium reports data security incident"
    publisher: "Private Banker International"
  - url: https://cybersecurityhunter.com/praemium-powerwrap-data-breach-december-2026/
    title: "Praemium (Powerwrap) data breach"
    publisher: "Cybersecurity Hunter"
related: [security]
---

Praemium, the Melbourne investment platform provider, told the Australian Securities Exchange on 24 December 2026 that an intruder used compromised credentials to reach a secondary data environment for its Powerwrap platform. The environment is hosted on Amazon Web Services and sits apart from the primary investment platform.

Praemium said it has revoked the compromised credentials and secured the environment, and that its security and technology teams are still investigating how the access happened and how far it reached. The incident has been reported to the Office of the Australian Information Commissioner, the national privacy regulator.

```callout
tone: yellow
title: "No affected count yet"
icon: warning
body: |
  Praemium has not said how many clients or accounts sit in the secondary
  environment, when the access began, or whether data was copied out.
  Until those answers arrive, the disclosure is an early notification,
  not a measure of the harm.
```

## What may have been accessed

The company listed four kinds of information that may be involved: client names, contact details, dates of birth and account information. It did not list passwords, bank account numbers or identity document numbers, and it has not confirmed whether any records were taken rather than merely reachable.

```compare
wide: true
columns:
  - title: "What Praemium confirmed"
    tone: red
    icon: warning
    items:
      - "Unauthorised access to a secondary Powerwrap environment on AWS"
      - "Compromised credentials were the way in, and have been revoked"
      - "Names, contact details, birth dates and account information may be involved"
      - "The OAIC has been notified and the investigation continues"
  - title: "What Praemium says was not reached"
    tone: green
    icon: shield-check
    items:
      - "The primary investment platform"
      - "Any direct route to client funds"
      - "No evidence that client funds were accessed"
```

That separation protects balances, but it does not neutralise the data at risk. A name tied to a birth date, contact details and the knowledge that someone holds a Powerwrap account is enough to build a convincing impersonation: a call or message that already knows those facts sounds like the platform, an adviser or a bank, and can be used to extract the passwords and codes that were not in the environment.

Praemium pointed to controls it says remain in place across its broader systems, including multi-factor authentication, access restrictions, encryption and continuous monitoring, under a framework aligned with ISO 27001 and ISO 27002. The disclosure does not say which of those controls covered the secondary environment, whose credentials were compromised, or how they were obtained. Hosting on AWS does not by itself mean AWS was breached; the credentials were Praemium's to protect.

## What Powerwrap clients should do

```steps
title: "Steps for Powerwrap clients"
items:
  - title: "Verify unexpected contact independently"
    body: "If a call, email or text claiming to be Praemium, Powerwrap or an adviser asks for action, do not use its links or numbers. Sign in through the address already used for the account, or call a number from an earlier statement, and check there."
  - title: "Refuse password and code requests"
    body: "Knowing a name, birth date and account relationship does not prove a caller is genuine. Never share a password, passcode or one-time code, and end any call that asks for one."
  - title: "Check account activity and contact details"
    body: "Review recent transactions, withdrawals and any changes to email, phone or bank details on the account. Report anything unfamiliar to the adviser or platform straight away."
  - title: "Turn on multi-factor authentication"
    body: "Where the account or its email address does not already require a second factor, enable it. A stolen identity detail is far less useful when sign-in also needs a code from a separate device."
```

The open questions are the ones that decide the real exposure: how many clients were in the secondary environment, how long the credentials worked, and whether records left it. Secondary environments are a recurring weak point precisely because they can hold copies of production data outside the controls watched most closely. Praemium clients should assume their identity details may be known to an impersonator until the company publishes a firmer account of what was accessed.
