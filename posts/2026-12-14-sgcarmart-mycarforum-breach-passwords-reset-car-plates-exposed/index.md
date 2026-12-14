---
title: "Sgcarmart and MyCarForum breach resets every password, car plates exposed"
summary: "Sgcarmart told members on 13 December 2026 that intruders reached shared Sgcarmart and MyCarForum records on 5 December, possibly taking home addresses and car plate numbers."
date: 2026-12-14T12:50:00Z
section: breach-watch
tags: [data-breach, passwords, phishing, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Sgcarmart emailed members on 13 December 2026 about unauthorised access detected on 5 December."
  - "Names, emails, mobile numbers, birth dates, home addresses and car plates may have been taken."
  - "Every password on the shared Sgcarmart and MyCarForum membership has been reset as a precaution."
  - "Sgcarmart says no misuse is confirmed yet; the number of members affected is still undisclosed."
affects:
  - name: "Sgcarmart"
  - name: "MyCarForum"
image:
  file: "singapore-traffic-adam-road.jpg"
  alt: "Cars waiting at a traffic light junction on Adam Road in Singapore"
  caption: "Cars at the Adam Road junction in Singapore. Image: Jacklee, CC BY-SA 3.0, via Wikimedia Commons"
sources:
  - url: https://skylancesecurity.com/briefings/global-2026-12-13-sgcarmart-member-breach
    title: "Sgcarmart and MyCarForum: Shared member database accessed without authorization"
    publisher: "Skylance Security"
  - url: https://carma.sg/guides/sgcarmart-mycarforum-data-breach
    title: "Sgcarmart and MyCarForum Data Breach: What to Do (Dec 2026)"
    publisher: "Carma"
related: [security]
---

Singapore car marketplace Sgcarmart has reset every member password after intruders reached part of its systems. In an email sent to members on **13 December 2026**, the company said its security monitoring detected unauthorised access on **5 December**, and that certain customer information was accessed and may have been obtained. The records at risk cover both Sgcarmart and discussion site MyCarForum, because the two services share one membership login.

## What may have been taken

The member notice lists six kinds of information as potentially affected:

- Names and email addresses
- Mobile phone numbers
- Dates of birth
- Residential addresses
- Vehicle registration numbers

That combination is more sensitive than a typical forum leak. A name tied to a home address, a mobile number and a car plate gives a scammer enough detail to sound like a dealer, an insurer, a workshop or a traffic authority. Sgcarmart has not said how many members are involved, how the intruder got in, or whether passwords or payment details were reached. It says the passwords were reset as a precaution, which is not the same as confirming they were taken.

```timeline
title: "From detection to member notice"
items:
  - date: "5 Dec 2026"
    title: "Unauthorised access detected"
    body: "Sgcarmart says its security monitoring picked up access to part of its systems."
  - date: "13 Dec 2026"
    title: "Members emailed, passwords reset"
    body: "Members of both sites are told to create a new password before signing in again."
  - date: "13 Dec 2026"
    title: "Regulator notified"
    body: "Sgcarmart says it reported the incident to Singapore's Personal Data Protection Commission."
```

## Why one reset covers two sites

Sgcarmart and MyCarForum use a joint membership, so the same username and password sign in to both. That is why a breach disclosed by one brand locks members out of the other as well, and why setting one new password restores access to both. It also means a password reused from the car sites on email, banking or shopping accounts deserves replacing there too, even though Sgcarmart has not confirmed passwords were taken.

The company says it contained the incident, brought in cybersecurity and forensic specialists, strengthened access controls and monitoring, and has found no evidence so far that the data has been misused. A dedicated support channel was set up for affected members.

## What members should do

```steps
title: "Safe steps for Sgcarmart and MyCarForum members"
items:
  - title: "Reset only on the site itself"
    body: "Type the Sgcarmart or MyCarForum address into the browser yourself, choose Login, then Forgot Password. The genuine notice contained no links."
  - title: "Treat breach-themed messages as suspect"
    body: "A message about this breach carrying a reset link, an attachment, or a request for a password or one-time code is not following the pattern Sgcarmart described."
  - title: "Expect convincing car-themed scams"
    body: "Callers quoting a real plate number or home address may still be impostors. Verify through official numbers, not the number that contacted you."
  - title: "Replace reused passwords elsewhere"
    body: "If the old car-site password was used on other accounts, change it there as well and turn on two-factor authentication where offered."
```

## What remains unknown

Sgcarmart has not published the affected member count, the entry route, or whether records were copied out in bulk. Until the forensic work ends, the confirmed position is narrow: shared member records were reached on 5 December, identity and vehicle details may have been taken, every password has been reset, and no misuse is confirmed yet.
