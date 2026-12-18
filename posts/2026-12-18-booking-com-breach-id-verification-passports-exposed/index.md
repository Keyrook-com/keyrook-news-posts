---
title: "Booking.com breach: passport and ID check data may have been accessed"
summary: "Booking.com began warning users on 16 December 2026 that an unnamed identity-check provider was breached, possibly exposing ID document data, verification images and check results."
date: 2026-12-18T01:05:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Notices began reaching affected users on 16 December 2026; Booking.com confirmed the incident on 17 December."
  - "The break-in was at an unnamed identity verification provider, not on Booking.com systems, the company says."
  - "Data at risk: personal details from ID documents, images sent for verification, and the result of each check."
  - "Booking.com has not said how many people are affected, when access happened, or which countries are involved."
  - "Treat any message asking for personal details or a bank transfer as suspect, even if it quotes real ID details."
affects:
  - { name: Booking.com, logo: bookingdotcom }
image:
  file: "booking-com-headquarters-amsterdam.jpg"
  alt: "Booking.com headquarters building on Oosterdokseiland in Amsterdam"
  caption: "Booking.com headquarters in Amsterdam, photographed in January 2023. Image: Ceescamel, Wikimedia Commons, CC BY-SA 4.0"
sources:
  - url: https://www.bleepingcomputer.com/news/security/bookingcom-warns-of-third-party-breach-exposing-id-verification-data/
    title: "Booking.com warns of third-party breach exposing ID verification data"
    publisher: "BleepingComputer"
  - url: https://breachnews.com/breaches/booking-com-identity-verification-provider-data-breach/
    title: "Booking.com Warns ID and Selfie Data May Have Been Accessed"
    publisher: "BreachNews"
related: [security]
---

Booking.com is warning some users that the personal details they handed over to prove who they are may have been seen by an outsider. The company says the incident happened at an independent identity verification provider it uses, and that its own systems were not affected.

Notices began reaching affected users on 16 December 2026, and Booking.com confirmed the incident publicly on 17 December, including to the Dutch news agency ANP. According to the notice, an unauthorised third party may have accessed identity verification information previously submitted through the provider. That wording matters: the company is describing possible access, and has not said whether files were copied or taken away.

## What may have been accessed

```compare
wide: true
columns:
  - title: "Named in the notice"
    tone: red
    icon: warning
    items:
      - "Personal data from identity documents, such as passports and ID cards"
      - "Images submitted during the verification process"
      - "The result of each identity check"
  - title: "Still not disclosed"
    tone: yellow
    icon: eye
    items:
      - "The name of the verification provider"
      - "How many people are affected, or which countries they are in"
      - "When the access happened, or whether data was copied"
      - "Whether travellers, accommodation partners, or both are affected"
```

This is not a warning to everyone who has ever booked a stay. It is aimed at people who previously went through an identity check, a step Booking.com asks of some users in some countries. If no notice arrives, that is reassuring but not proof of safety while the company still has not published a count or a date range.

Booking.com says the provider has investigated, contained the incident and added further safeguards, and that it is monitoring the response. It has not named that provider, which leaves affected users unable to check whether the same supplier holds their documents through another service as well.

## Why ID data is different

A leaked password can be changed. A passport or ID card image cannot, and the details printed on it stay valid for years. Combined with a verification photo, that material is exactly what identity fraud and convincing impersonation need: an attacker can quote real document details to make a fake bank, travel or support message sound genuine.

That is why the practical risk here is less about the Booking.com account itself and more about everything else. Booking.com's own advice points the same way: watch for unsolicited emails, calls and texts asking for personal information or bank transfers, use unique passwords, and review bank and card statements, rewards accounts and tax documents for activity that does not fit.

```callout
tone: yellow
title: "Check the notice without using its links"
icon: shield-check
body: |
  A breach notice is also perfect phishing bait. Do not sign in through a
  link in an email or text about this incident. Open the Booking.com app,
  or type the address into the browser yourself, and look for the warning
  there. A genuine notice will still make sense after that detour; a fake
  one depends on the click.
```

## What to do now

```steps
title: "Steps for anyone who verified their identity"
items:
  - title: "Look for the notice in the account inbox"
    body: "Check the email address tied to the Booking.com account, including spam folders, for a notice dated 16 December 2026 or later. Verify anything it asks through the app or the site typed by hand, never through links in the message."
  - title: "Assume ID details could be quoted back at you"
    body: "Knowing a passport number, date of birth or home address no longer proves a caller is genuine. Hang up on unexpected fraud or support calls and ring the organisation back on a number from its official site or the back of a payment card."
  - title: "Watch accounts, statements and tax records"
    body: "Booking.com recommends reviewing bank and credit card statements, rewards accounts and tax documents. Extend that to new-account alerts and any credit monitoring already in place, and dispute anything unfamiliar quickly."
  - title: "Ask what is held, and ask for deletion"
    body: "Users covered by European or UK data protection law can ask Booking.com for a copy of the verification data held about them and for deletion of data it no longer needs. The answer also creates a record of exactly which documents were in the provider's hands."
  - title: "Do not rush to replace documents without guidance"
    body: "Replacing a passport or ID card is disruptive and may not be advised. If a notice confirms document images were involved, ask the issuing authority whether replacement or a fraud marker is recommended in that country."
```

## What remains unanswered

Three gaps decide how serious this is, and none has been filled in yet: the provider's name, the number of people affected, and the dates of access. Without them, users cannot tell whether this was a brief look at a small set of records or a long stay inside a large archive of identity documents. Booking.com has also not said whether a data protection regulator has been notified.

Until those answers arrive, the safest reading is narrow but firm: people who received a notice should treat their ID details as potentially exposed and harden everything that relies on them, while everyone else should treat sudden identity-check messages claiming to be from Booking.com with extra suspicion.
