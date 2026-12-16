---
title: "Chan Brothers breach exposes passport details of 80,000 customers"
summary: "Chan Brothers said on 16 December 2026 that data for about 80,000 travel customers was extracted from a third-party booking server, including passport details."
date: 2026-12-16T13:05:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "About 80,000 Chan Brothers Travel and Chan's World Holidays customers are affected, the group said on 16 December."
  - "Passport details, email addresses and contact numbers may have been exposed, varying by customer."
  - "No credit card or bank account information was involved, and travel services are unaffected, the group said."
  - "Unauthorised access to a third-party booking server was found late on 10 December; customers were emailed on 15 December."
affects:
  - name: "Chan Brothers Travel"
sources:
  - url: https://smtpedia.com/chan-brothers-breach-80000-customers-passport-emails/
    title: "Chan Brothers Breach Exposes Passport Details, Emails and Phone Numbers of About 80,000 Customers"
    publisher: "SMTPedia"
  - url: https://singaporeinformer.com/2026/12/16/chan-brothers-data-breach-under-pdpc-investigation/
    title: "Chan Brothers Data Breach Under PDPC Investigation"
    publisher: "Singapore Informer"
related: [security]
---

Singapore travel group Chan Brothers said on **16 December 2026** that personal data for about **80,000 customers** of Chan Brothers Travel and Chan's World Holidays was extracted in an incident involving a server run by a third-party service provider. The server supported the agencies' booking-related systems.

The detail that sets this breach apart from a routine mailing-list leak is the passport data. A name and email address make phishing more convincing. Passport details, paired with a phone number and a real travel booking history, can also help an attacker impersonate a traveller to an airline, a hotel or a bank, and they cannot be changed as easily as a password.

```stats
wide: true
caption: "Figures given by Chan Brothers, reported 16 December 2026"
items:
  - value: "80,000"
    label: "Customers affected"
    note: "Across two travel brands"
    tone: red
  - value: "95%"
    label: "Held local passports"
    note: "About 5 percent held foreign passports"
    tone: yellow
  - value: "10 Dec"
    label: "Access identified"
    note: "At about 10.50pm Singapore time"
    tone: blue
  - value: "15 Dec"
    label: "Customers emailed"
    note: "Five days after detection"
    tone: green
```

## What was taken, and what was not

Chan Brothers said the information that may have been exposed varies between customers and includes passport details, email addresses and contact numbers. Reporting of the customer notification email, dated 15 December, adds names and dates of birth to the list of fields supplied to process reservations that may have been affected.

The group said no credit card details or bank account information were involved, and that its travel services remain unaffected. That limits the immediate card-fraud risk, but it does not remove the identity risk: passport numbers and dates of birth are long-lived identifiers, and most people keep the same passport for years.

## How the incident unfolded

```timeline
title: "From detection to disclosure"
items:
  - date: "10 Dec 2026"
    title: "Unauthorised access identified"
    body: "Chan Brothers identified access to part of its systems, including the booking system, at about 10.50pm."
  - date: "10 Dec 2026"
    title: "Containment begins"
    body: "The group said it blocked access from foreign internet addresses other than those in Singapore and Malaysia."
    tone: yellow
  - date: "15 Dec 2026"
    title: "Affected customers emailed"
    body: "Notification emails began five days after the access was identified."
  - date: "16 Dec 2026"
    title: "Regulator confirms investigation"
    body: "Singapore's Personal Data Protection Commission said it was aware of the incident and investigating."
    tone: red
```

Chan Brothers said it engaged external cybersecurity specialists, notified the Personal Data Protection Commission and the Cyber Security Agency of Singapore, and set up a dedicated team for affected customers. The commission said on 16 December that it is investigating, and the cyber agency said it had reached out to offer mitigation advice.

What has not been said matters too. The group has not named the third-party provider, explained how the server was entered, said how long the access lasted before 10 December, or confirmed whether the extracted data has been offered for sale or used. Until those answers arrive, affected customers should assume the data is in someone else's hands, because the group itself used the word extracted.

## What affected customers should do now

```steps
title: "Protect the identity, not just the booking"
items:
  - title: "Treat travel messages as suspect"
    body: "A message that quotes a real trip, passport detail or booking reference is not proof it came from Chan Brothers. Contact the agency through a number or address you already trust, not links in the message."
  - title: "Watch for impersonation attempts"
    body: "Be wary of calls or messages claiming to rebook, refund or verify a trip, especially any that ask for a one-time code, card details or a copy of your passport."
  - title: "Ask what fields of yours were exposed"
    body: "The exposed fields vary by customer. Use the dedicated support team named in the notification email to ask exactly which of your details were in the extracted set."
  - title: "Consider passport replacement advice"
    body: "If your passport number was exposed, ask the issuing authority whether replacement is advised in your case, and keep the breach notice as a record."
  - title: "Lock down email and phone accounts"
    body: "Email and mobile numbers were in scope, so turn on strong two-factor authentication and check that account recovery details have not been changed."
```

The wider lesson is about where travel data sits. Customers hand passport copies to an agency they know, but the data often rests on systems run by booking providers they have never heard of. When that layer is breached, the customer still carries the risk, and the first sign may be a phishing message that knows exactly where they were going.
