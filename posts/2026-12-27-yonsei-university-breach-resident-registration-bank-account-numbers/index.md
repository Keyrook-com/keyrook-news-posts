---
title: "Yonsei University breach exposes resident registration and bank numbers"
summary: "Yonsei University said on 27 December 2026 that an outsider who reached its website and portal on 24 December took resident registration and bank account numbers."
date: 2026-12-27T12:55:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Yonsei University confirmed the leak on 27 December 2026; the unauthorised access ran for about two hours on 24 December."
  - "Resident registration numbers and bank account numbers are among the confirmed categories, alongside contact and academic records."
  - "The university has not disclosed how many people are affected, and the exposed items differ from person to person."
  - "Affected members were notified by text and email, and can check their own exposed items from 9am on 28 December."
  - "This is the second Yonsei portal breach in about two months, after roughly 10,000 people were affected in October."
affects:
  - name: "Yonsei University"
image:
  file: "yonsei-university-main-library.webp"
  alt: "The eagle statue and main library building on Yonsei University's Sinchon campus under a clear sky"
  caption: "Image: Thinkinglex, CC BY 4.0, via Wikimedia Commons"
sources:
  - url: https://prod.chosunbiz.com/en/en-society/2026/12/27/2HGTNXDPWVAB3OKAGTBN5UCISQ/
    title: "Yonsei University suffers second personal data breach in 2 months"
    publisher: "ChosunBiz"
  - url: https://en.sedaily.com/society/2026/12/27/yonsei-university-breached-again-bank-account-numbers-leaked
    title: "Yonsei University Breached Again, Bank Account Numbers Leaked"
    publisher: "Seoul Economic Daily"
related: [security]
---

Yonsei University said on 27 December 2026 that an outsider reached its main website and the Yonsei Portal through an unauthorised route on 24 December, and that personal data belonging to some members of the university leaked as a result. The access window was short, from 10:51am to 1:06pm Korea time, but the categories involved are among the most sensitive a university holds.

The confirmed list includes resident registration numbers and bank account numbers. It also covers student and staff numbers, names in Korean and English, dates of birth, phone numbers, email and postal addresses, basic academic and employment records, and military service information. Yonsei said the exact items differ by individual, and it has not said how many people are affected.

```stats
wide: true
caption: "The Yonsei disclosure of 27 December 2026"
items:
  - value: "24 Dec"
    label: "Unauthorised access"
    note: "10:51am to 1:06pm Korea time"
    tone: red
  - value: "27 Dec"
    label: "Leak confirmed publicly"
    note: "Affected members notified that morning"
    tone: yellow
  - value: "28 Dec, 9am"
    label: "Personal check opens"
    note: "Exposed items listed per person"
    tone: blue
  - value: "2nd"
    label: "Portal breach in two months"
    note: "About 10,000 people in October"
    tone: red
```

## Why the resident registration number changes the stakes

A resident registration number is a lifetime identifier in South Korea, closer to a national identity number than to a password. It cannot be rotated like a card number, and paired with a name, birth date, address and bank account number it gives a criminal most of what is needed to attempt impersonation at a bank, a telecom shop or a government service.

That is what separates this incident from the October breach. Two months ago, unauthorised access to the Yonsei Portal exposed data for about 10,000 people, including students, and the categories then were student and staff numbers, names, mobile numbers, email addresses and some system management data. Resident registration numbers were not part of that disclosure. This time they are, along with bank details and military service records, which is why the second breach is materially worse even before a headcount is known.

Yonsei has not explained how the outsider got in, whether the two incidents are connected, or whether the data has been misused. Reports of an extortion message and a large claimed data haul circulated before the university's notice, but Yonsei has not confirmed either, and its statement describes unauthorised access and a leak without naming a method.

## What Yonsei has done

The university said it isolated servers and cut off the address and route used to reach the data as soon as the incident came to light. It reported the breach to the Ministry of Education, the Personal Information Protection Commission and the Korea Internet and Security Agency, and asked the Seoul Metropolitan Police Agency's cybercrime unit to investigate. The education ministry in turn advised hundreds of universities to restrict system access from overseas addresses.

Off-campus access to the portal and the LearnUs learning system was restricted while checks continued, which disrupted double-major and scholarship applications and assignment submissions near the end of term. Yonsei said it was considering extending application deadlines and asked instructors to allow more time or alternative submission routes.

## What affected members should do now

```steps
title: "If Yonsei notified you, or you use the portal"
items:
  - title: "Check your own exposed items on 28 December"
    body: "From 9am Korea time, the notice on the university website shows which categories leaked for each person. Type the address yourself rather than following a link in a message."
  - title: "Tell your bank if your account number is listed"
    body: "Ask the bank to flag the account for unusual transfers and to note that your resident registration number and account number leaked together."
  - title: "Treat calls about refunds or compensation as suspect"
    body: "Yonsei warned that messages and calls may impersonate the university. A caller who knows your student number or birth date has not proved anything."
  - title: "Change the portal password and check recovery details"
    body: "Use a password you do not use elsewhere, and confirm the email address and phone number on the account are still yours."
```

The university apologised for the leak and said anyone who suffers harm can contact the responsible department for guidance on remedies. That offer matters, but it does not reduce the immediate risk: the exposed combination is exactly the kind used for voice phishing and account-opening fraud, and it stays useful to criminals for years.

Two portal breaches in two months, the second reaching national identity and bank data, point to a deeper problem than a single missed patch. Until Yonsei publishes how entry was gained, how many people are affected and what has changed since October, members have to assume their most permanent identifiers are in circulation and act accordingly.
