---
title: "Ryanair breach at APEXX exposes 500,000 passengers' booking references"
summary: "A breach at payment provider APEXX exposed booking details for about 500,000 Ryanair passengers, 75,000 Jet2 customers and about 100 Virgin Atlantic customers. Wizz Air separately lost account emails and password hashes."
date: 2026-12-12T00:55:00Z
updated: 2026-12-13T12:59:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: feature
accent: red
kicker: "Confirmed breach"
toc: true
points:
  - "Ryanair confirmed the APEXX breach on 11 December 2026; the database was accessed on or around 3 December."
  - "Names, contact details and flight booking references for about 500,000 passengers were exposed."
  - "No payment information was compromised, Ryanair and APEXX say, and Ryanair's own systems were not hit."
  - "Jet2 confirmed on 12 December that about 75,000 of its customers were in the same APEXX breach; 23 had payment details accessed."
  - "Virgin Atlantic confirmed on 12 December that about 100 customers were affected, with no payment information compromised."
  - "Wizz Air reported a separate incident: account email addresses and password hashes, found on 10 December."
affects:
  - { name: "Ryanair", logo: ryanair }
  - { name: "APEXX" }
  - { name: "Jet2" }
  - { name: "Virgin Atlantic", logo: virginatlantic }
  - { name: "Wizz Air" }
image:
  file: "ryanair-boeing-737-landing.jpg"
  alt: "A Ryanair Boeing 737 taxiing on a runway"
  caption: "Image: Hugo LUC / Wikimedia Commons (CC BY-SA 4.0)"
sources:
  - url: https://www.bleepingcomputer.com/news/security/ryanair-data-breach-at-payment-provider-impacts-500-000-passengers/
    title: "Ryanair data breach at payment provider impacts 500,000 passengers"
    publisher: "BleepingComputer"
  - url: https://live.euronext.com/en/financial-news/ryanair-passenger-data-exposed-third-party-payment-provider-breach
    title: "Ryanair passenger data exposed in third-party payment provider breach"
    publisher: "Reuters via Euronext"
  - url: https://securityaffairs.com/205313/data-breach/ryanair-confirms-500000-passengers-exposed-in-breach-at-payment-firm-apexx.html
    title: "Ryanair Confirms 500,000 Passengers Exposed in Breach at Payment Firm Apexx"
    publisher: "Security Affairs"
  - url: https://securityaffairs.com/205338/data-breach/ryanair-wasnt-alone-wizz-air-and-jet2-confirm-data-breaches.html
    title: "Ryanair Wasn't Alone: Wizz Air and Jet2 Confirm Data Breaches"
    publisher: "Security Affairs"
  - url: https://www.hellorayo.co.uk/kerrang/uk/news/jet2-wizz-air-ryanair-data-breach
    title: "Jet2, Wizz Air and Ryanair customers affected by data breach"
    publisher: "Kerrang! Radio"
  - url: https://www.marketreview.com/news/virgin-atlantic-data-breach/
    title: "Virgin Atlantic Data Breach Affects Around 100 Customers"
    publisher: "Market Review"
  - url: https://www.gulfnewsweek.com/virgin-atlantic-confirms-customer-data-loss-at-apexx/
    title: "Virgin Atlantic confirms customer data loss at APEXX"
    publisher: "Gulf News Week"
---

A breach at APEXX, the company that handles some Ryanair payments, has exposed personal details for about 500,000 passengers. Ryanair confirmed the incident on 11 December 2026 and said the intruder reached an APEXX database on or around 3 December. The airline's own systems were not affected, it said, and no payment information was taken.

What did get out is the combination scammers value most: a passenger's name, a way to contact them, and the booking reference for a real flight. Ryanair is writing to everyone affected, has reported the breach to Ireland's Data Protection Commission, and has stopped APEXX from processing its payments until the incident is fully resolved.

```stats
wide: true
caption: "Figures from Ryanair's 11 December 2026 confirmation"
items:
  - value: "500,000"
    label: "Passengers affected"
    note: "Names, contact details and booking references"
    tone: red
  - value: "3 Dec"
    label: "Database accessed"
    note: "On or around this date, per customer notices"
  - value: "11 Dec"
    label: "Breach confirmed"
    note: "Eight days after the access"
  - value: "None"
    label: "Payment data taken"
    note: "According to Ryanair"
    tone: green
```

## Why a booking reference matters

A booking reference looks harmless next to a card number. In practice it is a key. Paired with a surname, it is often enough to open a reservation on an airline website, see the route and dates, and in some cases change seats, add bags or alter contact details. Ryanair has moved to close that door: for affected bookings, online changes to passenger names, flight dates, times and routes are switched off, and those changes now have to go through its customer service team. Adding baggage or reserving seats online still works.

The second use is persuasion. A message that quotes your real flight and reference number reads like the airline itself, which is exactly the warning Ryanair put in its customer notices. The airline says it will never ask for a full card number or security code by email, text or phone.

```compare
wide: true
columns:
  - title: "Confirmed exposed"
    tone: red
    icon: warning
    items:
      - "Passenger names"
      - "Contact details"
      - "Flight booking reference numbers"
  - title: "Said to be safe"
    tone: green
    icon: shield-check
    items:
      - "Payment information"
      - "Ryanair's own IT systems"
      - "Online name, date and route changes on affected bookings, now restricted"
```

## The supplier question

APEXX is a London-based payment orchestration firm, the layer that routes a checkout across payment methods and currencies. Reuters noted that its other clients include Virgin Atlantic, Jet2, TUI and ASOS. Jet2 and Virgin Atlantic have since confirmed their customers were involved, as set out below. Neither Ryanair nor APEXX has said whether customers of any other client are involved, how the database was entered, or which travel dates the records cover. Being an APEXX client is not, on its own, confirmation that a company's customers were affected. APEXX says the incident was quickly contained, that independent specialists have confirmed the containment, and that its wider services are running normally.

That leaves a familiar gap. Passengers are told to watch for phishing, but not which bookings sit in the stolen set beyond the individual notices. Anyone who booked with Ryanair and has not seen a notice should still treat a message quoting booking details as unverified until they check it themselves.

```timeline
title: "How the incident unfolded"
items:
  - date: "3 Dec 2026"
    title: "APEXX database accessed"
    body: "An unauthorised third party reaches APEXX systems holding Ryanair passenger names, contact details and booking references."
  - date: "11 Dec 2026"
    title: "Ryanair confirms the breach"
    body: "The airline puts the figure at about 500,000 passengers, says no payment data was taken, and starts notifying affected customers."
  - date: "11 Dec 2026"
    title: "Payments paused, bookings locked down"
    body: "APEXX stops processing Ryanair payments and online changes to affected bookings are restricted while the investigation continues."
  - date: "12 Dec 2026"
    title: "Jet2 and Virgin Atlantic confirm impact"
    body: "Jet2 puts its affected customers at about 75,000, including 23 whose payment details were accessed. Virgin Atlantic puts its figure at about 100, with no payment information compromised."
```

## Update, 12 December: Jet2 in the same breach, Wizz Air separate

Jet2 confirmed on 12 December 2026 that the APEXX breach also involved limited personal data relating to about 75,000 of its customers. For 23 of those customers, payment details were accessed; Jet2 says it has contacted all 23 directly and notified the Information Commissioner's Office. That makes Jet2 the exception to the no-payment-data line that applies to Ryanair passengers, and those 23 customers should watch the affected card closely and follow the advice in Jet2's own notice.

Wizz Air disclosed a different incident in the same news cycle. The airline said it identified on 10 December 2026 that an unauthorised third party had accessed the email addresses linked to some wizzair.com accounts and the password hashes generated from those accounts' passwords — not the passwords themselves. Payment card details were not affected, Wizz Air says; it secured the system, is contacting affected customers directly, and is informing authorities including Hungary's National Authority for Data Protection and Freedom of Information. It has not said how many accounts are involved, and nothing published so far links the Wizz Air incident to APEXX. The combined 575,000 figure in some headlines is Ryanair's roughly 500,000 plus Jet2's roughly 75,000, not a Wizz Air count.

Wizz Air customers who received a notice should change their wizzair.com password through the official site or app, and change the same password anywhere else it was reused. A hash is not a password, but a weak or reused one can still be cracked offline, which is why the airline is asking for resets.

## Update, 12 December: Virgin Atlantic confirms about 100 customers

Virgin Atlantic confirmed on the afternoon of 12 December 2026 that the APEXX breach also affected about 100 of its customers. The airline said no payment information belonging to its customers was compromised, and that APEXX processes less than 1 percent of its transactions, which is why its figure is far smaller than Ryanair's or Jet2's. It said it was working with the provider to establish the full extent of the incident.

Virgin Atlantic has not published the exact categories of customer information involved, so its customers should not assume the Ryanair field list applies unchanged to them. The combined figure of about 575,000 in many headlines remains Ryanair's roughly 500,000 plus Jet2's roughly 75,000; Virgin Atlantic's roughly 100 does not change that rounded total, and Wizz Air's separate incident is not part of it.

Anyone who booked through Virgin Atlantic and receives an unexpected message about a refund, a schedule change or a payment problem should check the booking through the official site or app rather than through a link in the message, and should never supply card details in response to such a request.

## What passengers should do now

```steps
title: "Protect your booking after the APEXX breach"
items:
  - title: "Check messages through the app, not the link"
    body: "If an email or text mentions a refund, a schedule change or a fee, open the Ryanair app or type the airline address yourself. A correct booking reference in the message proves nothing now."
  - title: "Never hand over card details on request"
    body: "Ryanair says it will never ask for your full card number or security code by email, text or phone. Any message that does is a scam, however accurate the flight details look."
  - title: "Review the booking for changes"
    body: "Open your reservation through a channel you chose and check the contact email, phone number, seats and bags. Report anything you did not change to Ryanair customer service."
  - title: "Use the phone for real changes"
    body: "Name, date, time and route changes on affected bookings cannot be made online for now. Call Ryanair on a number from its own site, not from a message."
  - title: "Watch for follow-up scams"
    body: "Expect fake refund, compensation and rebooking offers in the coming weeks. The stolen contact details make those messages easy to personalise."
```

The breach is a reminder that the weakest copy of your data is often not at the company you bought from, but at a supplier you never chose. Until APEXX explains how its database was reached and whether still more airlines' passengers are in the same set, the booking reference in a stranger's message should be treated as decoration, not proof.
