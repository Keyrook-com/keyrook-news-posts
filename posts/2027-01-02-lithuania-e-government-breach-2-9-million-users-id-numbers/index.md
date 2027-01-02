---
title: "Lithuania e-government breach exposes 2.9 million users"
summary: "Lithuania confirmed on 1 January 2027 that attackers stole names, birth dates and personal codes for 2.9 million e-government gateway users."
date: 2027-01-02T00:57:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Lithuania said on 1 January 2027 that data for 2.9 million gateway users was stolen."
  - "The count mixes individuals and legal entities, so the number of people is not yet known."
  - "Names, dates of birth and personal identification codes were taken, the agency confirmed."
  - "Bank account numbers, phone numbers and emails may also have been reached for some users."
  - "Attackers entered through the Geological Survey network and used its trusted gateway link."
  - "The stolen fields alone cannot open bank accounts, but they make impersonation far easier."
affects:
  - name: "Lithuania Electronic Government Gateway (VIISP)"
image:
  file: "vilnius-old-town-lithuania.jpg"
  alt: "Old town rooftops and church towers in Vilnius, Lithuania"
  caption: "Image: Wikimedia Commons"
sources:
  - url: https://vssa.lrv.lt/lt/naujienos/naujausia-informacija-apie-kibernetini-incidenta-valstybes-informaciniu-istekliu-saveikos-platformoje-4yR/
    title: "Latest information on the cyber incident in the State Information Resources Interoperability Platform"
    publisher: "State Digital Solutions Agency (VSSA)"
  - url: https://breachnews.com/breaches/lithuania-e-government-data-breach/
    title: "Lithuania Confirms E-Government Breach Affecting 2.9M Users"
    publisher: "BreachNews"
related: [security]
---

Lithuania has confirmed that attackers stole data tied to 2.9 million users of its Electronic Government Gateway, the portal residents and businesses use to reach public services. The State Digital Solutions Agency, known as VSSA, published the expanded scope on 1 January 2027 after investigating with the National Cyber Security Centre. The intrusion itself was detected and blocked on 31 December 2026.

The headline figure needs care. The 2.9 million covers both individuals and legal entities, and VSSA has not published the split. Lithuania has roughly 2.8 million residents, so the count cannot simply be read as 2.9 million people. What is clear is that the haul is population-scale, and that it includes the identifiers fraudsters value most.

```stats
wide: true
caption: "What VSSA confirmed on 1 January 2027"
items:
  - value: "2.9 million"
    label: "Gateway users affected"
    note: "Individuals and legal entities combined"
    tone: red
  - value: "Up to 30 min"
    label: "Attack duration"
    note: "Commands ran at very high speed"
    tone: yellow
  - value: "31 Dec 2026"
    label: "Intrusion detected"
    note: "Access blocked the same day"
    tone: red
```

## How the attackers got in

According to the preliminary findings, the intruders first broke into the network of the Lithuanian Geological Survey. From there they used the communication channels that the Survey normally uses to connect to the State Information Resources Interoperability Platform, known as VIISP and publicly as the Electronic Government Gateway. The two agencies exchange data under existing agreements, so the attackers arrived through a trusted path rather than the public front door.

VSSA has not said which weakness allowed the first break-in at the Geological Survey. The gateway attack itself was fast: no more than 30 minutes, with commands generated and executed at very high speed. Specialists suspect automated artificial intelligence tools were used intensively, though that assessment is preliminary. The intruders hid behind virtual and anonymous servers abroad, and investigators have not identified who they are, where they are, or which country hosted the infrastructure.

Reporting citing local media and the Interior Ministry also described unusually large data requests from the gateway to the migration information system. Those requests may have exposed identification data for some foreign nationals, a detail VSSA has not fully spelled out in its own notice.

## What was taken

For individuals, VSSA confirmed names and surnames, dates of birth and personal codes, the national identification numbers used across Lithuanian public services. For legal entities, names and registration codes were taken. Where users had saved extra details in their accounts, attackers may also have reached bank account numbers, telephone numbers and email addresses.

```compare
wide: true
columns:
  - title: "Confirmed stolen"
    tone: red
    icon: warning
    items:
      - "Names and surnames"
      - "Dates of birth"
      - "Personal identification codes"
      - "Legal entity names and registration codes"
  - title: "May also have been reached"
    tone: yellow
    icon: info
    items:
      - "Bank account numbers saved in accounts"
      - "Phone numbers saved in accounts"
      - "Email addresses saved in accounts"
      - "Identification data via migration system requests"
```

A personal code plus a birth date is a durable identity anchor. Unlike a password, neither can be rotated. That combination helps an impersonator pass casual identity checks, open conversations with banks and agencies, and craft messages that quote correct details. It is exactly the material that turns a generic scam text into a convincing one.

## The official response

VSSA said it blocked the unauthorized access as soon as the incident was detected on 31 December, then added protective measures with its contractors: software updates, extra firewall rules and round-the-clock monitoring of the system and incoming requests. The National Cyber Security Centre, the State Security Department, the State Data Protection Inspectorate and the police have all been notified, and the investigation is continuing without interruption.

Prime Minister Mindaugas Sinkevicius said on 1 January that he would convene the National Security Commission on Saturday 2 January to assess the scale of attacks on state systems and agree measures to strengthen them. That meeting signals officials treat the incident as more than a single agency failure: the entry point was one agency, but the data belonged to the whole country.

## What residents should do

VSSA stressed that the stolen data alone is not enough to sign in to online banking or e-government accounts. No passwords were listed among the stolen fields. The practical risk is impersonation: callers, emails and texts that quote a real name, birth date or personal code to win trust, then ask for the codes that do unlock accounts.

```steps
title: "Protecting yourself after the gateway breach"
items:
  - title: "Distrust unexpected contact, even with correct details"
    body: "A caller or message quoting your name, birth date or personal code proves nothing now. Treat unsolicited contact from banks or agencies as suspect until verified."
  - title: "Never hand over passwords, PINs or login approvals"
    body: "Do not disclose sign-in details or identity confirmation codes, and do not approve logins or payments you did not start yourself."
  - title: "Contact institutions through official channels"
    body: "Hang up and reach the bank or agency through a number or address you find yourself, not one supplied in the suspicious message."
  - title: "Avoid suspicious links and attachments"
    body: "Do not tap links or download files of unclear origin, however official the message looks or however accurate its personal details are."
  - title: "Report suspected fraud quickly"
    body: "If money moves or an account is entered without permission, notify the police immediately and tell your bank through its official contact route."
```

The unanswered questions are the size of the individual share inside the 2.9 million, how the Geological Survey network was entered, and whether the data surfaces for sale or in scam campaigns. Until VSSA publishes more, Lithuanian residents should assume that anyone quoting their personal code may have bought it, not earned their trust.

```faq
items:
  - summary: "Does 2.9 million mean 2.9 million people?"
    body: "No. VSSA counts gateway users who are individuals and legal entities together, and has not published the split. The number of affected people is therefore still unknown."
  - summary: "Can attackers log in to bank or government accounts with this data?"
    body: "VSSA says the stolen fields alone are not enough for online banking or e-government sign-in. The danger is impersonation and social engineering using accurate personal details."
  - summary: "How did the attackers reach the gateway?"
    body: "They broke into the Lithuanian Geological Survey network, then used its normal data-exchange connection to the gateway. The initial weakness has not been disclosed."
  - summary: "Were bank details involved?"
    body: "Possibly for some users. Where people had saved bank account numbers, phone numbers or email addresses in their accounts, attackers may have reached those fields too."
```
