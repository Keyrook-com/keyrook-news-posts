---
title: "37signals breach exposed 76,000 Basecamp and HEY accounts through a public key"
summary: "37signals said on 30 December 2026 that a mistakenly published internal key was used to read details of about 76,000 Basecamp, HEY and Fizzy accounts."
date: 2026-12-31T12:56:30Z
section: breach-watch
tags: [data-breach, api-keys, phishing]
layout: split
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Someone used an internal 37signals key on 30 December 2026 to read details of about 76,000 accounts."
  - "The key had been published in public code by mistake and stayed there for more than a year."
  - "Every affected account exposed the owner name and email, account name, plan and opening date."
  - "Some accounts also exposed invoice dates and amounts, billing address and card brand, last four digits and expiry."
  - "Passwords, full card numbers and product content were not taken, and no account changes were found."
  - "Logs cover only about a month, so earlier use of the key cannot be ruled out."
affects:
  - name: "Basecamp"
  - name: "HEY"
  - name: "Fizzy"
image:
  file: "37signals-basecamp-hey-account-breach.png"
  alt: "The white 37signals mark on a black background"
  caption: "Image: 37signals"
sources:
  - url: https://37signals.com/notice/2026-12-30
    title: "Some of our customers’ account details were exposed"
    publisher: "37signals"
  - url: https://9to5mac.com/2026/12/30/basecamp-and-hey-maker-discloses-data-breach-affecting-76000-accounts/
    title: "Basecamp and HEY maker discloses data breach affecting 76,000 accounts"
    publisher: "9to5Mac"
related: [security]
---

37signals, the company behind Basecamp, HEY and Fizzy, says an outsider read account details for roughly 76,000 customers on 30 December 2026. The way in was not a flaw in those products. It was an internal key the company itself had placed in public code by mistake, where it remained visible for more than a year before somebody used it.

The company shut that key off the same day, replaced it, and narrowed the places from which keys for its billing system can be used. It is emailing owners of the accounts involved and says data protection authorities are being notified. 9to5Mac reported the disclosure on 31 December, working from the same company notice.

```stats
wide: true
caption: "Figures from the 37signals notice of 30 December 2026"
items:
  - value: "76,000"
    label: "Accounts read, approximately"
    note: "Basecamp, HEY, Fizzy and older products combined"
    tone: red
  - value: "Over 1 year"
    label: "Key visible in public code"
    note: "Published by mistake, the company says"
    tone: yellow
  - value: "About 1 month"
    label: "Log history available"
    note: "Earlier use cannot be checked"
    tone: blue
```

## What was read, and what was not

For every account in the set, the reader obtained the owner name and email address, plus the account name, its plan and the date it opened. A subset carried extra billing detail: renewal dates, invoice dates and amounts, last-used dates, storage use, the billing address, and the brand, final four digits and expiry date of the payment card. Some records also held a second email address used for invoices, notes added to invoices, and a short internal note kept by the support team.

That card detail is not enough on its own to charge a card, and 37signals says passwords and complete card numbers were outside the reach of the key. So was everything customers store inside the products: Basecamp projects, HEY mail and Fizzy work were not read. The company also says it found no changes made to customer accounts, which matters because the access described was a read of account and billing records rather than a takeover of the accounts themselves.

```compare
wide: true
columns:
  - title: "Exposed for affected accounts"
    tone: red
    icon: eye
    items:
      - "Owner name and email address on every affected account"
      - "Account name, plan and date the account opened"
      - "For some: invoices, renewal date, billing address, storage use"
      - "For some: card brand, last four digits and expiry date"
  - title: "Not taken, 37signals says"
    tone: green
    icon: shield-check
    items:
      - "Passwords for Basecamp, HEY or Fizzy"
      - "Full payment card numbers"
      - "Projects, email or other content kept in the products"
      - "No changes to customer accounts were found"
```

## The open question is the year before 30 December

The uncomfortable part of this disclosure is the gap between exposure and evidence. A credential sat in public for more than twelve months, yet the logs the company can search reach back only about a month. Within that month, 37signals says, nobody outside the company used the key before 30 December. Before that window there is simply no record to check, and the company states plainly that earlier access cannot be ruled out.

That honesty sets the practical posture for customers. Treat the details listed above as known to a stranger, even if the only confirmed reading happened on 30 December. A name, an email address, a plan name and a real invoice amount are exactly the ingredients that make a fake billing message sound routine. The risk is not that someone logs in as you. The risk is that someone writes to you, or to your finance contact, sounding like 37signals and asking for a card update or a payment through a link.

```timeline
title: "How the exposure unfolded"
items:
  - date: "Over a year ago"
    title: "Internal key published by mistake"
    body: "37signals placed an internal key in public code, where anyone could copy it."
    tone: yellow
  - date: "30 Dec 2026"
    title: "Key used to read about 76,000 accounts"
    body: "Account and some billing details were read across Basecamp, HEY, Fizzy and older products."
    tone: red
  - date: "30 Dec 2026"
    title: "Key shut off and replaced"
    body: "The company disabled the key the same day and limited where billing keys can be used from."
    tone: green
  - date: "31 Dec 2026"
    title: "Owners being emailed"
    body: "Each affected owner is told what was accessed for that account, and regulators are being notified."
    tone: blue
```

## What Basecamp, HEY and Fizzy owners should do

No password change is required by anything in this notice, and changing one does not undo the exposure of billing detail. The useful steps are about recognising the follow-up fraud this kind of data enables.

```steps
title: "Four checks that match this breach"
items:
  - title: "Find the real notice in your inbox"
    body: "Affected owners get an email with a subject along the lines of Your Basecamp account details were exposed, listing what was read for that account. The same notice is posted on the 37signals site, so a message that disagrees with that page should be treated as fake."
  - title: "Closed HEY accounts need a direct check"
    body: "If a HEY account has already been closed, the notification may never arrive because the old address no longer receives mail. The notice gives a privacy contact address on the 37signals site for asking whether a closed account was in the set."
  - title: "Verify any billing request outside the message"
    body: "Open Basecamp, HEY or Fizzy by typing the address yourself and check billing there. Never update a card through a link in an email, however accurate the invoice amount in that email looks."
  - title: "Warn whoever pays the bill"
    body: "The second invoice email address and invoice notes were part of the exposure for some accounts. Whoever receives invoices should know that a convincing renewal or failed-payment message may follow."
```

37signals says it will never ask for a password or a card number by email. Any message doing either is fraudulent on its face, and the safest response is to delete it without clicking, then check the account directly if the message raised a genuine question.

## Why a published key is worse than a stolen password

A stolen customer password endangers one account. A published internal key endangers every record that key can reach, and it does so silently, because using a valid key looks like normal traffic until somebody notices the pattern. The fix applied here has two halves, and both matter: replacing the key ends the immediate access, while restricting where billing keys may be used from means a future copied key is far less useful to an outsider.

For teams that publish code, the lesson is concrete. Secrets belong in a secrets manager, never in a repository, and a key that has ever been public must be treated as compromised from the moment of publication, not from the moment of confirmed misuse. Short log retention then compounds the problem, because it turns a year of exposure into a question nobody can answer.

```faq
items:
  - summary: "Do passwords need changing after this breach?"
    body: "37signals says passwords were not taken and no account changes were found, so a password change is not the remedy here. The exposed material is identity and billing detail, and the defence is checking billing requests through the product itself rather than through email links."
  - summary: "Can the card detail be used to charge a card?"
    body: "The exposed fields were the card brand, last four digits and expiry date for some accounts. 37signals says that combination is not enough to charge the card, and full card numbers were not accessed."
  - summary: "Was content inside Basecamp or HEY read?"
    body: "No. The company says nothing customers keep in its products was taken. Projects, mail and other stored content were outside what the key could read."
  - summary: "Could the key have been used earlier than 30 December?"
    body: "That cannot be ruled out. The key was public for more than a year, while logs cover only about a month. No outside use appears in that month before 30 December, and there is no record to check before it."
```
