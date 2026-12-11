---
title: "4WD Supacentre breach: card details may have been captured at checkout"
summary: "4WD Supacentre said on 10 December 2026 that payment details may have been captured at checkout between 30 November and 9 December, and it has shut down its old online store and rebuilt it on a new platform."
date: 2026-12-11T01:00:00Z
section: breach-watch
tags: [data-breach, privacy]
layout: standard
accent: red
kicker: "Confirmed breach"
toc: true
points:
  - "Payment details may have been captured during checkout on the Adventure Kings website between 30 November and 9 December 2026."
  - "Names, postal and email addresses and phone numbers may also have been accessed."
  - "The company shut down its old online store, saying it no longer trusted the system, and opened a new site on a new platform."
  - "Anyone who shopped online in that window should check card statements and call their bank about replacing the card."
affects:
  - { name: "4WD Supacentre" }
image:
  file: "camping-tent.jpg"
  alt: "A family camping tent pitched at an Australian campsite"
  caption: "Image: KeepActive Australia / Wikimedia Commons (CC BY-SA 4.0)"
sources:
  - url: https://www.4wdsupacentre.com.au/pages/announcements
    title: "Cyber security incident - Adventure Kings"
    publisher: "4WD Supacentre"
  - url: https://imagematrix.tech/4wd-supacentre-brings-website-back-online-after-cyberattack/
    title: "4WD Supacentre Brings Website Back Online After Cyberattack"
    publisher: "Image Matrix Tech"
  - url: https://developerscodex.com/4wd-supacentre-data-breach/
    title: "4WD Supacentre Data Breach: Checkout Tampering Forces Full Rebuild"
    publisher: "Developers Codex"
---

Australian camping and four-wheel-drive retailer 4WD Supacentre, which trades as Adventure Kings, said on 10 December 2026 that some customers' payment details may have been captured by criminals during checkout on its website. The exposure covers purchases made between 30 November and 9 December 2026. The company became aware of the unauthorised activity on 7 December and disclosed the incident on 9 December.

The company says it does not store customer credit card information. That did not protect shoppers: the details were captured as they were typed in at checkout, before any payment was processed. The company says an unauthorised third party made changes to its website. It has not said how the attacker got in or which part of the site was changed.

The ten-day window covers Cyber Monday and the start of the pre-Christmas shopping rush, the busiest stretch of the year for the retailer.

## What may have been taken

According to the company's notice, the information that may have been accessed for customers who checked out in the ten-day window is:

- First and last names
- Postal and email addresses
- Contact phone numbers
- Payment card information entered on the website

The company has not said how many customers are affected. It says it has contacted the customers it considers at heightened risk directly by email and SMS, and that it needs to complete its investigation to know the exact count.

## Why not storing cards was not enough

Capturing card details as shoppers type them, rather than stealing a stored database, points to tampering with the live checkout page — the pattern known as web skimming. The company has not named the technique, and the exact entry point is still unknown. But the lesson is plain: a store that never stores card numbers can still lose them if an attacker can change what the checkout page does.

## A new store on a new platform

Rather than patch the old site, the company said it no longer had enough confidence in its existing eCommerce system. It shut that system down, isolated it, and replaced it with a new site built on a new platform, which is now live. Some features are still missing while the company rebuilds them.

The company says it is working with the Office of the Australian Information Commissioner and the Australian Cyber Security Centre, and will notify other regulators as required. In-store and call-centre shopping continued throughout the incident.

The incident is the latest in a run of Australian retail and services breaches disclosed this month, including Australia Post and Woolworths. There is no suggestion it is connected to those incidents.

```timeline
title: "How the incident unfolded"
items:
  - date: "30 Nov 2026"
    title: "Exposure window opens"
    body: "Customer details entered on the website from this date may have been accessed."
  - date: "7 Dec 2026"
    title: "Company becomes aware"
    body: "4WD Supacentre spots unauthorised activity and engages a cybersecurity specialist."
  - date: "9 Dec 2026"
    title: "Incident disclosed"
    body: "The online store is taken offline and customers at heightened risk are contacted by email and SMS."
  - date: "10 Dec 2026"
    title: "Checkout capture confirmed"
    body: "The company says payment details may have been captured at checkout and opens a new site on a new platform."
```

```steps
title: "If you shopped online between 30 November and 9 December"
items:
  - title: "Check your card statements"
    body: "Look for transactions you do not recognise and report them to your bank or card issuer straight away."
  - title: "Call your bank or card issuer"
    body: "Say your payment details may have been compromised and ask what it recommends, including whether to block or cancel and replace the card."
  - title: "Change your account password"
    body: "Use a strong, unique password for your Adventure Kings account and do not reuse it on other services."
  - title: "Treat messages claiming to be from Adventure Kings with care"
    body: "The company says it will never call or message asking for your password or payment details. If you are unsure a message is genuine, do not click its links; call support on 1800 840 291. IDCARE, the national identity and cyber support service, is on 1800 595 160."
```
