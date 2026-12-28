---
title: "Vodafone UK breach exposes bank details of up to 25,000 customers"
summary: "Vodafone confirmed on 27 December 2026 that an intruder reached bank account numbers, sort codes and partial card details for fewer than 25,000 UK customers."
date: 2026-12-28T00:55:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Vodafone confirmed the breach on 27 December 2026, five days after finding unauthorised access on 22 December."
  - "Fewer than 25,000 UK customers are affected, and the exposed items differ from one customer to the next."
  - "Notices list contact details, bank account numbers and sort codes, partial card details and recent device purchases."
  - "The notices say PINs, online banking logins and passwords were not part of the data that was reached."
  - "Vodafone has not said how the intruder got in, or whether customer data was copied out of its systems."
affects:
  - name: "Vodafone UK"
    logo: vodafone
image:
  file: "vodafone-building-london.webp"
  alt: "A Vodafone building with blue glass panels and a red Vodafone sign on Webber Street in London"
  caption: "Image: Christine Matthews, CC BY-SA 2.0, via Wikimedia Commons"
sources:
  - url: https://www.bleepingcomputer.com/news/security/vodafone-data-breach-exposes-banking-details-of-some-uk-customers/
    title: "Vodafone data breach exposes banking details of some UK customers"
    publisher: "BleepingComputer"
related: [security]
---

Vodafone confirmed on 27 December 2026 that an unauthorised third party reached information about some of its UK customers, after the company spotted access to limited parts of its digital environment on 22 December and took the affected systems offline. Fewer than 25,000 customers are affected, Vodafone told BleepingComputer, out of roughly 28 million served by its UK business since the merger with Three in 2025.

Affected customers were emailed directly on 27 December. Copies of that notice shared by customers list email addresses and other contact details, bank account numbers with sort codes, partial payment card details, and account information that can include recent device purchases. Vodafone stressed that the mix varies by person, so the notice in each inbox is the record that matters, not the full list.

```stats
wide: true
caption: "The Vodafone UK disclosure of 27 December 2026"
items:
  - value: "<25,000"
    label: "UK customers affected"
    note: "Exact total not published"
    tone: red
  - value: "22 Dec"
    label: "Unauthorised access found"
    note: "Affected systems taken offline"
    tone: yellow
  - value: "27 Dec"
    label: "Customers emailed"
    note: "Five days later, over Christmas"
    tone: blue
  - value: "28 million"
    label: "UK customers in total"
    note: "After the merger with Three"
    tone: neutral
```

## Why bank details matter even without passwords

The notice says PINs, online banking logins and passwords were not reached. That limits the immediate danger: an account number and sort code alone do not open online banking, and partial card details are not a usable card.

The risk is impersonation. A caller or message that already knows a name, contact details, bank identifiers and which handset was bought recently sounds like Vodafone or a bank, and that credibility is what fraud scripts need. The same details can also support attempts to set up payments or to pass identity checks that lean on account numbers. Customers should expect convincing follow-up contact that quotes real details from the breach, and treat that knowledge as proof of nothing.

Vodafone said communication services were not affected, that no further suspicious activity has been detected since the incident, and that the breach was reported to the UK Information Commissioner's Office. What remains undisclosed is the entry route and whether data was copied out, which leaves open how far the records may travel.

## What affected customers should do now

```steps
title: "If Vodafone emailed you on 27 December"
items:
  - title: "Read your own notice closely"
    body: "The exposed items differ by customer. Note whether bank details, partial card details or purchase records are listed for your account."
  - title: "Check statements and Direct Debits from 22 December"
    body: "Look for payments, new Direct Debits or small test amounts you do not recognise, and query anything unfamiliar with your bank."
  - title: "Reach your bank through a number you trust"
    body: "In the UK, dialling 159 connects customers of most banks to their own bank. Never use a number supplied in an unexpected message."
  - title: "Contact Vodafone through its app or website"
    body: "Type the address yourself. A genuine breach email also gives criminals a template, so links and numbers in messages prove nothing."
  - title: "Refuse requests for PINs and one-time codes"
    body: "Neither Vodafone nor a bank needs a PIN or a code sent to your phone to deal with this breach. Hang up and call back on a trusted number."
```

The five-day gap between discovery on 22 December and customer emails on 27 December, across Christmas, is the part regulators will examine. For customers, the practical task is narrower: watch the bank account named in the notice, and assume that anyone quoting a recent purchase or a sort code may simply be reading from the stolen record.
