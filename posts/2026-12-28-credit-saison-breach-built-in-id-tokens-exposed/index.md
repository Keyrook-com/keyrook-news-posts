---
title: "Credit Saison breach: a built-in ID left active exposed customer tokens"
summary: "Credit Saison said on 27 December 2026 that log data was taken through a built-in ID, possibly exposing 5,919 tokens and 1,562 customer numbers."
date: 2026-12-28T12:58:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "An intruder used a built-in ID that had not been fully disabled, with first access estimated on 28 November 2026."
  - "Log data was collected from 17 to 21 December, and Credit Saison stopped the monitoring system on 24 December."
  - "Possibly exposed items include 5,919 tokens and the customer identification numbers of 1,562 people."
  - "No leak of card numbers, expiry dates, PINs or security codes has been confirmed so far."
  - "Login tokens for Net Answer, SAISON ID and the official LINE account have been invalidated."
affects:
  - name: "Credit Saison"
image:
  file: "saison-card-credit-saison.webp"
  alt: "A blue, green and white Saison International Visa credit card with a gold chip"
  caption: "Image: Credit Saison"
sources:
  - url: https://www.saisoncard.co.jp/customer-support/information/20261227/
    title: "Notice and apology regarding possible leak of personal information due to unauthorised access"
    publisher: "Credit Saison"
  - url: https://www.itmedia.co.jp/news/article/2612/28/2000004453/
    title: "Credit Saison: customer information may have leaked through unauthorised access"
    publisher: "ITmedia NEWS"
related: [security]
---

Credit Saison, the Japanese issuer behind Saison Card and some UC cards, said on 27 December 2026 that an intruder entered an internal system used to monitor its other systems and obtained log data. The way in was not a customer's password. The company believes a built-in ID belonging to the monitoring system had not been completely disabled, and that a third party used it for initial access on 28 November.

The intruder then added a plugin on 1 December and tried to obtain cloud environment credentials. Credit Saison says the attempts it has confirmed so far failed. Suspicious operations that collected log data ran from 17 to 21 December. The company confirmed the unauthorised access on 24 December, stopped the monitoring system the same day and blocked access from outside.

```chart
type: hbar
title: "Items Credit Saison says may have leaked"
unit: items
source: "Credit Saison notice, 27 December 2026"
labels: [Tokens and similar items, Customer identification numbers, Encrypted email addresses, Encrypted postal addresses]
series:
  - name: Count
    values: [5919, 1562, 172, 147]
```

## What may have leaked, and what has not been confirmed

As of 27 December, Credit Saison lists one person's email address and Net Answer ID, encrypted email addresses for 172 people, encrypted postal addresses for 147, and encrypted names and birth dates for four people each. Customer identification numbers for 1,562 people and 5,919 tokens and similar items for services and systems may also have been exposed. Two employees' email addresses are on the list as well. The counts overlap, include duplicates, and are not a total head count of affected customers.

The company says no leak of credit card numbers, expiry dates, PINs or security codes has been confirmed in the investigation so far. That distinction matters: the physical card does not need replacing on the evidence published, but the account sessions behind it are a different story.

Tokens are the electronic passes a service gives a device after login, so the customer does not type a password on every page. A stolen token can, in principle, be presented as if the login had already happened. Credit Saison has invalidated the authentication tokens for Net Answer, SAISON ID and its official LINE account, so some customers will be asked to sign in again. Other internal user numbers and tokens were left in place because, the company says, they are not used for authentication or cannot be turned directly into unauthorised access. It says no improper access to its services linked to the incident has been confirmed, and monitoring continues.

## What Saison and UC cardholders should do

The notice covers Saison cards issued by Credit Saison itself and UC cards, including some cards it services under contract. Customers confirmed as affected were to be contacted individually by email or other means from 28 December, with more notices possible as the investigation continues. A dedicated phone line, 0120-040-300, runs from 28 December 2026 to 31 January 2027, 10:00 a.m. to 5:00 p.m., closed from 1 to 3 January.

```steps
title: "If you hold a Saison or UC card"
items:
  - title: "Sign in again only through official channels"
    body: "Open the official app or type the website address yourself. A forced re-login after token invalidation is expected; a link in a message is not proof."
  - title: "Expect convincing fake notices"
    body: "Individual breach emails start on 28 December, which gives criminals a template. Never give login details, PINs or authentication codes to a caller or message."
  - title: "Check statements as usual"
    body: "No card number leak has been confirmed, but statement checks remain the fastest way to spot misuse of any kind."
  - title: "Use the published phone line if unsure"
    body: "Call 0120-040-300 yourself during its published hours rather than any number supplied in an unexpected message."
```

The failure here is a familiar one with a sharp edge: a monitoring system, built to watch everything else, held logs from many systems and kept an account that should have been switched off. Disabling default and built-in accounts is basic hygiene precisely because they sit outside normal joiner and leaver processes. Credit Saison still has to publish how the ID could be used from outside, and whether the encrypted items can be read. Those two answers decide whether this stays a contained token incident or becomes a wider customer-data breach.
