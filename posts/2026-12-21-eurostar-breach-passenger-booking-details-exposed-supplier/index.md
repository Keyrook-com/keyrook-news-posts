---
title: "Eurostar breach exposed passenger booking details through a supplier"
summary: "Eurostar told passengers on 20 December 2026 that a supplier app incident on 17 December may have exposed names, birth dates, routes and booking references, but not payment data."
date: 2026-12-21T00:55:00Z
section: breach-watch
tags: [data-breach, phishing, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Eurostar disclosed the incident on 20 December 2026, three days after the 17 December supplier app activity."
  - "Names, contact details, birth dates, travel dates, routes, seats and booking references may have been exposed."
  - "Eurostar says payment details, passport information and passwords were not compromised."
  - "The operator has not named the supplier or said how many passengers are affected."
  - "A message quoting a real trip is no longer proof that the sender is Eurostar."
affects:
  - { name: "Eurostar" }
sources:
  - url: https://wtbx.com/2026/12/20/eurostar-reports-data-security-incident-involving-supplier-app/
    title: "Eurostar reports data security incident involving supplier app"
    publisher: "Reuters via 93.9 WTBX"
  - url: https://www.sighted.com/news/eurostar-says-supplier-app-cyber-incident-exposed-passenger-data-c947a0
    title: "Eurostar says supplier-app cyber incident exposed passenger data"
    publisher: "Sighted"
related: [security]
---

Eurostar told affected passengers on 20 December 2026 that unauthorised activity in an application run by one of its suppliers may have exposed their personal and trip details. The cross-Channel rail operator said the incident took place on 17 December, that it acted at once to contain it, and that an investigation with its cybersecurity team is under way.

The supplier has not been named. Neither has the number of passengers affected, how the intruder got in, or whether data was copied out. Those gaps matter in the week before Christmas, when a message about a cancelled or changed train is most likely to be believed and acted on quickly.

## What may have been exposed

Eurostar's customer notice, as reported from the company statement, lists a wide set of fields for some travellers: first and last names, email addresses, phone numbers and dates of birth, together with travel dates, routes, booking references and seat numbers. Requests for travel assistance may also have been involved for passengers who made them, without specific health information in those requests.

```compare
wide: true
columns:
  - title: "May have been exposed"
    tone: red
    icon: warning
    items:
      - "Names, email addresses and phone numbers"
      - "Dates of birth"
      - "Travel dates, routes and seat numbers"
      - "Booking references and assistance requests"
  - title: "Not compromised, Eurostar says"
    tone: green
    icon: shield-check
    items:
      - "Payment and banking details"
      - "Passport information"
      - "Account passwords"
```

That split limits one kind of harm and enables another. There is no card to cancel and no Eurostar password to reset on the evidence published so far. What an attacker gains instead is a ready-made script: a real name, a real route, a real travel date and a booking reference that can make a fake rebooking, refund or disruption message sound like an internal system notice.

```timeline
title: "From supplier incident to passenger warning"
items:
  - date: "17 Dec 2026"
    title: "Unauthorised activity detected"
    body: "Eurostar finds activity in a supplier application used by its operational teams and moves to contain it."
    tone: red
  - date: "20 Dec 2026"
    title: "Passengers informed"
    body: "Eurostar emails affected customers and confirms the incident publicly, without naming the supplier or a count."
  - date: "21 Dec 2026"
    title: "Investigation continues"
    body: "The entry point, the affected total and whether data left the supplier system remain undisclosed."
```

## Why the booking reference is the sensitive field

A booking reference is often treated as a harmless label. Paired with a surname and a travel date, it can be the key a support agent, a manage-booking page or a fellow traveller uses to pull up a trip. Even where it cannot change a booking by itself, it gives a scammer the detail that separates a generic phishing email from one that appears to come from inside the reservation.

The same applies to assistance requests. A passenger who asked for help at a station should not have that fact repeated back by a stranger in a text message, and any approach that does so should be treated as hostile until checked through a channel found independently.

Eurostar has advised customers to be wary of unexpected emails, texts and calls about their journeys, and of any request for payment, passwords or personal details. That advice should be read literally: a genuine disruption notice does not need a passenger to pay again through a link in a message, and a refund does not need bank details supplied in reply to a text.

## What to do now

```steps
title: "Steps for Eurostar passengers"
items:
  - title: "Check the trip in the official app or site"
    body: "Type the Eurostar address yourself or open its app. Do not follow a cancellation, rebooking or refund link sent by email, text or social message."
  - title: "Refuse payment and password requests"
    body: "Eurostar says payment data and passwords were not taken. Any message asking for either, or for bank details, should be treated as fraud."
  - title: "Guard the booking reference"
    body: "Do not post the reference, seat or travel date publicly, and do not read them out to an inbound caller who claims to be checking a booking."
  - title: "Protect the mailbox and phone number"
    body: "The exposed email address and phone number can be reused for other travel and delivery scams. Keep two-step verification on the mailbox."
```

Passengers who received no notice should not assume the story is closed. Eurostar says all affected customers have been informed, but until it publishes a count, a date range for the bookings involved and the supplier's name, the scope cannot be checked from outside. The next update worth acting on is one that answers those three points, not another general reassurance.
