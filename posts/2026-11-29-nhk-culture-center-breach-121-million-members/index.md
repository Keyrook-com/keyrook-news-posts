---
title: "NHK Culture Center breach exposes data of 1.21 million members"
summary: "NHK Culture Center said on 29 November that a cyberattack exposed personal data of about 1.21 million course members. Bank account and card details were not included."
date: 2026-11-29T15:20:00Z
section: breach-watch
tags: [breach, japan, nhk, personal-data]
layout: feature
accent: red
kicker: "Breaking"
pointsTitle: "In short"
points:
  - "About 1.21 million course members had personal data exposed — every member record the centre held."
  - "Bank account numbers and credit card details were not in the leaked data."
  - "Expect convincing phishing messages and do not open links in them."
image:
  file: "nhk-culture-center-breach.png"
  alt: "A summary card showing 1.21 million members affected, the seven types of data exposed, and that bank and card details were not exposed"
  caption: "The scale of the breach and the data involved, as announced on 29 November 2026."
sources:
  - url: https://www.nikkei.com/article/DGXZQOUC292610Z21C26A1000000/
    title: "NHK文化センター、個人情報121万件漏洩 不正アクセス受け"
    publisher: "Nikkei"
  - url: https://news.web.nhk/newsweb/na/nd-20261129de83350
    title: "NHK文化センターで個人情報漏えい 121万人分か"
    publisher: "NHK News"
  - url: https://privacyunpacked.com/breaches/company/nhk-culture-center/
    title: "NHK Culture Center data breach"
    publisher: "Privacy Unpacked"
  - url: https://news.infoseek.co.jp/article/kyodo_1499749880657117627/
    title: "121万人分情報漏えいか NHK文化センター"
    publisher: "Kyodo News"
---

NHK Culture Center, the NHK subsidiary that runs culture courses across Japan, said on 29 November that an attack on its website exposed the personal data of about 1.21 million people who had taken its courses. The centre said the records of every member it held were taken — not a slice of the database, but the whole of it. Nikkei reported the announcement the same day, and NHK News confirmed the scale that evening.

```stats
wide: true
items:
  - value: "1.21M"
    label: "Members affected"
    note: "Every member record held"
    tone: red
  - value: "7"
    label: "Types of data exposed"
  - value: "0"
    label: "Bank or card records"
    note: "Not in the leaked data"
    tone: green
```

## What was exposed

Seven kinds of personal data were in the leaked records: member numbers, full names, home addresses, phone numbers, dates of birth, gender, and email addresses. Bank account numbers and credit card details were not included, the centre said.

That combination is what makes the breach dangerous even without payment details. A name, a home address, a phone number, a date of birth and an email address together are enough to build a message that looks like it comes from a trusted organisation — and the people behind this attack now hold exactly that combination for 1.21 million people.

The net is wider than website users. The leaked records cover anyone who registered on the centre's website, and anyone who signed up by phone or at a centre counter during the past five years. People who never used the website at all are still in scope.

## How it unfolded

```timeline
title: "From alert to announcement"
items:
  - date: "28 Nov, about 20:30 JST"
    title: "Attack spotted"
    body: "The maintenance contractor alerts the centre that its site is under a cyberattack. The centre takes the site offline."
  - date: "29 Nov"
    title: "Leak confirmed"
    body: "Investigation finds that the personal data the centre stored had been downloaded externally."
  - date: "29 Nov"
    title: "Breach announced"
    body: "The centre discloses the breach. The site stays offline until safety checks and countermeasures are complete, with updates to come through its official X account."
```

## What is still unknown

The centre has not said when the intrusion began, how the attackers got in, or who was behind it. The announcement covers what was taken and who is affected; the rest is still under investigation.

## If you took a course

```steps
title: "What to do now"
items:
  - title: "Expect convincing fakes"
    body: "Messages quoting your real name and address may arrive by email, text or phone. Correct personal details are not proof a message is genuine — the attackers hold those details now."
  - title: "Do not open their links"
    body: "Do not tap links in messages claiming to be from the centre, and never share a password or a verification code with a caller or a form they point to."
  - title: "Check official channels directly"
    body: "The centre's site is offline. Look for updates on its official X account instead of following links sent to you."
  - title: "Warn family members too"
    body: "Relatives who signed up by phone or at a counter may not follow the news online. Ask whether anything arrived in the centre's name."
```

```callout
tone: yellow
title: "A real notice never asks for secrets"
icon: warning
body: |
  A genuine notice names the breach and says what data was involved. It never asks for a password, a verification code or a payment. Any message that does is a scam, however accurate the personal details in it look.
```

```faq
items:
  - summary: "Were passwords leaked?"
    body: "Nothing in the announcement mentions passwords. The seven listed items are the data involved, and bank and card details were explicitly ruled out."
  - summary: "Will the centre contact me?"
    body: "It has not said how it will reach the people affected. Until then, watch its official X account and treat any message claiming to be from the centre with suspicion."
  - summary: "How big is this breach?"
    body: "About 1.21 million people — roughly one in a hundred people in Japan. It is one of the largest personal data breaches disclosed in the country this month."
```
