---
title: "NH Investment & Securities breach leaks data of 5,102 staff and customers"
summary: "NH Investment & Securities said on 1 December that abnormal access between 28 and 30 November exposed data of 5,102 staff and customers, including names and internal numbers."
date: 2026-12-01T09:00:00Z
section: breach-watch
tags: [breach, brokerage, south-korea, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
pointsTitle: "In short"
points:
  - "Abnormal access attempts hit NH Investment & Securities twice between 28 and 30 November."
  - "Data of 5,102 people leaked: 5,042 staff and contractors, plus 60 customers."
  - "Resident registration numbers, account numbers and contact details were not taken, the company said."
  - "Customers should expect phishing that uses internal customer numbers and never share credentials through links."
affects:
  - name: "NH Investment & Securities"
image:
  file: "nh-headquarters-seoul.jpg"
  alt: "The Park One towers in Yeouido, Seoul, home to NH Investment & Securities"
  caption: "Image: Financial News"
sources:
  - url: https://www.ajupress.com/view/20261201142070175
    title: "NH Investment & Securities Hacked, Information of 60 Customers and 5,042 Employees Leaked"
    publisher: "Aju Press"
  - url: https://www.ajupress.com/view/20261201145715360
    title: "NH Investment & Securities hit by cyberattack affecting 5,000"
    publisher: "Aju Press"
  - url: https://en.sedaily.com/market/2026/11/30/brokerages-block-overseas-access-run-phishing-drills-after
    title: "Brokerages block overseas access, run phishing drills after"
    publisher: "Seoul Economic Daily"
---

NH Investment & Securities, one of South Korea's largest brokerages, confirmed on Tuesday 1 December that intruders reached internal records belonging to 5,102 employees, contractors and customers. The company said it spotted two abnormal attempts to get in from outside between 28 and 30 November, cut off external access as soon as the signs appeared, and reported the incidents to the Financial Services Commission and the Financial Supervisory Service.

```stats
wide: true
items:
  - value: "5,102"
    label: "People affected"
    note: "Staff, contractors and customers"
    tone: red
  - value: "5,042"
    label: "Staff and contractors"
    note: "Names, staff numbers, departments"
    tone: neutral
  - value: "60"
    label: "Customers"
    note: "Names and internal customer numbers"
    tone: neutral
```

## What was taken, and what was not

The leak is limited, but the details that did get out are exactly the kind that make a phishing message look genuine.

```compare
wide: true
columns:
  - title: "What leaked"
    tone: red
    icon: warning
    items:
      - "Employee and contractor names, staff numbers and department names"
      - "Customer names and the internal customer numbers the firm assigns for its own records"
  - title: "What stayed safe"
    tone: green
    icon: shield-check
    items:
      - "Resident registration numbers"
      - "Account numbers"
      - "Contact details such as phone numbers and email addresses"
      - "Core trading and operational systems, which were not breached"
```

The company said no financial losses or follow-on misuse had been confirmed so far. It is now checking every system that connects to the outside, tightening access controls and anomaly detection, and will contact each affected customer directly. Some services may stay restricted while the extra security measures are in place.

## How it unfolded

```timeline
title: "The breach in brief"
items:
  - date: "28–30 Nov 2026"
    title: "Two abnormal access attempts"
    body: "The brokerage detects two attempts to get in from outside and blocks external access."
  - date: "30 Nov 2026"
    title: "Leak confirmed"
    body: "The firm confirms what was taken and reports the incidents to the financial regulators."
  - date: "1 Dec 2026"
    title: "Public confirmation"
    body: "NH Investment & Securities confirms the breach and says it will notify affected customers individually."
```

## The latest hit in a wave across Korean finance

This is not an isolated incident. South Korean brokerages and market institutions have been hit one after another since October, in what Aju Press describes as a series of leaks suspected to involve attacks using artificial intelligence.

In October, Daishin Securities lost personal details of 38,490 customers, including names, email addresses, home addresses, encrypted account numbers and mobile numbers. An attack on Samsung Securities' customer-feedback system exposed 12,168 people, while Mirae Asset Securities saw account numbers for more than 3,800 customers and personal details for 35,255 employees leak through its mobile web login and groupware systems. Days before the NH disclosure, malware planted in the Korea Exchange's listing-announcement system exposed 138 company disclosure officers and 106 standard-code applicants, along with 16 staff in the Financial Investment Association's member-company system. FN Guide has also confirmed that some of its customer data leaked and is still establishing the scale.

Brokerages have responded by blocking access from overseas and running phishing drills for staff, according to Seoul Economic Daily on 30 November.

```callout
tone: yellow
title: "If you are an NH customer"
icon: warning
body: |
  Treat any message that quotes your internal customer number as suspect until proven otherwise — that number is now in the hands of strangers. The brokerage will contact affected customers directly; do not follow links in emails or texts that claim to be about this breach, and never type account credentials into a page reached from a message. Staff should expect targeted messages that use their names and departments. The company has not ordered a password reset, so be wary of any message that tells you to reset one.
```

The scale here is small next to the Daishin breach, and the most sensitive identifiers stayed out of reach. The risk now is not what was taken, but how convincingly it can be used: a name, a department and an internal number are enough to make a fake message from the brokerage look real.
