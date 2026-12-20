---
title: "Renfe breach stole hashed passwords and loyalty card numbers"
summary: "Renfe told registered users on 18 December 2026 that an intruder took emails, phone numbers, Mas Renfe card numbers and hashed passwords between 11 and 13 December."
date: 2026-12-20T00:55:00Z
section: breach-watch
tags: [data-breach, passwords, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Renfe notified registered website users on 18 December 2026, its second breach in under three months."
  - "Access began on 11 December, data left on 13 December and Renfe detected the intrusion on 14 December."
  - "Emails, phone numbers, Mas Renfe loyalty card numbers and hashed passwords were taken."
  - "Renfe says bank card details and identity documents show no sign of being affected."
  - "Change the Renfe password now, and anywhere else the same password was reused."
affects:
  - { name: "Renfe" }
sources:
  - url: https://www.europes.run/article/334030/renfe-says-a-hacker-stole-passwords-and-phone-numbers-in-a-second-breach
    title: "Renfe says a hacker stole passwords and phone numbers in a second breach"
    publisher: "The Next Web"
  - url: https://equatorpost.com/article/spain-renfe-cyberattack-exposes-passenger-emails-and-passwords
    title: "Spain Renfe cyberattack exposes passenger emails and passwords"
    publisher: "AFP"
related: [security]
---

Spain's state rail operator Renfe has told people registered on its website to change their passwords after an intruder took their contact details, loyalty card numbers and hashed passwords. The notice went out on 18 December 2026, four days after Renfe detected the intrusion.

It is the operator's second customer data breach in under three months, following a September incident. Renfe has not said how many registered users are affected this time, how the intruder got in, or who was responsible.

## What was taken

Renfe Viajeros, the passenger division, says unauthorised access to some corporate systems began on 11 December 2026. Information on registered website users was taken out on 13 December, and the intrusion was detected on 14 December.

The data covers three things that combine badly: email addresses and telephone numbers, the numbers of Mas Renfe loyalty cards, and account passwords. Renfe says the passwords were protected with cryptographic hashing, so they cannot be read directly from the stolen copy.

Two categories show no sign of being affected, according to Renfe: bank card data and identity documents. The company also says it has found no evidence so far that the stolen data has been misused, and that its investigation into the full scope is continuing.

```timeline
title: "From intrusion to customer notice"
items:
  - date: "11 Dec 2026"
    title: "Unauthorised access begins"
    body: "An intruder reaches some Renfe Viajeros corporate systems."
  - date: "13 Dec 2026"
    title: "Registered user data taken out"
    body: "Emails, phone numbers, loyalty card numbers and hashed passwords leave Renfe systems."
    tone: red
  - date: "14 Dec 2026"
    title: "Renfe detects the intrusion"
    body: "Incident response starts and affected systems are contained."
  - date: "18 Dec 2026"
    title: "Customers notified"
    body: "Renfe emails registered users and asks them to change their passwords."
```

## Why hashed passwords still matter

Hashing turns a password into a fingerprint that cannot simply be reversed. That protects a long, unique password well. It protects a short or common one far less: attackers can guess candidate passwords offline, hash each guess the same way, and keep the ones that match, with no rate limit from Renfe to slow them down. Renfe itself warns that particularly weak passwords can be found this way, and it has not named the hashing method used.

The contact details raise the second risk. An email address, a phone number and a real loyalty card number are enough to build a convincing refund, delay or points-expiry scam that quotes details only Renfe should know. Loyalty accounts can also hold points with cash value, which makes the card numbers worth testing.

```callout
tone: yellow
title: "A real card number does not make a message real"
icon: shield-check
body: |
  Treat unexpected emails, texts or calls about refunds, delays or
  Mas Renfe points as suspect, even when they quote a genuine card
  number. Open the Renfe site or app yourself instead of following
  a link, and never hand over a password, code or bank detail.
```

## What Renfe says it has done

Renfe says it contained the affected systems, brought in outside specialists for a forensic investigation, rotated passwords, applied security patches and restricted some connections. It has filed a complaint with the Guardia Civil and notified Spain's data protection agency, the AEPD, along with the National Cryptologic Centre.

The December notice does not link this incident to the September breach. That earlier attack, which Renfe disclosed in the autumn, may have exposed identity numbers, passwords and travel histories through systems linked to ticket sales.

## What to do now

```steps
title: "Steps for Renfe registered users"
items:
  - title: "Change the Renfe password"
    body: "Sign in through the Renfe site or app directly, not a link in a message, and set a long password used nowhere else."
  - title: "Change reused passwords elsewhere"
    body: "Any other account sharing the old Renfe password should get its own new one, starting with email and banking."
  - title: "Turn on two-step verification where offered"
    body: "A second check on email and other key accounts limits the damage if a cracked password is tried there."
  - title: "Watch the loyalty account"
    body: "Check Mas Renfe points and bookings for activity that is not yours, and report anything unfamiliar to Renfe."
  - title: "Verify travel messages independently"
    body: "For refunds or rebooking, use contact details from a ticket or the official site, never details supplied in the message itself."
```

Renfe still owes registered users two answers: how many accounts were in the stolen set, and how the intruder reached corporate systems holding customer credentials for a second time in one autumn. Until then, the safe assumption for anyone with a Renfe account is that the old password and contact details are in someone else's hands.
