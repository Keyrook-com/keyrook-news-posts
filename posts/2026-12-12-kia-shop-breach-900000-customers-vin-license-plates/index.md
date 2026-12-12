---
title: "Kia Shop breach exposes 900,000 customers' VINs and license plates"
summary: "NHN Commerce said on 11 December 2026 that the NHN Cloud hack leaked names, login IDs, vehicle identification numbers and license plates for about 900,000 Kia Shop customers."
date: 2026-12-12T00:56:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: feature
accent: red
kicker: "Confirmed breach"
toc: true
points:
  - "NHN Commerce notified Kia Shop customers on 11 December 2026; the data was pulled on 4 December."
  - "About 900,000 customers had names, login IDs and identity-linking values exposed."
  - "Vehicle records were taken too: VINs, license plates, contract numbers and delivery dates."
  - "Passwords, resident registration numbers, card and account numbers, phone numbers and addresses were not included."
  - "Kia's own network was not breached; the entry point was cloud provider NHN Cloud."
affects:
  - { name: "Kia", logo: kia }
  - { name: "NHN Commerce" }
image:
  file: "kia-sorento.jpg"
  alt: "A white Kia Sorento on display in a showroom"
  caption: "Image: Captainmorlypogi1959 / Wikimedia Commons (CC BY-SA 4.0)"
sources:
  - url: https://www.mt.co.kr/en/industry/2026/12/11/2026121117270828822
    title: "Personal information of 900,000 Kia Shop customers leaked in cyberattack"
    publisher: "Money Today"
  - url: https://www.news-s.kr/en/articles/L261211211319941e
    title: "NHN Cloud Hacking Triggers Domino Effect... Kia Shop Customers' Personal Information and Vehicle Data of 900,000 Leaked"
    publisher: "News S"
---

The NHN Cloud hack has claimed another set of victims. NHN Commerce, which runs Kia's official online store, Kia Shop, told customers on 11 December 2026 that personal and vehicle data for about 900,000 people had been copied out of the shop's database. Kia's own internal network was not breached. The intruder came through the cloud provider underneath the store.

That distinction matters less to the customers than what was taken: names and login IDs, the identity-linking value known in South Korea as CI, and a detailed vehicle record for each buyer, including the vehicle identification number (VIN), license plate, contract number and delivery date. Passwords, resident registration numbers, bank account and card numbers, phone numbers and addresses were not in the leaked set, the company said.

```stats
wide: true
caption: "Figures from NHN Commerce's 11 December 2026 customer notice"
items:
  - value: "900,000"
    label: "Customers affected"
    note: "Kia Shop members in South Korea"
    tone: red
  - value: "1 minute"
    label: "Database extraction"
    note: "19:16 to 19:17 on 4 December, Korea time"
  - value: "9 Dec"
    label: "Leak identified"
    note: "Five days after the data was pulled"
  - value: "None"
    label: "Passwords or card numbers"
    note: "According to NHN Commerce"
    tone: green
```

## One minute in the database, a night of exfiltration

The timeline NHN Commerce published is unusually precise. Unauthorised access through the cloud provider's server facilities ran from the evening of 4 December into 5 December. The Kia Shop database itself was queried for about a minute on the evening of 4 December, and the results were sent out over the following night. The cloud provider told NHN Commerce about the intrusion late on 6 December, but the company says it only confirmed on 9 December that Kia Shop personal data had been extracted. Customers were notified on 11 December.

NHN Commerce says it blocked the attacking addresses, isolated the affected servers, inspected its systems, replaced authentication credentials and reported the incident to South Korea's privacy and security authorities. It has opened a channel for damage reports and says it will contact affected customers individually about remedies.

```compare
wide: true
columns:
  - title: "Confirmed leaked"
    tone: red
    icon: warning
    items:
      - "Names, member IDs and login IDs"
      - "CI identity-linking values and membership numbers"
      - "VINs, license plates, model codes and contract numbers"
      - "Vehicle delivery dates and times"
  - title: "Said to be safe"
    tone: green
    icon: shield-check
    items:
      - "Login passwords"
      - "Resident registration numbers"
      - "Bank account and card numbers"
      - "Phone numbers and addresses"
```

## Why vehicle data is the sharp edge

A name and login ID enable phishing. A VIN and license plate tied to a named owner enable something more specific: fake recall notices, warranty and insurance offers, service bookings, fines and toll claims, all quoting the exact car and plate. The CI value adds a further risk in South Korea, where it links a person's identity across services that use the same verification system.

This is also the second large disclosure from the same cloud incident in a week. NHN Payco's breach, confirmed days earlier, exposed data for millions of payment members and merchants, and a separate commerce service, T Deal, was also reported affected. Each new notice is a reminder that one provider's compromise keeps surfacing in other companies' customer lists, on a delay set by each tenant's own investigation.

```timeline
title: "How the incident unfolded"
items:
  - date: "4 Dec 2026"
    title: "Database pulled in one minute"
    body: "Access through NHN Cloud facilities reaches the Kia Shop database in the evening; the extracted data is sent out overnight into 5 December."
  - date: "6 Dec 2026"
    title: "Cloud provider raises the alarm"
    body: "NHN Cloud tells NHN Commerce about the intrusion late in the evening and confirms its Gwangju data center was breached."
  - date: "9 Dec 2026"
    title: "Kia Shop leak confirmed internally"
    body: "NHN Commerce identifies that personal data was extracted and reports the incident to the authorities."
  - date: "11 Dec 2026"
    title: "Customers notified"
    body: "About 900,000 Kia Shop customers are told their identity and vehicle records were leaked."
```

## What Kia Shop customers should do now

```steps
title: "Protect yourself after the Kia Shop breach"
items:
  - title: "Treat car-specific messages as suspect"
    body: "A recall, service, insurance or fine notice that quotes your model, plate or delivery date can still be fake. Verify it through the Kia app, your dealer or an official number you looked up yourself."
  - title: "Do not click links in breach follow-ups"
    body: "NHN Commerce warned customers not to respond to suspicious calls, texts or emails and not to open links inside them. Compensation and remedy offers are a common lure."
  - title: "Change the password anyway"
    body: "Passwords were not in the leaked set, but login IDs were. Set a fresh, unique password for Kia Shop and anywhere the same password was reused, and turn on extra sign-in checks where offered."
  - title: "Watch identity-linked accounts"
    body: "Because CI values were exposed, be alert to account recovery or verification attempts on other Korean services that rely on identity linking, and report anything you did not start."
  - title: "Report damage through official channels"
    body: "Use the reporting channel in NHN Commerce's notice, and in South Korea the privacy violation hotline on 118, rather than any contact detail sent to you unsolicited."
```

NHN Commerce has apologised and promised a full investigation, but two questions remain open: how the cloud facilities were entered, and how many more tenants of the same provider will be sending breach notices this month. For Kia Shop customers, the practical line is simple. Anyone who can quote your car back to you has not proved they are Kia.
