---
title: "Carrefour Belgium breach may have copied Bonus Card customer data"
summary: "Carrefour Belgium confirmed late on 20 December 2026 that intruders reached a Bonus Card system and may have copied names, birth dates, contact details and card numbers."
date: 2026-12-21T12:55:00Z
section: breach-watch
tags: [data-breach, phishing, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Carrefour Belgium confirmed the Bonus Card incident late on 20 December 2026 and is emailing affected customers."
  - "Names, addresses, birth dates, phone numbers, email addresses, language preference and card numbers may have been copied."
  - "Bank and payment details, passwords and saved Bonus points were not affected, the retailer says."
  - "No fraudulent use has been seen so far, and the number of customers involved has not been disclosed."
  - "A voucher or points message quoting real details is no longer proof that Carrefour sent it."
affects:
  - { name: "Carrefour Belgium" }
sources:
  - url: https://www.retaildetail.eu/news/food/cyberattack-at-carrefour-bonus-card-customers-affected/
    title: "Cyberattack at Carrefour: Bonus Card customers affected"
    publisher: "RetailDetail EU"
  - url: https://brusselssignal.eu/2026/12/belgium-hit-by-another-wave-of-cyberattacks/
    title: "Belgium hit by another wave of cyberattacks"
    publisher: "The Brussels Signal"
related: [security]
---

Carrefour Belgium confirmed late on 20 December 2026 that unauthorised users reached a system behind its Bonus Card loyalty programme and may have copied customer records. The retailer said the access was blocked once found, with outside security specialists brought in, the authorities notified and affected shoppers being contacted individually by email.

How the intruders got in, how long they were inside and how many Bonus Card members are involved have not been disclosed. That last gap is the one to watch: without a count, nobody outside the company can tell whether this was a narrow slice of the loyalty database or most of it.

## What may have been copied

The fields Carrefour lists are the identity core of a loyalty record: first and last names, postal addresses, dates of birth, phone numbers, email addresses and preferred language. RetailDetail, reporting the company statement, adds Bonus Card numbers to that list.

```compare
wide: true
columns:
  - title: "May have been copied"
    tone: red
    icon: warning
    items:
      - "Names and postal addresses"
      - "Dates of birth and language preference"
      - "Phone numbers and email addresses"
      - "Bonus Card numbers"
  - title: "Not affected, Carrefour says"
    tone: green
    icon: shield-check
    items:
      - "Bank and payment details"
      - "Account passwords"
      - "Saved Bonus points"
```

Carrefour says there is no sign yet that the data has been used for fraud, and that accounts, cards and points can keep being used as normal. There is no password to reset and no payment card to cancel on the evidence published so far.

## Why a loyalty record is enough for a convincing scam

A Bonus Card number is not a payment card number, and it cannot empty a bank account. Paired with a name, a birth date and a preferred language, it does something else: it lets a scammer write in the right language, address the shopper by name, quote a real card number and time the message to the Christmas shop, when a voucher, a points expiry warning or a delivery problem is most likely to be believed.

That pattern has already been the main risk in the other loyalty breaches disclosed this month. The defence is the same each time, and it does not depend on spotting a fake logo.

```timeline
title: "From discovery to customer warning"
items:
  - date: "20 Dec 2026"
    title: "Incident found and access blocked"
    body: "Carrefour Belgium finds unauthorised access to a Bonus Card system, blocks it and brings in external security experts."
    tone: red
  - date: "20 Dec 2026"
    title: "Confirmation late in the day"
    body: "The retailer confirms personal data may have been copied, says payment data, passwords and points are unaffected, and starts emailing affected customers."
  - date: "21 Dec 2026"
    title: "Scope still undisclosed"
    body: "No customer count, entry point or time window has been published, and no fraudulent use has been reported."
```

## What to do now

```steps
title: "Steps for Bonus Card members"
items:
  - title: "Check points in the official app or site"
    body: "Open the Carrefour app yourself or type the retailer's address. Do not follow a voucher, points or account-check link sent by email, text or social message."
  - title: "Refuse password, PIN and bank requests"
    body: "Carrefour says passwords and payment data were not taken. Any message asking for a password, a PIN, bank details or a security code should be treated as fraud."
  - title: "Treat quoted details as no proof"
    body: "A caller or message that knows a name, birth date or Bonus Card number may be using copied data. End the contact and reach Carrefour through a number found independently."
  - title: "Protect the mailbox and phone number"
    body: "The exposed email address and phone number can be reused for delivery, banking and retail scams. Keep two-step verification on the mailbox."
```

Shoppers who receive no email should not treat the story as closed until Carrefour publishes a count and a time window. The update worth acting on is one that answers how many records were reached and whether copying is confirmed, not another general reassurance.
