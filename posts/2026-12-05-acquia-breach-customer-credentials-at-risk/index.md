---
title: "Acquia breach puts customer credentials at risk"
summary: "Acquia detected a breach on 21 November that may have copied credentials from customer environments. Every stored credential must be deleted and reissued, not just disabled."
date: 2026-12-05T13:30:00Z
section: breach-watch
tags: [data-breach, passwords, privacy]
layout: feature
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Attackers likely copied configuration data holding credentials from Acquia customer environments from 19 November."
  - "Acquia found the intrusion on 21 November and took services offline the next day. Customer websites stayed up."
  - "Delete and reissue every stored credential. Disabling one is not enough. Replace any SAML private key and certificate too."
  - "How many customers were affected and how attackers got in are still unknown."
affects:
  - name: "Acquia Cloud Platform"
image:
  file: "website-security-hacked.jpg"
  alt: "A holographic warning panel reading SYSTEM HACKED above a laptop keyboard"
  caption: "Image: SecurityWeek"
sources:
  - url: https://www.securityweek.com/acquia-data-breach-puts-customer-credentials-at-risk/
    title: "Acquia Data Breach Puts Customer Credentials at Risk"
    publisher: "SecurityWeek"
  - url: https://docs.acquia.com/resources/help/102016-customer-actions-november-2026-security-incident
    title: "Customer and Partner actions: November 2026 security incident"
    publisher: "Acquia"
related: [security]
---

Acquia, the company behind the cloud platform where many organisations build and run Drupal websites, has told customers that attackers may have copied configuration data holding their credentials. The company found the intrusion on 21 November, and says the activity behind it likely started two days earlier.

The attackers were after login details rather than website content. Acquia says the operation centred on harvesting credentials from files, settings and databases inside customer environments. Environment variables were a prime target, and they often hold database passwords, cloud keys, third-party API tokens, mail passwords and SSH keys. The files named in Acquia's warning include `secrets.settings.php` and the contents of the `nobackup` directory. SAML private keys and certificates may have been caught up in the copying as well.

```stats
wide: true
items:
  - value: "19 Nov"
    label: "Activity likely began"
    tone: red
  - value: "21 Nov"
    label: "Breach detected"
    tone: red
  - value: "22 Nov"
    label: "Services taken offline"
    tone: yellow
  - value: "30 Nov"
    label: "Major services restored"
    tone: green
```

## How the incident unfolded

```timeline
title: "From first activity to restoration"
items:
  - date: "16 Nov 2026"
    title: "Log review starts here"
    body: "Acquia asks customers to check network traffic logs from this date."
  - date: "19 Nov 2026"
    title: "Intrusion likely begins"
    body: "Malicious activity on Acquia platforms probably starts on this day."
  - date: "21 Nov 2026"
    title: "Breach detected"
    body: "Acquia finds unauthorised third-party activity and starts incident response."
  - date: "22 Nov 2026"
    title: "Services taken offline"
    body: "Cloud UI, Acquia AI, Acquia Source, Code Studio, Content Hub and Web Governance go down for remediation. Customer sites stay up."
  - date: "23 Nov 2026"
    title: "Restoration begins"
    body: "Services come back gradually over the following days."
  - date: "27 Nov 2026"
    title: "Fresh suspicious activity"
    body: "Acquia pauses restoration to contain it. Work resumes on 28 November."
  - date: "30 Nov 2026"
    title: "Major services restored"
    body: "Some functions are still unavailable as of 2 December."
```

## What Acquia has done so far

Acquia has revoked user-owned secret keys and API keys in Code Studio, refreshed credentials across its own services, invalidated Cloud API tokens created before 9 May 2025, and rotated SSH host keys. It traced the activity to several IP addresses and asks customers to block them.

Services went offline from 22 November while Acquia worked on the attack, and came back gradually from 23 November. On 27 November Acquia spotted fresh suspicious activity and paused the restoration to contain it; work resumed the next day. By 30 November the major services were back, though some functions were still unavailable on 2 December. Live customer websites kept running and serving visitors throughout.

## What customers need to do now

Acquia has published a [list of actions](https://docs.acquia.com/resources/help/102016-customer-actions-november-2026-security-incident) for customers and partners. The core of it is simple: assume every credential in an Acquia environment is exposed, and replace it.

```steps
title: "Rotate everything Acquia holds for you"
items:
  - title: "Delete and reissue every credential"
    body: "Remove each credential stored in Acquia environments and Pipelines — environment variables, Pipelines secrets, files, configuration and databases — and issue a new one. Disabling is not enough. If a scheduled job's command holds a credential, update the job after rotating, or it will fail."
  - title: "Replace SAML keys and certificates"
    body: "If a SAML private key and certificate live in the environment, generate a fresh pair, register the new certificate, check sign-in works, then delete the old key and certificate."
  - title: "Replace old Cloud API tokens"
    body: "Swap out any Cloud API token created before 9 May 2025, and update the scripts, integrations and pipelines that use it."
  - title: "Check the logs"
    body: "Review provider access logs from 19 November and network traffic logs from 16 November, block the IP addresses Acquia traced the activity to, and report anything suspicious."
  - title: "Tighten access"
    body: "Apply least-access policies to third-party services connected to Acquia, and reset their credentials at the provider."
```

```callout
tone: red
title: "When in doubt, rotate it"
icon: warning
body: |
  That is Acquia's own rule for this incident: anything you are unsure about gets a fresh credential. A credential you leave in place because it looks untouched is exactly the one an attacker can use later.
```

## What is still unknown

Acquia has not said how many customers were affected, how the attackers got in, or who they were. No group has claimed the attack, and no ransom demand has been mentioned. The company describes the incident so far as limited to credential harvesting, and says it has seen no sign yet that customer data held in the platform itself was affected — while warning that this could change as the investigation continues. Whether any of the copied credentials were actually used is also not yet known.

```faq
items:
  - summary: "Did customer websites go down?"
    body: "No. Live customer websites stayed up and kept serving visitors while Acquia took its management services offline."
  - summary: "Was customer data stolen?"
    body: "Acquia says it has found no evidence so far that specific customer data inside the platform was affected, but the investigation is ongoing and that could change. What may have been copied is configuration data holding credentials."
  - summary: "Does this affect small sites too?"
    body: "Yes, if your environment holds any credential — a database password, an API token, a mail password, an SSH key. Acquia's action list applies to all customers and partners."
```
