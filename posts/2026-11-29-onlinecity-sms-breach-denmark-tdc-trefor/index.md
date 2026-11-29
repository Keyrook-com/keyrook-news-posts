---
title: "OnlineCity SMS breach widens: TDC brands and Trefor join 135,000 numbers exposed in Denmark"
summary: "On 28 November, TDC Brands and power-grid operator Trefor joined the list of victims of the OnlineCity SMS breach in Denmark, pushing the known toll past 135,000 phone numbers."
date: 2026-11-29T12:10:00Z
section: "breach-watch"
tags: ["denmark", "sms", "data-breach", "telecom", "phishing"]
layout: "standard"
accent: "red"
kicker: "Data breach"
cover: true
pointsTitle: "In short"
points:
  - "TDC Brands said on 28 November that a limited share of customers across YouSee, Telmore and three other brands were caught in the breach."
  - "Trefor reported about 30,000 customers affected, with phone numbers and sometimes addresses exposed."
  - "At least 135,000 phone numbers are now known to be exposed, and Danish authorities expect more organisations to come forward."
image:
  file: "sms-breach-denmark.png"
  alt: "An illustration of a phone showing blank message bubbles under a red warning triangle, with the Copenhagen skyline behind it"
  caption: "Illustration: Security Desk"
sources:
  - url: "https://www.isec.news/2026/11/29/onlinecity-sms-provider-breach-denmark/"
    title: "Danish SMS Provider Breach Affects Telecom and School Customers"
    publisher: "iSec News"
  - url: "https://www.dailynorthern.com/40838/tdc-brands-and-ticket-seller-hit-by-onlinecity-data-breach/"
    title: "TDC Brands and ticket seller hit by OnlineCity data breach"
    publisher: "Daily Northern"
  - url: "https://dangdi.life/en/copenhagen/news/danish-power-grid-operator-trefor-reports-data-leak-affecting-30-000-customers"
    title: "Danish Power Grid Operator Trefor Reports Data Leak Affecting 30,000 Customers"
    publisher: "Dangdi"
  - url: "https://www.dailynorthern.com/40730/semler-breach-exposes-about-90000-customer-phone-numbers/"
    title: "Semler breach exposes about 90,000 customer phone numbers"
    publisher: "Daily Northern"
  - url: "https://dangdi.life/en/copenhagen/news/danish-sms-service-provider-onlinecity-io-hit-by-major-cyberattack"
    title: "Danish SMS Service Provider OnlineCity.io Hit by Major Cyberattack"
    publisher: "Dangdi"
related: ["security"]
---

The breach at Danish bulk-text provider OnlineCity kept growing on 28 November, when two more household names in Denmark confirmed they were caught in it. Telecom group TDC Brands and power-grid operator Trefor joined a victim list that already included a car importer, school payment services and scout groups, taking the known number of exposed phone numbers past 135,000.

Denmark's Agency for Societal Safety first disclosed the incident on Friday 27 November. The agency said outsiders had reached OnlineCity systems used to send bulk text messages, and warned that more organisations could turn out to be affected.

```timeline
title: "How the breach unfolded"
items:
  - date: "27 Nov 2026"
    title: "Agency discloses the breach"
    body: "Denmark's Agency for Societal Safety says outsiders reached OnlineCity systems used for bulk text messages, and warns more organisations may be affected."
  - date: "28 Nov 2026"
    title: "Trefor reports 30,000 customers"
    body: "The power-grid operator says phone numbers, and in some cases addresses, of about 30,000 customers may have leaked through its SMS supplier."
  - date: "28 Nov 2026"
    title: "TDC Brands and billetten.dk confirm"
    body: "TDC Brands says a limited share of customers across five brands were affected; the ticket seller emails customers about messages sent between 22 October and 21 November."
```

## What leaked

The exposed records come from logs of text-message traffic, not from private conversations. An affected record can hold the recipient's phone number, the name of the sender, and the opening 20 characters of the message. OnlineCity, owned by GatewayAPI, runs the bulk-text service that Danish companies use to send service notices, reminders and marketing messages. The company says the unauthorised access has been closed and that it is working with customers and the authorities to map the full scale.

## Who was caught on 28 November

[TDC Brands, which owns YouSee and Telmore, said on Saturday 28 November](https://www.dailynorthern.com/40838/tdc-brands-and-ticket-seller-hit-by-onlinecity-data-breach/) that only a limited share of customers were affected across TDC Erhverv, YouSee, Telmore, TDC Brands Mobile Partners and Relatel, and that those customers would be told directly. The messages involved were automatically generated marketing notes, service notifications and reminders. Messages exchanged between private individuals were not part of the incident, the company said.

Trefor, which runs the power grid around Kolding, Vejle and Fredericia and on Bornholm, said about 30,000 of its customers may be affected. Phone numbers leaked, and in some cases addresses too. The company said no sensitive personal data was exposed, while warning that criminals could still use the leaked details for scam attempts.

Ticket seller billetten.dk emailed customers to say text messages it sent between 22 October and 21 November were involved. The email urged customers to watch for unexpected texts or calls, never to share passwords, and not to answer requests for payment by text.

```chart
type: "hbar"
title: "Phone numbers exposed, by organisation"
unit: "numbers"
source: "Company statements reported 27-28 November 2026"
labels: ["Semler", "Trefor", "Students"]
series:
  - name: "Phone numbers"
    values: [90000, 30000, 15338]
```

TDC Brands and billetten.dk have not put a number on their affected customers, so the chart covers only the three counts disclosed so far. Added together, they pass 135,000.

## The first disclosures, on 27 November

Car and machinery importer Semler said about 90,000 customer phone numbers and first names had leaked. Gymnasiefaellesskabet, which serves upper-secondary schools, said more than 15,000 student phone numbers had leaked across 23 schools through the GymBetaling payment tool. The Danish Scout Corps said 53 of the 144 scout groups using the service were affected, though its membership system itself was not reached.

```callout
tone: "red"
title: "Why this breach is useful to scammers"
body: |
  The leak hands attackers three things that make a fake message believable: a real phone number, the name of a service the person actually uses, and the opening words of a genuine earlier message. Treat any unexpected message from those senders with suspicion, even when the details look right.
```

## What to do now

```steps
title: "If a text arrives from one of these senders"
items:
  - title: "Do not tap links in unexpected texts"
    body: "Open the company's app or type its web address yourself instead of following a link in a message."
  - title: "Never share codes or passwords by text"
    body: "A real carrier, power company or ticket seller will not ask for a login code or a password in a text message."
  - title: "Check the sender, then check again"
    body: "Scammers now know real phone numbers and the names of real senders, so a familiar sender name alone proves nothing."
  - title: "Organisations: check your SMS supplier"
    body: "Any organisation that sends bulk texts should ask its provider whether its traffic went through OnlineCity."
```

The Danish agency is monitoring the incident and expects more organisations to report that they were affected. OnlineCity says it has closed the unauthorised access. The full scale is still unknown, and the count of exposed numbers is likely to rise as more customers of the service check their records.
