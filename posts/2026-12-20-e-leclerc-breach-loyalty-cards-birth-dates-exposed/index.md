---
title: "E.Leclerc breach exposed loyalty cards and birth dates"
summary: "E.Leclerc emailed loyalty card holders on 19 December 2026 after unauthorised access on 18 December to names, birth dates, addresses and card numbers. PINs were not affected."
date: 2026-12-20T12:58:00Z
section: breach-watch
tags: [data-breach, phishing, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "E.Leclerc spotted unauthorised access to its loyalty card database on 18 December 2026."
  - "Names, birth dates, postal addresses, phone numbers, emails and card numbers were in the database."
  - "The retailer says card PINs, account passwords and banking data were not affected."
  - "How many customers are affected, and whether data was copied out, remains undisclosed."
  - "Change a card PIN built from a birth date, and check the loyalty balance for spending that is not yours."
affects:
  - { name: "E.Leclerc" }
sources:
  - url: https://actu.orange.fr/france/e-leclerc-victime-d-une-cyberattaque-les-donnees-de-millions-de-clients-potentiellement-exposees-l-express-via-6medias-CNT000002ui5cK.html
    title: "E.Leclerc victime d'une cyberattaque: les donnees de millions de clients potentiellement exposees"
    publisher: "Orange Actu"
  - url: https://origotech.dev/articles/eleclerc-loyalty-card-data-breach/
    title: "E.Leclerc loyalty data exposed: what customers should do"
    publisher: "OrigoTech"
related: [security]
---

French supermarket chain E.Leclerc emailed loyalty card holders on 19 December 2026 to warn that an outsider had reached a database of their personal details. The company says it identified the unauthorised access on 18 December, blocked it immediately, and now considers the incident under control.

It is the second incident affecting E.Leclerc customers in under four months. An August leak ran through an outside logistics provider; this time the database at issue belongs to the loyalty programme itself, which makes the exposed fields more personal.

## What was in the database

According to the customer notice, the database held first and last names, dates of birth, postal addresses, telephone numbers, email addresses and loyalty card numbers. Three categories were not affected, E.Leclerc says: the secret code that protects a card's rewards, the password for an E.Leclerc account, and banking data.

The notice does not say how many customers are affected, how the intruder got in, how long the access lasted, or whether records were copied out. It also says nothing about purchase histories or reward balances, so neither can be ruled in or out yet. One figure needs care: about 18 million E.Leclerc loyalty cards had been issued by 2024, according to the movement's bank. That is the size of the programme, not a count of victims.

```compare
wide: true
columns:
  - title: "In the accessed database"
    tone: red
    icon: warning
    items:
      - "First and last name, date of birth"
      - "Postal address, phone number, email address"
      - "Loyalty card number"
  - title: "Not affected, E.Leclerc says"
    tone: green
    icon: shield-check
    items:
      - "The card's secret code"
      - "E.Leclerc account password"
      - "Banking data"
```

## The birth date is the sharp edge

A name and address enable convincing phishing: a fake message about expiring loyalty credit, a refund or a Christmas delivery reads very differently when it quotes a real card number. The date of birth adds a second, quieter risk. Many people build a four-digit card code from a birth date, their own or a relative's, and E.Leclerc itself advises against that choice. With the birth date exposed and the card number beside it, a code chosen that way is guessable in a handful of tries.

No theft of loyalty credit linked to this incident had been confirmed as of 19 December. That is a statement about what has been seen so far, not a guarantee about what the data will be used for.

```callout
tone: yellow
title: "A real card number does not make a message real"
icon: shield-check
body: |
  Treat unexpected texts or emails about loyalty credit, refunds or
  deliveries as suspect even when they quote genuine details. Open
  the Mon E.Leclerc app or type the retailer's address yourself, and
  never enter a secret code or bank detail after following a link.
```

## What E.Leclerc says it has done

The retailer says access was blocked as soon as the anomaly was detected, the incident is under control, and the regulatory formalities with the CNIL, France's data protection authority, are under way. Customers with questions are directed to its Allo E.Leclerc service, and French authorities point people who have clicked or handed over a code to the public 17Cyber service for guidance.

Still missing are the basics of scale and method: a victim count, an entry point, and confirmation of whether data left the building. Until those arrive, card holders should assume the listed fields are usable by someone else.

## What to do now

```steps
title: "Steps for E.Leclerc loyalty card holders"
items:
  - title: "Change a predictable secret code"
    body: "If the card code echoes a birth date, a postcode or part of a phone number, replace it with a code that appears nowhere in the exposed data."
  - title: "Check the loyalty balance"
    body: "Review recent Tickets E.Leclerc spending in the app and report anything unrecognised to Allo E.Leclerc on 09 69 32 42 52, Monday to Saturday, 9 a.m. to 7 p.m."
  - title: "Verify offers independently"
    body: "For vouchers, refunds or account warnings, open the app or the official site directly instead of following links in texts or emails."
  - title: "Forward suspect texts, then delete them"
    body: "In France a suspicious SMS can be forwarded free to 33700. Anyone who entered a code or bank detail should seek help at 17cyber.gouv.fr."
```

E.Leclerc owes card holders a number and an explanation of how a loyalty database was reached twice in one season, once through a contractor and once directly. In the meantime, the practical defence is short: a new secret code, a checked balance, and no trust in messages that happen to know a card number.
