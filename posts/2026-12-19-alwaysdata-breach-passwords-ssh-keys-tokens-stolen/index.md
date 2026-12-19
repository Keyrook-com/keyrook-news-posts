---
title: "alwaysdata breach: passwords, SSH keys and tokens were extracted"
summary: "French host alwaysdata said on 18 December 2026 that an attacker spent about 30 hours inside its infrastructure and extracted customer passwords, SSH keys, API tokens and other secrets."
date: 2026-12-19T00:55:00Z
section: breach-watch
tags: [data-breach, passwords, api-keys, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "alwaysdata published a detailed bulletin on 18 December 2026 after an intrusion on 15 and 16 December."
  - "The attacker could reach all hosted data and was seen extracting passwords, SSH keys and API tokens."
  - "Profile details and IBANs were accessible, while no retrieval of site files or databases was observed."
  - "alwaysdata renewed customer API tokens on 17 December, but every other secret must be replaced by customers."
  - "The company has not named the entry flaw or said how many customers were affected."
affects:
  - { name: "alwaysdata" }
image:
  file: "alwaysdata-european-cloud-hosting.png"
  alt: "alwaysdata European cloud hosting illustration"
  caption: "Image: alwaysdata"
sources:
  - url: https://help.alwaysdata.com/en/blog/2026-12-18-security-bulletin-december-15-intrusion/
    title: "Security bulletin - December 15, 2026 intrusion"
    publisher: "alwaysdata"
  - url: https://cyberattacktracker.com/data-breaches/alwaysdata-hosting-breach-2026-12-15/
    title: "alwaysdata hack: change passwords, SSH keys, tokens"
    publisher: "Cyber Attack Tracker"
related: [security]
---

Customers of French hosting provider alwaysdata should treat every password, key and token stored on the service as stolen. The company said in a security bulletin published on 18 December 2026 that an attacker reached its infrastructure on 15 December, could access all hosted data, and deliberately searched customer files for secrets before extracting them.

That last point separates this incident from a broad copy of websites and databases. alwaysdata says it observed no retrieval of customer files, databases or hosted email. The evidence it found points to automated scanning for credentials: passwords, SSH keys, API keys and access tokens, including secrets that unlock services outside alwaysdata.

## Thirty hours inside the infrastructure

The first attacker trace was at 06:55 Paris time on 15 December. Monitoring detected the intrusion at 09:55 that morning, and alwaysdata says the attacker was probably neutralised at about 13:30 on 16 December. The active window was roughly 30 hours and 35 minutes.

During containment, the company suspended some services and servers, fixed the vulnerability that made entry possible, and changed its own secrets. A public status notice appeared on 16 December. Services were restored by 17 December, when alwaysdata automatically renewed every customer API token and emailed affected customers. The detailed bulletin followed on 18 December.

```timeline
title: "How the alwaysdata intrusion unfolded"
items:
  - date: "15 Dec 2026"
    title: "Attacker enters"
    body: "First trace at 06:55 Paris time; monitoring detects the intrusion at 09:55."
  - date: "16 Dec 2026"
    title: "Containment"
    body: "Public status notice at 11:18; attacker probably neutralised at about 13:30."
  - date: "17 Dec 2026"
    title: "Tokens renewed"
    tone: green
    body: "Customer API tokens are renewed automatically and suspended services are restored."
  - date: "18 Dec 2026"
    title: "Detailed bulletin"
    body: "alwaysdata tells customers to replace every remaining secret stored on its servers."
```

## What was reachable, and what was taken

alwaysdata draws a careful line between access and observed retrieval. Website and application files, customer databases, hosted email and account records were all accessible, but the company says retrieval was observed only for credentials and secrets. Account profiles containing names, email addresses, postal addresses and phone numbers were reachable, as were stored IBANs. Card numbers were not stored by alwaysdata, because payments run through a separate provider.

The bulletin does not give a customer count, name the entry vulnerability, or say whether any stolen secret has since been used. It also clarifies that targeted extraction refers to the type of data hunted, not to particular customers being singled out. The investigation is still open, and the company says the bulletin may be corrected or expanded.

```compare
wide: true
columns:
  - title: "Extraction observed"
    tone: red
    icon: warning
    items:
      - "Passwords found in customer data"
      - "SSH keys stored on alwaysdata servers"
      - "API keys and access tokens for outside services"
  - title: "Accessible, retrieval not observed"
    tone: yellow
    icon: eye
    items:
      - "Website and application files, databases and hosted email"
      - "Names, email addresses, postal addresses and phone numbers"
      - "IBANs held for billing; card numbers were not stored"
```

## Why rotating only the account password is not enough

A stolen database password can reopen a site after the hosting account is secured. An SSH key can reach a server or a code repository. A payment, email, storage or artificial intelligence service key copied from a configuration file can be used from anywhere until the provider revokes it. That is why alwaysdata tells customers to renew secrets for third-party services as well as its own platform.

The one category already handled is the alwaysdata API token, renewed centrally on 17 December. Applications using the old token still need the new value. Everything else remains the customer responsibility, and waiting for proof of misuse would leave the most valuable stolen material valid.

```callout
tone: red
title: "Treat stored secrets as compromised"
icon: key
body: |
  A secret does not need to have been used yet to be dangerous. Replace
  it at the service that issued it, then update the application. Changing
  only the copy in a configuration file does not revoke the stolen value.
```

## What to do now

```steps
title: "Steps for alwaysdata customers"
items:
  - title: "Secure the main account"
    body: "Change the alwaysdata account password and turn on two-factor authentication. Review account users and access tokens while signed in."
  - title: "Replace server credentials"
    body: "Renew database, SSH, FTP and mailbox passwords. Generate new SSH keys, install the public keys, then remove the old public keys everywhere they were trusted."
  - title: "Rotate application secrets"
    body: "Search configuration files and environment variables for payment, email, storage, database and other service keys. Revoke each old key with its provider and issue a replacement."
  - title: "Update the renewed API token"
    body: "alwaysdata renewed customer API tokens on 17 December. Put the new token into every application or script that calls the alwaysdata API."
  - title: "Check the intrusion window"
    body: "Review files and databases for unexpected changes between 06:55 on 15 December and 13:30 on 16 December, Paris time. Look for new users, changed payout details and unfamiliar scheduled jobs."
  - title: "Assess duties to your own users"
    body: "Site operators who process personal data should record what was reachable, whether their own users face a risk, and whether notification duties apply."
```

alwaysdata calls the incident a personal data breach under the GDPR and says notifications to France data protection authority CNIL and to CERT-FR are in progress, alongside a criminal complaint. Customers were emailed on 18 December.

The unanswered question is how the attacker got in. alwaysdata says the initial vulnerability was fixed, but has not described it. Until that detail is published, customers cannot judge whether the same weakness could affect their own applications. The immediate defence is clearer: revoke the secrets, because those are what the attacker came to collect.
