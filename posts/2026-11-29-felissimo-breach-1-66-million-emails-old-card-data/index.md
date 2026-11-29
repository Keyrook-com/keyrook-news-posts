---
title: "Felissimo breach: up to 1.66 million email addresses exposed, plus card data from 2005"
summary: "Felissimo said on 28 November that intruders reached its email and old web-service systems, potentially exposing up to 1.66 million email addresses and card details from services shut down 20 years ago."
date: 2026-11-29T03:10:00Z
section: breach-watch
tags: [breach, felissimo, japan, email, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
points:
  - "Intruders reached Felissimo's email-distribution and old web-service systems between about midnight on 23 November and 16:00 on 24 November."
  - "Up to 1,662,210 email addresses may have leaked, plus records from two services shut down in 2005–2008."
  - "Card details in the old records are all long expired, and no security codes were included."
  - "Current Felissimo shoppers are not affected: the site has not stored card details since May 2018."
image:
  file: "diagram.png"
  alt: "A breakdown of the four groups Felissimo says may be affected, with the largest group the email list at up to 1,662,210 addresses"
  caption: "Figures from Felissimo's 28 November notice. All counts are maxima and may change."
sources:
  - url: "https://www.felissimo.co.jp/company/contents/press/news/hotline261128/"
    title: "Apology and Notice Regarding Potential Leak of Personal Information Due to Unauthorized Access to Our Systems"
    publisher: "Felissimo"
  - url: "https://smartscope.blog/en/blog/felissimo-up-1-66-million-email-addresses-potentially-2026/"
    title: "Felissimo: Up to 1.66 Million Email Addresses Potentially Leaked"
    publisher: "SmartScope"
related: [security]
---

Japanese lifestyle retailer Felissimo has told customers that unauthorised visitors got into systems behind its email newsletters and two web services it stopped running years ago. The company published its notice on 28 November, and the sharpest detail is the age of what was exposed: some of the records come from services that ended in 2005 and 2008, and they were still sitting in company systems two decades later.

Felissimo says the intrusion ran from around midnight on 23 November to around 16:00 on 24 November, Japan time. Staff spotted it on 24 November and cut the affected systems off the network. The company reported the incident to Japan's Personal Information Protection Commission on 28 November and is still investigating with outside specialists.

```stats
wide: true
caption: "Maximum counts from Felissimo's notice of 28 November 2026"
items:
  - value: "up to 1,662,210"
    label: "Email addresses"
    note: "Customers on the mail-distribution list, 17–30 November"
    tone: red
  - value: "up to 6,818"
    label: "@Bookport records"
    note: "A service that ran from 2005 to 2008"
    tone: red
  - value: "up to 660"
    label: "Summer Gift records"
    note: "Services that ran in 2005"
    tone: red
  - value: "up to 2,664"
    label: "Staff records"
    note: "Partner and company employees, including retirees"
    tone: red
```

Every figure above is a maximum, not a confirmed total. Felissimo says the counts may move as the investigation goes on, and it has not confirmed that any of the data was actually taken or misused. No secondary misuse has been confirmed so far.

## What may have leaked

The exposure falls into four groups, and they are very different in kind.

The largest group is the email list. Anyone who was a target of Felissimo's mail distribution between 17 and 30 November could have had their email address exposed — up to 1,662,210 addresses. That is the group most likely to matter to ordinary readers, because a leaked address is the raw material for phishing mail that looks as if it comes from Felissimo.

The two old services are smaller in number but richer in detail. The @Bookport service, which ran from 2005 to 2008, accounts for up to 6,818 records holding name, address, phone number, email address and date of birth. Inside that group, up to 1,014 records also hold card details — an encrypted card number and expiry date — and up to 197 hold gift-delivery details. The Summer Gift Web and Felissimo Summer Gift services from 2005 account for up to 660 records with the same personal details, and up to 135 of those hold card details.

The fourth group is staff: up to 2,664 partner-company and Felissimo employees, including retirees, whose names and employee numbers may have been exposed.

## The card details are old — and that matters

The most alarming-sounding part of the notice is also the least dangerous in practice. The card details in both old services are all long expired, and none of them include a security code. The @Bookport card numbers were stored encrypted; the Summer Gift card numbers were not encrypted, which is the worse of the two — but again, every one of those cards expired years ago.

Felissimo also says its current website is not part of this incident. The site has not stored customers' card details since May 2018, when it moved to a system that keeps no card data at all, and the company says it has found no unauthorised access to the current website.

```callout
tone: yellow
title: "The real risk is phishing, not card fraud"
icon: warning
body: |
  An expired card number cannot be charged. What an attacker can do with 1.66 million email addresses is send convincing fake mail — order confirmations, delivery notices, account warnings — that carries the Felissimo name. That is the threat to watch for.
```

## What to do

```steps
title: "If you are a Felissimo customer"
items:
  - title: "Delete suspicious mail without touching it"
    body: "If a message claiming to be from Felissimo arrives and you were not expecting it, delete it without clicking any link, opening any attachment or typing in personal details."
  - title: "Check old card statements if you used the 2005–2008 services"
    body: "Anyone who used @Bookport between 2005 and 2008, or the Summer Gift services in 2005, should look over card statements for unfamiliar charges and call their card company about anything they do not recognise."
  - title: "Call the hotline with questions"
    body: "Felissimo has opened a dedicated line on 0120-055-820, open 9:00 to 17:00 Japan time. It is closed on Sunday 29 November and open Monday to Friday from 30 November."
```

There is no password to change and no account to lock down here: the notice describes no passwords among the exposed data, and the current site was not reached. The practical defence is the ordinary one — treat unexpected mail with the company's name on it as suspect until proven otherwise, and check statements if you were a customer of those long-closed services.

## How it unfolded

```timeline
title: "What happened, and when"
items:
  - date: "23 Nov 2026, around 00:00 JST"
    title: "Intrusion begins"
    body: "Unauthorised access to the email-distribution and old web-service systems starts."
  - date: "24 Nov 2026, around 16:00 JST"
    title: "Access ends; intrusion found"
    body: "Felissimo confirms the intrusion and cuts the affected systems off the network."
  - date: "28 Nov 2026"
    title: "Report and public notice"
    body: "The company reports to Japan's Personal Information Protection Commission and publishes its notice."
```

Felissimo says it will publish updates on its website if new facts emerge, and that it is working on preventing a repeat and strengthening its security. The investigation continues, so the counts above — and the picture of what was actually taken — may still change.
