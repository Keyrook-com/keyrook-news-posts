---
title: "Hong Kong construction council app breach may expose data of 500,000 workers"
summary: "Hong Kong's Construction Industry Council said on 28 November that unauthorised access to its CIC APP server may involve personal data of about 500,000 registered construction workers. No financial data was involved."
date: 2026-11-29T06:05:00Z
section: breach-watch
tags: [hong-kong, construction, breach, cic, data-breach]
layout: standard
accent: red
kicker: "Breach"
toc: true
pointsTitle: "In short"
points:
  - "The Construction Industry Council spotted odd activity on the server behind its CIC APP on 27 November and confirmed that personal data had been reached without permission."
  - "Early findings point to about 500,000 registered workers — roughly 85 per cent of the city's registered construction workforce."
  - "Names, dates of birth, gender, phone numbers and identity document numbers may be involved. No financial data is involved."
  - "The app is suspended while independent forensic specialists investigate. Other council systems and the site attendance system keep running."
  - "Workers should treat unexpected calls, messages and links with suspicion and never hand over a password or one-time passcode."
image:
  file: "construction-worker.jpg"
  alt: "A construction worker in a helmet and visor at a Hong Kong building site"
  caption: "Image: Hong Kong Free Press"
affects:
  - name: "CIC APP"
sources:
  - url: "https://www.cic.hk/content/dam/cic-data/cic/press-release/media/2026/20261128CICAPPPressStatementeFinal.pdf"
    title: "Construction Industry Council Announces Information Security Incident"
    publisher: "Construction Industry Council"
  - url: "https://www.dimsumdaily.hk/data-breach-at-construction-industry-council-app-exposes-personal-details-of-around-500000-registered-workers/"
    title: "Data breach at Construction Industry Council app exposes personal details of around 500,000 registered workers"
    publisher: "Dim Sum Daily"
related: [security]
---

Hong Kong's construction regulator has told about half a million registered workers that their personal details may have been reached by an intruder. The Construction Industry Council, the statutory body that registers the city's builders, said on 28 November that it found unauthorised access to personal data on the server behind its mobile app, the CIC APP.

The council stressed that the figure is preliminary. Its statement says the incident "may involve" the data of around 500,000 registered workers — it does not say that every one of those records was copied or read. The South China Morning Post put the share at about 85 per cent of the city's registered construction workers, with roughly 587,000 on the register as of October.

```stats
wide: true
caption: "Figures from the Construction Industry Council, 28 November 2026"
items:
  - value: "500,000"
    label: "Workers possibly affected"
    note: "Preliminary figure from the council"
    tone: red
  - value: "587,000"
    label: "Registered workers"
    note: "Total on the register as of October"
    tone: blue
  - value: "85%"
    label: "Share of the workforce"
    note: "About 500,000 of 587,000 workers"
    tone: yellow
  - value: "0"
    label: "Financial records involved"
    note: "No financial data in the incident"
    tone: green
```

## What happened

The council picked up suspicious activity on the CIC APP server on Friday, 27 November, and confirmed that someone had reached personal data without authorisation. It moved the same day to limit the damage: the app was taken offline, and an independent forensic firm was brought in to trace what happened.

The council has reported the matter to the police, to the Office of the Privacy Commissioner for Personal Data and to the Digital Policy Office. It says it is still working out the full extent of the incident and will contact people directly once it knows who is affected.

```timeline
title: "How the incident unfolded"
items:
  - date: "27 Nov 2026"
    title: "Suspicious activity spotted"
    body: "The council detects odd activity on the CIC APP server and confirms unauthorised access to personal data."
  - date: "27 Nov 2026"
    title: "App suspended"
    body: "The CIC APP is taken offline and independent forensic specialists are brought in."
  - date: "28 Nov 2026"
    title: "Incident made public"
    body: "The council publishes its statement and reports the matter to the police, the privacy commissioner and the Digital Policy Office."
```

## What data may be involved

The records that may be involved hold the details workers give when they register: names, dates of birth, gender, telephone numbers and identity document numbers. That last item matters most. A phone number can be changed; an identity document number cannot, and paired with a name and date of birth it gives a scammer most of what is needed to sound convincing.

```compare
wide: true
columns:
  - title: "May be involved"
    tone: red
    icon: warning
    items:
      - "Names"
      - "Dates of birth"
      - "Gender"
      - "Telephone numbers"
      - "Identity document numbers"
  - title: "Not involved"
    tone: green
    icon: shield-check
    items:
      - "Financial data — the council says none is involved"
      - "Other council systems, which the council says are unaffected"
      - "The site attendance system, which keeps running normally"
```

## A rough week for Hong Kong

The CIC case is the fourth large Hong Kong data incident to surface in a week. The URBTIX ticketing system disclosed a breach affecting about 1.3 million users on 25 November, the SmartPLAY sports booking platform reported about 90,000 accounts exposed, and Octopus said on 27 November that a cyberattack had reached data on about 7,500 customers and 22,000 merchants. The four cases hit different systems — tickets, leisure bookings, payments and now worker registration — which points to a broad run of attacks on the city's services rather than a single shared weakness.

```chart
type: hbar
title: "Hong Kong data incidents disclosed this week"
unit: people
source: "Council and company statements, 25–28 November 2026"
labels: [URBTIX, CIC APP, SmartPLAY, Octopus]
series:
  - name: People affected
    values: [1300000, 500000, 90000, 7500]
```

Read the earlier reports: [URBTIX breach: 1.3 million ticket buyers](/news/hong-kong-urbtix-breach-1-3-million-users/), [SmartPLAY breach: 90,000 accounts](/news/hong-kong-smartplay-breach-90000-accounts-data-exposed/) and [Octopus cyberattack](/news/octopus-cyberattack-7500-customers-22000-merchants-data-exposed/).

## What workers should do

The council's advice is straightforward: be wary of any call, text, email or link that arrives out of the blue and asks for personal details, and never share a password or a one-time passcode with anyone. A message that quotes a real name, date of birth or identity document number can still be fake — those are exactly the details this incident may have put in circulation.

```steps
title: "If you use the CIC APP"
items:
  - title: "Expect contact from the council"
    body: "The council says it will notify affected users directly once it has settled the scope. Wait for that message rather than trusting one that arrives first."
  - title: "Do not hand over details on demand"
    body: "No genuine caller needs a password or a one-time passcode. If someone asks for either, end the call."
  - title: "Check links before opening them"
    body: "Go to the council's own site or app yourself instead of following a link in a message."
  - title: "Call the enquiry line with questions"
    body: "The council has opened an enquiry line on 2100 9000 for anyone unsure about a message they received."
```

## What is still unknown

Three questions have no answer yet. The council has not said how the intruder reached the app server, has not said whether any data was copied out of it, and no group has claimed responsibility. Those gaps are normal one day after discovery — the forensic work is still running — and the council says it will update affected users as soon as it can.

For now, the practical picture is clear: the app is offline, the rest of the council's systems are running, and the risk to workers is the misuse of their details in scams rather than any direct loss of money. The council's full statement is in its [press release of 28 November](https://www.cic.hk/content/dam/cic-data/cic/press-release/media/2026/20261128CICAPPPressStatementeFinal.pdf).
