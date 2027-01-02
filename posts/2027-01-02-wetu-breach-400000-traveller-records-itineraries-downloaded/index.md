---
title: "Wetu breach downloads itineraries for up to 400,000 traveller records"
summary: "Wetu updated its breach disclosure on 1 January 2027: about 91,770 full itineraries were downloaded and an estimated 350,000 to 400,000 traveller records may be involved."
date: 2027-01-02T12:54:00Z
section: breach-watch
tags: [data-breach, privacy, api-keys]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Wetu updated its breach disclosure on 1 January 2027 with preliminary figures that may overlap."
  - "About 91,770 full itineraries and roughly 78,000 booking records were downloaded by an intruder."
  - "Wetu estimates 350,000 to 400,000 traveller records, a record count rather than a count of people."
  - "Attackers accessed 3,616 operator accounts, including 1,523 disabled or marked as deleted."
  - "Operators should set a new password, audit users and warn guests travelling soon before anyone else."
affects:
  - name: "Wetu"
image:
  file: "wetu-logo.png"
  alt: "Wetu logo in dark grey with a green arch over the letter e"
  caption: "Image: Wetu"
sources:
  - url: https://knowledge.wetu.com/wetu-security-incident-updates
    title: "Wetu security incident updates"
    publisher: "Wetu"
related: [security]
---

Travel itinerary software maker Wetu has put preliminary numbers on a December breach, and they are large. In an update published on 1 January 2027, Wetu said an intruder downloaded about 91,770 complete itineraries and obtained roughly 78,000 booking records. Its estimate of traveller records involved runs from 350,000 to 400,000. Wetu stressed that the figures describe different things, may overlap, and count records rather than individual people, so they must not be added together.

Wetu builds itinerary tools that tour operators and travel agents use to assemble trip plans for guests. That makes the stolen material unusually personal: a single itinerary can pair a traveller's name and phone number with the dates a family will be away, the flights they plan to take and the hotels where they will sleep.

```stats
wide: true
caption: "Wetu preliminary figures, updated 1 January 2027"
items:
  - value: "91,770"
    label: "Full itineraries downloaded"
    note: "Plus about 106,000 itinerary pages"
    tone: red
  - value: "78,000"
    label: "Booking records obtained"
    note: "Approximate and preliminary"
    tone: red
  - value: "350,000-400,000"
    label: "Traveller records estimated"
    note: "Records, not individual people"
    tone: yellow
  - value: "3,616"
    label: "Operator accounts accessed"
    note: "Including 1,523 disabled or deleted"
    tone: yellow
```

## How the intrusion unfolded

Wetu traced the earliest unauthorized access it has found to 1 December 2026, reaching an internal error log that had been exposed by mistake. Client API activity and bulk access to that log followed in mid-December, then access to user and identity administration information on 23 December. Large-scale activity over 26 and 27 December included operator administration access, testing of integration credentials, suspicious user accounts and attempted malicious file uploads. The bulk itinerary downloads came on 27 and 28 December, through large numbers of automated requests.

Wetu discovered the breach at 09:32 South African time on 28 December and began containing it the same day. Its initial findings suggest the exposed log information and misuse of a staff member's login session may have contributed, with no evidence of wrongdoing by that staff member, and client API keys were also misused. About 880,000 unauthorized API requests were made, of which about 170,000 returned traveller information, and 18 misused client API keys have been found so far.

A second weakness surfaced on the night of 29 to 30 December: the email address on a Wetu login could be changed without permission, a flaw Wetu confirmed was exploited and could allow account takeover, including admin accounts. Wetu deployed a fix, then signed everyone out and reset every password on 30 December. It cautioned that finding no attack activity after 17:22 on 28 December does not prove all unauthorized access stopped, and the investigation remains open with an independent forensic investigator appointed.

```timeline
title: "Wetu breach timeline"
items:
  - date: "1 Dec 2026"
    title: "Earliest access found"
    body: "An intruder reached an internal error log exposed by mistake."
  - date: "27 to 28 Dec 2026"
    title: "Bulk downloads"
    tone: red
    body: "Automated requests pulled down itinerary information at scale."
  - date: "28 Dec 2026"
    title: "Breach discovered"
    body: "Wetu found the intrusion at 09:32 and began containment and client notification."
  - date: "29 Dec 2026"
    title: "Regulators notified"
    body: "Dutch and South African data protection authorities were informed."
  - date: "30 Dec 2026"
    title: "All passwords reset"
    tone: green
    body: "Every user was signed out after a login email weakness was fixed."
  - date: "1 Jan 2027"
    title: "Exposure guide published"
    body: "Wetu released a guide for operators to assess their own potential exposure."
```

## What traveller data may be involved

What was exposed depends on what each operator typed into Wetu. Traveller information may include names, ages, email addresses and phone numbers, including children's information, plus travel dates, destinations, accommodation, flights, booking references, vouchers and tickets. Anything placed in notes or attached as a document may also be involved, along with client and user account information, integration credentials and API keys.

Wetu said it has not found that dedicated fields for passport details, dates of birth, medical information or payment cards were compromised. That reassurance has a clear edge: the same details can appear inside attached documents, free-text fields, bookings, emails or logs, so Wetu cannot rule them out. Operators who uploaded passport scans or medical notes to itineraries should assume those attachments need checking first.

The practical danger is convincing impersonation. Wetu warned that someone holding genuine booking details could pose as the operator, a hotel or an airline to request fraudulent payments, change bookings or put a traveller's privacy and safety at risk. That applies to past, current and future trips, even where an operator only added names.

## What operators and travellers should do

Every Wetu user needs a new password, even anyone who changed theirs during the incident week, because the 30 December reset invalidated all of them. Admin users should open the user list under Account Setup and check every name and email address, remove people who no longer need access, and treat a login email that looks changed as a stop sign: do not reset the password, contact Wetu first through details already trusted. Only use a password reset email that was just requested personally.

Operators should send key trip details directly to guests travelling now or leaving soon, putting children and higher-risk travellers first, because some itinerary links no longer open. A working itinerary link may open without a login, so anyone holding it can view the trip; avoid sharing links carrying sensitive details, and consider disabling old itineraries to stop their links opening. Wetu also advised against adding passport, medical or other sensitive details to itineraries until the investigation ends.

API keys are being replaced starting with those known to be misused, and Wetu said it will contact affected clients directly with secure instructions. Follow only those instructions, and check connected systems and bookings for anything unusual. Wetu will never ask for a password, API key or verification code, so any such request is a trap even when it quotes real booking details.

Travellers who booked through an operator using Wetu should phone that operator on a number they already trust before paying anything or accepting a booking change, however accurate the message looks. Keep suspicious messages as evidence, and contact the bank and police at once if money has moved.

```steps
title: "Wetu breach checklist"
items:
  - title: "Set a new password"
    body: "Complete the forced reset even if the password was changed during the incident week."
  - title: "Audit every user"
    body: "Admins check names and login emails, remove stale access and report anything unfamiliar to Wetu."
  - title: "Warn guests travelling soon"
    body: "Send key details directly, children and higher-risk travellers first, instead of relying on itinerary links."
  - title: "Verify payment requests by phone"
    body: "Check any payment, banking detail or booking change using contact details already trusted."
  - title: "Follow API key instructions"
    body: "Replace keys only through Wetu's direct secure instructions and review connected systems for anomalies."
```

Wetu notified the Dutch Data Protection Authority and the South African Information Regulator on 29 December 2026, but warned operators that those filings do not replace their own notification duties, since the operator is generally the controller for traveller data it entered. Wetu also said it cannot yet reliably tell every client which travellers and itineraries were involved, and not hearing from Wetu does not mean an account is clear. Until account-level answers arrive, operators should work through the exposure guide Wetu published on 1 January and act as though their itineraries may have been taken.

```faq
items:
  - summary: "How many people are affected by the Wetu breach?"
    body: "Wetu estimates 350,000 to 400,000 traveller records, which is a record count rather than a count of individual people. About 91,770 full itineraries were downloaded."
  - summary: "Were passport or payment card details taken?"
    body: "Wetu found no evidence that dedicated passport, birth date, medical or payment card fields were compromised, but such details inside documents or free-text notes cannot be ruled out."
  - summary: "What should a traveller do about a payment request?"
    body: "Phone the operator on a trusted number before paying or accepting any change, even if the message quotes genuine booking details. Keep the message and contact the bank if money moved."
  - summary: "Does silence from Wetu mean an operator is unaffected?"
    body: "No. Wetu said it cannot yet reliably identify every affected account and warned operators not to treat no contact as clearance."
```
