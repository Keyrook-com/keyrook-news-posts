---
title: "easyDNS breach exposes customer data and unsalted email password hashes"
summary: "easyDNS confirmed on 27 November that an unauthorised login to its AWS account exposed customer contact and billing details, and unsalted password hashes for easyMail users. Change your mailbox password now."
date: 2026-11-28T12:00:00Z
section: breach-watch
tags: [breach, dns, email, passwords]
layout: standard
accent: red
kicker: "Data breach"
points:
  - "An unauthorised login to easyDNS's AWS account exposed customer data on 26 November."
  - "easyMail mailbox passwords were stored as unsalted SHA-256 hashes, which can be cracked."
  - "Change your easyMail password now, and anywhere else you reused it."
  - "No full card numbers were taken, and control-panel passwords were not exposed."
affects:
  - name: "easyDNS"
image:
  file: "breach.png"
  alt: "A cracked amber padlock beside a white envelope and mailbox on a dark blue background"
sources:
  - url: https://easydns.com/blog/2026/11/27/easydns-data-breach/
    title: "easyDNS Data Breach"
    publisher: "easyDNS"
  - url: https://easydns.com/blog/2026/11/26/urgent-rotate-aws-keys-stored-in-easydns-cp-immediately/
    title: "URGENT: Rotate AWS Keys Stored in easyDNS CP Immediately"
    publisher: "easyDNS"
  - url: https://www.privacyaffairs.com/easydns-data-breach/
    title: "easyDNS Data Breach: What Was Exposed and What to Do"
    publisher: "PrivacyAffairs"
  - url: https://emailexpert.com/easydns-breach-exposes-easymail-password-hashes-stored-without-salts/
    title: "easyDNS breach exposes easyMail password hashes stored without salts"
    publisher: "emailexpert"
---

easyDNS, a Canadian domain registrar and DNS host, confirmed on 27 November that an attacker got into its Amazon Web Services account and took customer data — including mailbox password hashes that were never salted. If you use easyMail, change that password now, and change it anywhere else you used the same one.

## What happened

```timeline
title: "How the breach unfolded"
items:
  - date: "26 Nov, morning"
    title: "Unauthorised login spotted"
    body: "easyDNS notices an unauthorised login to its AWS account, and hears that some customers' own AWS keys, stored for the easyRoute53 integration, are being used by someone else."
  - date: "26 Nov, 16:07 UTC"
    title: "Customers told to rotate keys"
    body: "An email and a blog post tell customers who stored their own AWS keys to rotate them at once. easyDNS switches the Route 53 integration off."
  - date: "26 Nov, about 22:00 UTC"
    title: "Forensics find a wider breach"
    body: "Investigators confirm the entry point — and find the breach went beyond the AWS keys."
  - date: "27 Nov, 20:56 UTC"
    title: "Breach notice published"
    body: "Chief executive Mark Jeftovic publishes the full notice. The investigation continues over the weekend, with a longer post-mortem promised."
```

The company has not said how the attacker got into its AWS account.

## What was taken

```compare
wide: true
columns:
  - title: "Exposed"
    tone: red
    icon: warning
    items:
      - "Name, email, postal address, phone and fax numbers"
      - "For recurring billing: card last four digits, expiry month and year, postal code, billing name, address and phone"
      - "For easyMail users: email address and mailbox password as an unsalted SHA-256 hash"
  - title: "Not exposed"
    tone: green
    icon: shield-check
    items:
      - "Control-panel passwords and their hashes"
      - "REST API keys, stored as Argon2id hashes"
      - "Dynamic DNS tokens, stored as salted SHA-256 hashes"
      - "Security questions, recovery codes — and no full card numbers, which were never stored"
```

## Why the unsalted hashes matter

A hash is a one-way fingerprint of a password: the same password always produces the same fingerprint, and the fingerprint cannot be turned back into the password. That sounds safe, but SHA-256 was built to be fast, and fast is exactly the wrong quality when someone is guessing passwords. Without a salt — a unique random value mixed into each password before hashing — every account that picked the same password ends up with the same hash, so cracking one hash hands over the password for all of them. Ready-made lookup tables do the rest.

The standard advice, published by OWASP, is to use a slow algorithm with a unique salt per password, such as Argon2id. easyDNS already did that for its API keys — and salted its dynamic DNS tokens. The mailbox passwords got neither, and the mailbox is where the password-reset links for everything else land.

## What to do now

```steps
title: "What to do now"
items:
  - title: "Change your easyMail password"
    body: "Do it now, in the easyDNS control panel — and change the same password on every other account where you reused it. A weak password in this leak can be cracked offline."
  - title: "If you stored your own AWS key, delete it"
    body: "In AWS IAM, deactivate and delete the access key you gave easyDNS for easyRoute53. Then check CloudTrail for what the key did, look for resources you did not create, and check the bill."
  - title: "Check your domains still point where you set them"
    body: "Look over your nameservers and DNS records. A stolen key with the right permissions could have moved a website or its email elsewhere."
  - title: "Turn on two-factor authentication"
    body: "Switch it on in the easyDNS control panel, using an authenticator app. easyDNS is forcing a new control-panel password at your next login anyway."
  - title: "Expect phishing that uses your real details"
    body: "The leaked names, addresses and card endings make fake renewal or payment emails easy to believe. Reach the control panel by typing its address yourself, never through a link in an email."
```

## What is still unknown

easyDNS has not said how many customers are affected, how the attacker entered its AWS account, or what the stolen keys were used for. It has promised a fuller post-mortem once the investigation is done. Its easyRoute53 integration stays offline until the end of the weekend, while domains, DNS, email, SSL certificates and web forwarding keep working.

The company also says the incident was not connected to recently disclosed flaws in its software. This is the second time this year it has had to own up to a serious incident: in April, someone pretending to work on eth.limo persuaded easyDNS support to hand over that domain, taking control of the gateway used by about two million .eth names.
