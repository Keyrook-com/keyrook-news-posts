---
title: "Fujicco breach leaks 2.43 million customer records in Japan"
summary: "Fujicco said on 25 December 2026 that 2,434,597 customer records leaked from its online shop database, including names, addresses, birth dates and order details."
date: 2026-12-26T12:57:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Fujicco disclosed the leak on 25 December 2026, five days after a malicious file was used to operate its customer database on 20 December."
  - "The 2,434,597 figure counts records, not people, and may include duplicates and gift recipients, Fujicco said."
  - "Leaked fields include names, addresses, birth dates, phone numbers, email addresses, delivery notes and order dates."
  - "Card data was queried in 150 cases, with no record found of it being taken out; numbers were masked and stored encrypted."
  - "The online shop was closed on 22 December, and no misuse had been reported to Fujicco as of 24 December."
affects:
  - name: "Fujicco"
image:
  file: "fujicco-logo.webp"
  alt: "The Fujicco logo, a red and orange mark beside the company name in Japanese"
  caption: "Image: Fujicco"
sources:
  - url: https://www.fujicco.co.jp/upload/pr_261225.pdf
    title: "Notice and apology about a personal data leak after unauthorised access to the mail-order site"
    publisher: "Fujicco"
  - url: https://itdef.net/en/learn/fujicco-online-shop-data-breach-2026
    title: "Fujicco Online Shop Data Breach (Japan)"
    publisher: "ITD"
related: [security]
---

Japanese food maker Fujicco said on 25 December 2026 that personal data from its online shop leaked outside the company after an intruder reached the server behind the shop. The company put the leak at 2,434,597 records and closed the shop while the investigation continues.

That headline number needs care. Fujicco stressed that it counts data records as they stood at 15:30 on 23 December, not individual people. The same customer may appear more than once, gift recipients may be included, and the company has not yet established how many people are affected or whether every field in every record was taken.

```stats
wide: true
caption: "Figures from Fujicco's notice of 25 December 2026"
items:
  - value: "2,434,597"
    label: "Records judged to have leaked"
    note: "Records, not people; count at 23 December"
    tone: red
  - value: "150"
    label: "Cases where card data was queried"
    note: "No record found of removal"
    tone: yellow
  - value: "20 Dec"
    label: "Database operated through a malicious file"
    tone: blue
  - value: "22 Dec"
    label: "Online shop closed"
    tone: blue
```

## How the intruder reached the records

Fujicco said that on 20 December 2026 someone used a malicious file placed on the shop server to operate the database holding customer information. That database is shared between the online shop and the company's core business systems, so people who ordered by phone are in scope as well as web shoppers. Someone who only ever received Fujicco products as a gift could also be in the records.

Staff confirmed the malicious file on 21 December, cut the connection to the server function that receives data, and deleted the file the same day. On 22 December the company shut the online shop and blocked access from outside. Fujicco reported the case to Japan's Personal Information Protection Commission on 24 December, told the public on 25 December, and said it would consult police and file a formal report. How the file reached the server, and when, is still under investigation.

```timeline
title: "How the Fujicco incident unfolded"
items:
  - date: "20 Dec 2026"
    title: "Customer database operated"
    body: "An outsider used a malicious file on the shop server to operate the shared customer database."
  - date: "21 Dec 2026"
    title: "File found and removed"
    body: "Fujicco confirmed the file, cut the data-receiving connection and deleted the file."
  - date: "22 Dec 2026"
    title: "Online shop closed"
    body: "The shop was shut and outside access blocked."
  - date: "24 Dec 2026"
    title: "Privacy regulator notified"
    body: "Fujicco reported the case to Japan's Personal Information Protection Commission."
  - date: "25 Dec 2026"
    title: "Public disclosure"
    tone: red
    body: "The company announced 2,434,597 records judged to have leaked."
```

## What leaked, and what was only queried

Fujicco divided the data into two groups, and the distinction decides what readers should do next.

The first group is data the company judges to have left its systems: names, addresses, dates of birth, sex and age, telephone and fax numbers, email addresses, delivery notes and order dates. That is exactly the material that makes a later scam call, email or letter sound genuine, because it can quote a real order and a real delivery address.

The second group was called up without permission, but Fujicco found no record of it being taken away. It includes credit card numbers, login IDs, passwords, internal notes about customers, purchase counts and cumulative spending. Card information was confirmed as queried in 150 cases, with the number of people still being checked. Fujicco said card numbers were stored encrypted with all but the first four and last two digits masked, and that whether cardholder names and expiry dates were stored in readable form is still being confirmed. Whether the queried data was actually viewed is also still being checked, so "no record of removal" is not the same as "nobody saw it".

As of 24 December, Fujicco said no customer had reported harm or suspicious contact that seemed connected to the incident. The company said it would contact affected people by email or post once preparations are ready.

This is also not Fujicco's only recent incident, and the cases should not be merged. In a separate notice on 25 December, the company described unauthorised access to part of its corporate website, with a preliminary figure of about 91,611 people whose data may have been read, largely from past campaign entries. That is a different system and a different group of people from the online shop leak above.

## What Fujicco customers should do now

```steps
title: "Protect yourself after the Fujicco disclosure"
items:
  - title: "Check card statements"
    body: "Look for charges that are not recognised, especially small test charges, and contact the card issuer at once about anything unfamiliar."
  - title: "Change any reused password"
    body: "Login IDs and passwords were in the queried group. Change the password anywhere the same one was used, starting with email and banking."
  - title: "Distrust messages quoting a real order"
    body: "A caller or email that knows a delivery address or order date has not proved anything. Contact Fujicco through its official site, not through details in the message."
  - title: "Use the official contact line"
    body: "Fujicco listed its Wellness line, 0120-05-2425, open 10:00 to 17:00 Japan time every day, for questions about this incident."
```

The password step matters even though Fujicco found no record of passwords being taken out. The queried group was within the intruder's reach, the investigation is unfinished, and a password reused on an email account is worth far more to an attacker than a food order history.

## Why this one matters

A shared database turned a single malicious file on a shop server into exposure for web shoppers, phone customers and gift recipients alike. Fujicco has now reported a run of data incidents since October 2026, which raises a harder question than any single count: whether customer records gathered over years of orders are being kept in systems that a single web flaw can reach in full.

The open questions are the size of the affected group in people rather than records, whether the queried card and password data was viewed or copied, and how the malicious file arrived. Until Fujicco answers those, anyone who has ordered from the company, by web or phone, should assume their name, address, birth date and order details could be used to make a scam look real.
