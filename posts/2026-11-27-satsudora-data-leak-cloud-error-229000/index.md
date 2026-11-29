---
title: "Satsudora leak exposed 229,026 customer records in a public cloud folder"
summary: "A contractor error left 229,026 Satsudora customer records in a public cloud folder from July 2025 to November 2026. Emails, birth dates and loyalty numbers were exposed; passwords and card details were not."
date: 2026-11-27T00:15:00Z
section: breach-watch
tags: [breach, japan, cloud]
points:
  - "A file with 229,026 customer records sat in a public cloud folder for 16 months."
  - "No passwords or card details were in the file, so no reset is needed — but watch for phishing."
  - "Satsudora is contacting affected customers and offering EZO points."
affects:
  - name: "Satsudora"
image:
  file: "timeline.jpg"
  alt: "Timeline of the Satsudora data leak, from July 2025 to November 2026"
  caption: "Timeline of the Satsudora data leak, from the file going public in July 2025 to the announcement on 25 November 2026."
sources:
  - url: https://satudora.co.jp/news/ps_information_1125
    title: "Apology and Notice Regarding Leakage of Personal Information"
    publisher: "Satsudora"
  - url: https://www.abijita.com/satudora-data-leak-229026-accounts-cloud-storage/
    title: "Satudora Data Leak Exposes 229,026 Accounts After Cloud Storage Error"
    publisher: "Abijita"
  - url: https://smartscope.blog/en/blog/satudora-229-026-official-line-account-records-exposed-2026/
    title: "Satudora: 229,026 Official LINE Account Records Exposed in Data Leak"
    publisher: "SmartScope"
---

A file holding the details of 229,026 Satsudora customers sat in a cloud folder that anyone on the internet could open, for about 16 months. Satsudora, a drugstore chain based in Hokkaido, Japan, said on 25 November 2026 that the file was put there by mistake during a system move, and that strangers downloaded it nine times before the error was spotted.

## What happened

The file belonged to the company's app developer, CyberAgent, which runs Satsudora's app. During a migration in July 2025, a worker placed the file in a part of the development cloud storage that was set to public, instead of the private area where it belonged. It stayed that way from about 02:10 on 16 July 2025 until about 15:40 on 18 November 2026.

Satsudora learned about the exposure on 18 November, when an outside researcher reported it through a vulnerability reporting channel. The storage area was closed the same day. Checks of the access records then showed nine downloads by third parties between 3 January and 31 October 2026. Records for 16 July to 11 December 2025 were not kept, so the company cannot say whether the file was taken during those first five months either.

![Timeline of the Satsudora data leak, from the file going public in July 2025 to the announcement on 25 November 2026](timeline.jpg "Timeline of the Satsudora data leak, from the file going public in July 2025 to the announcement on 25 November 2026")

The company stressed that this was not a break-in. Nobody attacked its systems, and the data did not come from the live app, the online store or the official LINE account. Those services keep running as normal.

## What this means for you

The file held registration details as of 15 July 2025 for some of the customers who added Satsudora's official LINE account as a friend between 1 June 2023 and 15 July 2025. Satsudora says 229,026 accounts are affected, and it is contacting those customers by email or by a LINE message. Because the chain's stores are in Hokkaido, most of the people affected are in Japan.

Inside the file were email addresses, gender, dates of birth, first names, EZOCA loyalty numbers, total spending in stores, and details about the phone and carrier used with the app, plus identifiers used inside the LINE account and for advertising. The spending figures were totals only, with no product names.

What was not in the file matters just as much: no family names, home addresses, phone numbers, EZOCA PINs, payment-card details or passwords. Satsudora says the EZOCA number alone cannot be used to spend points, and no misuse of the leaked details had been found when the announcement went out. The company has reported the matter to Japan's Personal Information Protection Commission and is offering EZO points to affected customers.

The open question is who downloaded the file nine times, and what they plan to do with it. An email address paired with a date of birth and a first name is enough to send a convincing fake message.

## What to do

1. Treat any message that claims to be from Satsudora with care. Real messages from the company carry no links and no attachments, and the company never asks for a password, an EZOCA PIN or card details by email or LINE. Do not open a link or an attachment in a message that does, and do not type personal details into it.
2. Read [Satsudora's own notice](https://satudora.co.jp/news/ps_information_1125) on its own site, and look for its message in the inbox and the spam folder, and through the official LINE account. If no notice arrives even though the LINE account was added between June 2023 and July 2025, call the company's inquiry desk on 0120-049-904.
3. There is nothing to reset: no password or card number was in the file. Keep the EZOCA PIN private, and do not share it with anyone who asks for it.
4. If the same email address is used for other accounts, expect more phishing aimed at it, and treat unexpected messages to that address with extra care.
