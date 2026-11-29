---
title: "Korea Post hack exposes names, addresses and phone numbers of at least 113,855 people"
summary: "Korea Post confirmed on 28 November that hackers viewed the names, addresses and phone numbers of at least 113,855 registered-mail recipients — a count from one day of data alone."
date: 2026-11-28T09:00:00Z
section: breach-watch
tags: [korea-post, data-breach, phishing]
layout: feature
accent: red
kicker: "Breaking"
toc: true
points:
  - "Hackers using overseas internet addresses reached Korea Post's mobile delivery-location service."
  - "At least 113,855 registered-mail recipients had their names, addresses and phone numbers viewed — from one day of data alone."
  - "The service is suspended, overseas access to the mobile site is blocked, and police are investigating."
  - "Watch for delivery texts asking for an address change or an extra fee — they may be scams built on the leaked details."
image:
  file: "gwanghwamun-post-office.jpg"
  alt: "A customer sending a Korea Post parcel at a post office counter"
  caption: "Image: Korea JoongAng Daily"
sources:
  - url: "https://www.koreajoongangdaily.com/business/korea-posts-mobile-service-hacked-with-personal-data-of-at-least-113000-customers-leaked/12995327"
    title: "Korea Post's mobile service hacked, with personal data of at least 113,000 customers leaked"
    publisher: "Korea JoongAng Daily"
  - url: "https://www.ajupress.com//view/20261128143811832"
    title: "Korea Post hack exposes data of over 110,000 customers"
    publisher: "AJU Press"
  - url: "https://www.digitaltoday.co.kr/en/view/131989/korea-post-internet-post-office-data-leak-113855-recipients-confirmed-in-one-day-analysis"
    title: "Korea Post internet post office data leak; 113,855 recipients confirmed in one-day analysis"
    publisher: "Digital Today"
related: [security]
---

South Korea's postal service has confirmed a breach that turned a routine delivery tool into a window onto its customers' personal details. Hackers got into the mobile Internet Post Office and looked up the names, home addresses and phone numbers of people waiting for registered mail — and the 113,855 victims counted so far come from a single day of records.

```stats
wide: true
caption: "Figures confirmed by Korea Post on 27–28 November"
items:
  - value: "113,855"
    label: "people confirmed affected"
    note: "From one day of data alone"
    tone: red
  - value: "17–24 Nov"
    label: "deliveries in the window"
    note: "Registered mail in transit"
    tone: blue
  - value: "7 days"
    label: "of data still being analysed"
    note: "The total will rise"
    tone: yellow
```

## What happened

Korea Post, the postal service run by the Ministry of Science and ICT, said hackers using internet addresses based overseas reached its mobile Internet Post Office and used the service that lets recipients change where a parcel is delivered. From there they could look up the details of registered mail in transit between 17 and 24 November. The same service sends delivery notices by text message, which made it a natural place to harvest contact details at scale.

Korea Post spotted signs of the leak at about 10:30 in the morning on 25 November. It reported the case to the Personal Information Protection Commission, asked the police to investigate, suspended the delivery-location service and its non-member login, and blocked all access to its mobile site from overseas internet addresses.

## What was taken — and what was not

The records the attackers viewed held three things: a recipient's name, their address and their phone number. That is the full list Korea Post has confirmed so far. It has not said whether the contents of any mail were exposed, and it has not said whether any financial details were involved — so the picture may still change as the investigation continues.

The count itself is only a floor. Analysts have finished checking one day of the eight-day window and found 113,855 people affected, including business customers. The other seven days are still being worked through, and Korea Post says it will tell affected customers directly once the full scale is known. AJU Press reported on Saturday that notification by text message and post had already begun.

The incident follows a run of breaches at South Korean public bodies, including a leak at the state power company that exposed the details of about 1.52 million people.

```timeline
title: "How the breach unfolded"
items:
  - date: "17–24 Nov 2026"
    title: "Registered mail in the window"
    body: "Hackers view the names, addresses and phone numbers of recipients whose registered mail is in transit."
  - date: "25 Nov 2026"
    title: "Signs of the leak spotted"
    body: "Korea Post notices the leak at about 10:30 in the morning."
    tone: yellow
  - date: "27 Nov 2026"
    title: "Leak confirmed"
    body: "Korea Post confirms the breach, tells the privacy regulator and asks police to investigate."
    tone: red
  - date: "28 Nov 2026"
    title: "Customers notified"
    body: "Notification of affected customers begins by text message and post, with the delivery-location service still suspended."
    tone: green
```

## What to do if you receive post in South Korea

```callout
tone: red
title: "A name, an address and a phone number are a delivery scam kit"
icon: warning
body: |
  Expect texts that mention a parcel, an address change or an extra fee. Treat any link in them as suspect until you have checked it another way.
```

```steps
title: "Check a delivery safely"
items:
  - title: "Do not tap links in delivery texts"
    body: "Go to the Korea Post site or app yourself to check a parcel, instead of following a link in a message. The official site is [epost.go.kr](https://www.epost.go.kr/)."
  - title: "Check the sender"
    body: "A genuine notice comes through Korea Post's own channels. A message asking for payment or an address change is a red flag."
  - title: "Report harm to the Postal Customer Center"
    body: "If a message or call has already cost you money or personal details, report it to the Postal Customer Center and to the police."
```

## Questions readers are asking

```faq
items:
  - summary: "Does anyone need to change a password?"
    body: "Nothing Korea Post has said so far points to passwords being involved. The exposure was names, addresses and phone numbers — the risk now is impersonation, not account takeover."
  - summary: "Was my parcel opened or read?"
    body: "Korea Post has not said the contents of mail were exposed. What the attackers viewed was the delivery record, not the mail itself."
  - summary: "Will Korea Post say who is affected?"
    body: "The service says it will notify customers directly once the full scale is confirmed, and notification by text message and post had begun on Saturday."
```
