---
title: "Redsys breach may have exposed 500,000 cards and CVVs"
summary: "Redsys said late on 14 December 2026 that a 30 November attack on its online payment gateway may have exposed about 500,000 cards, including CVV codes."
date: 2026-12-16T00:52:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "About 500,000 cards may be affected: 397,000 Spanish and 103,000 issued abroad, Redsys said."
  - "Only card details typed in by hand at online checkouts were in scope, not saved cards or shop payments."
  - "Card numbers, expiry dates and CVV codes were exposed, according to reports of the company statement."
  - "Redsys says no linked fraud has been found so far, two weeks after the 30 November attack."
affects:
  - name: "Redsys"
image:
  file: "redsys-online-card-payment.jpg"
  alt: "A shopper holding a payment card while paying on a laptop"
  caption: "Image: Facephi"
sources:
  - url: https://www.bleepingcomputer.com/news/security/hackers-breach-redsys-payment-gateway-500-000-credit-cards-exposed/
    title: "Hackers breach Redsys payment gateway, 500,000 credit cards exposed"
    publisher: "BleepingComputer"
  - url: https://live.euronext.com/en/financial-news/spains-redsys-says-november-cyberattack-may-have-affected-500000-bank-cards
    title: "Spain's Redsys says November cyberattack may have affected 500,000 bank cards"
    publisher: "Reuters"
  - url: https://facephi.com/observatory/en/redsys-breach-card-fraud-risk/
    title: "Redsys breach: why the card fraud risk outlasts the incident"
    publisher: "Facephi"
related: [security]
---

Spain's main card payments network has confirmed that a late-November attack may have put half a million payment cards in attackers' hands. Redsys said late on **14 December 2026** that it detected a cyberattack on **30 November** against part of its e-commerce payment gateway, stopped it the same day, and now puts the possible reach at about **500,000 cards**.

That is the number that matters, and it comes with a detail that raises the stakes: the exposed set reportedly includes the three-digit CVV security code printed on the card, not just the long number and expiry date. A card number with its CVV is, in many online shops, everything a checkout asks for.

```stats
wide: true
caption: "Figures given by Redsys, reported 14 to 15 December 2026"
items:
  - value: "500,000"
    label: "Cards possibly affected"
    note: "About 0.34 percent of cards Redsys processes in Spain"
    tone: red
  - value: "397,000"
    label: "Spanish cards"
    note: "Plus 103,000 cards issued abroad"
    tone: yellow
  - value: "30 Nov"
    label: "Attack detected"
    note: "Redsys says it was neutralised the same day"
    tone: blue
  - value: "0"
    label: "Linked fraud found so far"
    note: "As of the 14 December statement"
    tone: green
```

## Which payments were in scope

Redsys draws a narrow line around the incident, and the line is worth understanding before anyone panics about a card. A company spokesperson told El Pais, in reporting relayed by BleepingComputer on 15 December, that only buyers who typed their card details in by hand at an online checkout were affected. Payments in physical shops, payments through Bizum, Spain's instant transfer system, and online purchases made with a card already saved by the shop were not affected, the company said.

Reuters, reporting the same statement on 15 December, put the split at about 397,000 domestic cards and 103,000 international ones. Early figures from banking sources ran as high as three million cards; Redsys corrected that down to roughly half a million, about 0.34 percent of the payment instruments it operates. Facephi's analysis of the Spanish reporting puts the capture window in the Black Friday shopping days at the end of November, which fits a gateway that handles typed-in checkout details at the busiest moment of the year.

Reports differ on one field: whether cardholder names were taken alongside the numbers. BleepingComputer notes the conflict and says Redsys had not answered its questions by publication. Treat the name question as open.

```compare
wide: true
columns:
  - title: "Redsys says was affected"
    tone: red
    icon: warning
    items:
      - "Card details typed in manually at online checkouts"
      - "Card numbers, expiry dates and CVV codes"
      - "About 500,000 cards, Spanish and foreign"
  - title: "Redsys says was not affected"
    tone: green
    icon: shield-check
    items:
      - "Payments in physical shops and at terminals"
      - "Bizum instant transfers"
      - "Online purchases using a previously saved card"
```

## Why the news took two weeks

The attack was detected on 30 November and the public statement came late on 14 December. Redsys says the delay was deliberate: announcing earlier could have handed criminals a pretext for fraud and phishing campaigns built around the incident. BleepingComputer reports that the company cited a GDPR provision that allows skipping direct notification to individuals when measures taken make a continued high risk unlikely, and that Spain's financial, data protection and cybersecurity authorities were informed.

That reasoning cuts both ways for cardholders. It may have denied scammers a headline to imitate, but it also means anyone whose card was captured has had two weeks in which the first sign of trouble would be a transaction they did not make. Redsys says no fraud linked to the attack has been detected so far, and that it is coordinating with banks and authorities. Banks, not Redsys, are the ones who can see a given customer's transactions and reissue a given card, which is why the practical steps sit with the cardholder and their bank.

```timeline
title: "From attack to announcement"
items:
  - date: "Late Nov 2026"
    title: "Black Friday checkout traffic"
    body: "Spanish reporting puts the capture of typed-in card details in the end-of-November shopping period."
  - date: "30 Nov 2026"
    title: "Attack detected and stopped"
    body: "Redsys says it found the intrusion in part of its e-commerce gateway and neutralised it the same day."
  - date: "14 Dec 2026"
    title: "Redsys goes public"
    tone: yellow
    body: "The company confirms about 500,000 cards may be affected and says no linked fraud has been found."
```

## What to do if you paid online in Spain in late November

```steps
title: "Check the card, then decide with your bank"
items:
  - title: "Look back through late-November statements"
    body: "Scan card transactions from the end of November onward for small test charges or shops you do not recognise, not only large amounts."
  - title: "Ask the bank whether your card is in scope"
    body: "Redsys has not named affected cards publicly. The issuing bank is the one that can check and, if needed, reissue the card with a new number and CVV."
  - title: "Turn on transaction alerts"
    body: "Instant notifications for every card payment make a first fraudulent charge visible within minutes instead of at statement time."
  - title: "Treat breach-themed messages as suspect"
    body: "A text or email claiming to be Redsys or your bank and asking you to confirm card details is the exact fraud the delayed announcement was meant to starve. Contact the bank through its app or the number on the card."
```

For future online purchases, a virtual or disposable card number from a banking app limits the blast radius of the next gateway incident: it can be frozen or replaced without touching the physical card. That does not undo this exposure, but it changes what a captured number is worth.

The unanswered questions are how the attackers got into the gateway, exactly which days of checkout traffic were captured, and whether names travelled with the numbers. Until Redsys or the banks say more, the safe assumption for anyone who typed a card into a Spanish online checkout in late November is simple: watch the statement, and let the bank decide whether the card needs replacing.
