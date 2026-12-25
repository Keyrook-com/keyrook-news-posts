---
title: "ANA Travelers breach leaks passport numbers of 24,800 tour customers"
summary: "ANA X confirmed on 24 December 2026 that booking data for about 24,800 overseas tour customers leaked, including passport numbers and member passwords."
date: 2026-12-25T00:52:00Z
section: breach-watch
tags: [data-breach, passwords, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "ANA X and ANA Holdings announced the leak on 24 December 2026, covering tours booked from 24 August 2023 to 8 December 2026."
  - "About 24,800 customers lost names, birth dates, addresses, contact details, passport and ticket numbers and itineraries."
  - "For about 14,800 Mileage Club members, membership numbers and encrypted four-digit AMC passwords also leaked."
  - "Credit card details and web login passwords were not confirmed as exposed, and AMC passwords have been reset."
  - "Overseas tour booking services remained suspended on 24 December, while already booked trips were not affected."
affects:
  - name: "ANA X"
  - name: "ANA Travelers"
sources:
  - url: https://www.travelvoice.jp/english/20261224-161094
    title: "ANA data breach exposes details of 24,800 overseas tour customers"
    publisher: "Travel Voice"
related: [security]
---

ANA X, the ANA group company behind the ANA Travelers overseas tour service, said with ANA Holdings on 24 December 2026 that an intruder broke into the system used to plan and arrange those tours and that booking information for about 24,800 customers leaked.

The affected bookings span more than three years, from 24 August 2023 to 8 December 2026, and cover flight-and-hotel packages as well as tours with local guides or tour conductors. ANA said it has not confirmed any misuse of the information or other secondary harm so far.

```chart
type: hbar
title: "Customers affected, by group"
unit: customers
source: "ANA X announcement, 24 December 2026"
labels: [Mileage Club members, Non-members]
series:
  - name: Customers
    values: [14800, 10000]
```

## What leaked

For every affected customer, the exposed fields are name, date of birth, gender, address, phone number, email address, passport number, airline ticket number and itinerary. That combination is unusually complete: it identifies a person, locates them, and says where they travelled or planned to travel.

About 14,800 of the 24,800 are ANA Mileage Club members. For them, the leak also includes the ten-digit membership number and the AMC password, a four-digit code used when calling ANA reservation and Mileage Club service centres. The AMC passwords were stored encrypted, ANA X has already reset them to new random numbers, and members will receive the replacement individually, reported to arrive by postcard within about one to two weeks.

Two limits matter. Credit card information was not in the leaked data, and ANA has not confirmed any exposure of the web passwords used to sign in to member accounts. The AMC telephone code and the web password are different credentials, and only the telephone code needs the reset already carried out.

## How it was found

The warning came from the supplier. On 7 December, the contractor that develops and maintains the tour system reported a software vulnerability, and ANA X took the overseas tour website offline. An investigation the next day confirmed unauthorised access to the server and that customer information had gone outside, so every function of the related system was suspended from 01:30 on 8 December.

```timeline
title: "ANA Travelers breach timeline"
items:
  - date: "7 Dec 2026"
    title: "Contractor reports a flaw"
    body: "The system contractor finds a software vulnerability and ANA X takes the overseas tour site offline."
  - date: "8 Dec 2026"
    title: "Intrusion and leak confirmed"
    body: "Investigation confirms server access and customer data leaving the database; all related functions stop."
  - date: "11 Dec 2026"
    title: "Regulator notified"
    body: "ANA X files a first report with Japan's Personal Information Protection Commission."
  - date: "23 Dec 2026"
    title: "Tourism authorities told"
    body: "Reports go to the Japan Tourism Agency and the Japan Association of Travel Agents."
  - date: "24 Dec 2026"
    title: "Customers told publicly"
    body: "ANA X announces about 24,800 affected customers and says each will be contacted by 28 December."
```

As of 13:00 Japan time on 24 December, booking searches, new reservations and the My Page area for checking, paying for or cancelling tours all remained suspended, with no restart date announced. Trips already booked for future departures are not affected, ANA said. The company also said this incident is unrelated to the separate suspension of Mileage Club member services from 12 to 14 December, which followed detection of a different unauthorised access.

ANA X has not said when the intruder first entered, how long access lasted, or which software flaw was used. Those gaps decide whether the 24,800 figure is final.

## What to do now

```steps
title: "Steps for ANA Travelers customers"
items:
  - title: "Expect contact by 28 December, but verify it"
    body: "ANA X plans to email affected customers at their booking address in stages by 28 December. A genuine notice should not ask for card details or passwords; check anything unexpected through the official ANA site."
  - title: "Use only the new AMC password"
    body: "Mileage Club members had their four-digit telephone code reset. Use the replacement sent individually and treat any request to confirm the old code as a scam attempt."
  - title: "Guard the passport number"
    body: "A passport number with name, birth date and address can support impersonation. Be sceptical of travel, hotel or airline messages quoting real itinerary details, and verify through official channels."
  - title: "Watch for itinerary-themed phishing"
    body: "Real ticket numbers and travel dates make fake change, refund or baggage messages convincing. Open the airline or hotel site directly instead of following links in messages."
```

Passport numbers cannot be changed as easily as passwords, which is why this smaller breach carries weight beyond its headcount. The resets and suspensions address the account side; the lasting risk is convincing impersonation built on identity and itinerary details, and that risk stays with the 24,800 customers long after the tour system reopens.
