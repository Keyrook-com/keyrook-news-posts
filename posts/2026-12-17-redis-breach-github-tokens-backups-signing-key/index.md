---
title: "Redis breach: stolen GitHub tokens, 26 database backups and a replaced signing key"
summary: "Redis said on 16 December 2026 that attackers used compromised GitHub tokens on 14 December, exposed credentials and retrieved 8.4 MB of backups from 26 databases."
date: 2026-12-17T12:58:00Z
section: breach-watch
tags: [data-breach, api-keys, passwords]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Redis disclosed the incident on 16 December 2026; the intrusion ran on 13 and 14 December."
  - "Backup data totalling 8.4 MB was retrieved from 26 entry-level databases."
  - "Malicious workflows were found in nine public repositories, plus internal ones."
  - "Redis says no package or container image tampering has been confirmed so far."
  - "Anyone installing from packages.redis.io must replace the old signing key first."
affects:
  - { name: Redis, logo: redis }
  - { name: GitHub, logo: github }
image:
  file: "redis-development-systems-update.png"
  alt: "Redis graphic announcing an update on its development systems and software releases"
  caption: "Image: Redis"
sources:
  - url: https://redis.io/blog/security-incident-redis-development-systems-122026/
    title: "Security Incident: Redis development systems"
    publisher: "Redis"
  - url: https://www.theregister.com/security/2026/12/17/redis-recovering-after-attackers-creamed-creds-boosted-backups/5317186
    title: "Redis recovering after attackers creamed creds, boosted backups"
    publisher: "The Register"
related: [security]
---

Redis has confirmed a breach of the systems it uses to build and release its software. In a report published on 16 December 2026 and updated the same evening, the company said an attacker used compromised GitHub tokens on 14 December to plant malicious workflows in public and internal repositories, exposed a limited set of credentials, and retrieved 8.4 MB of backup data from 26 entry-level customer databases.

The customer data loss is narrow, and Redis says the owners of all 26 databases have been contacted directly. The wider concern is the build pipeline: for a database installed across much of the web, the question readers need answered is whether the software they download can still be trusted. Redis says no tampering of packages or container images has been confirmed so far, while its release review continues, and it has replaced the signing key for its Linux package repository.

```stats
wide: true
caption: "Figures from the Redis incident report of 16 December 2026"
items:
  - value: "26"
    label: "Entry-level databases whose backups were retrieved"
    note: "8.4 MB in total; owners contacted directly"
    tone: red
  - value: "9"
    label: "Public repositories with malicious workflow files"
    note: "Including Search, JSON and Time Series projects"
    tone: yellow
  - value: "208"
    label: "Repositories with GitHub Actions disabled by 15 December"
    note: "Counted across the incident inventory"
    tone: blue
  - value: "None"
    label: "Confirmed package or image tampering so far"
    note: "Release review is still running"
    tone: green
```

## How the intrusion unfolded

Redis says the first step came on 13 December, when the attacker reached a service the company uses to manage software test results. Later that day a compromised access key was used to read stored credentials. On 14 December the attacker used GitHub Actions to run unauthorised code on Redis build and test systems, and used compromised GitHub tokens to add malicious workflows to repositories.

In internal repositories those workflows ran and exposed credentials in job output and, in some cases, in files. In the nine public repositories, Redis says the workflows were built to leak credentials through job logs or files committed to temporary branches. The affected public projects provide the Redis Search, RedisJSON and Redis Time Series features found in Redis 8 and Redis Stack.

The attacker also read files in the storage Redis uses to distribute Redis Software. Redis says the 14 December audit records it examined for that storage show no writes or deletions by the attacker, and a review of Docker Hub activity for its two organisations through 15 December found no confirmed attacker activity. One item remains open: the Redis Cloud Terraform provider version 2.21.0, published on 14 December. Redis says the malicious workflow was not pushed to that repository, but verification of the release against its source and build records is still pending.

## What was taken, and what was not

The confirmed customer impact is the backup data: 8.4 MB drawn from 26 entry-level Redis databases that customers had bought through third-party services, held in Redis-managed storage. Redis says the exposure is limited to that entry-level tier and does not extend to any other tier. It has not said what the backups contained, and the figure counts databases rather than customers, so the number of owners may be smaller than 26.

On the software side, Redis revoked the compromised GitHub tokens on 14 December, disabled the access key used to reach backup storage, isolated affected development and test systems, and restricted automated deployments. It replaced three GitHub App keys used for releases of Redis JSON, Redis Time Series and Redis Bloom, and says its broader credential review covers cloud access keys, AI service credentials and a crates.io publishing token. In its 16 December evening update, Redis added that none of its official client libraries were affected.

```callout
tone: yellow
title: "The signing key changed"
icon: key
body: |
  Redis replaced the previous Open Source signing key and created separate
  keys for APT and RPM, re-signing the repository metadata and packages at
  packages.redis.io. If a server, image or script installs or updates Redis
  from that repository, remove the old key and configure the replacement
  before the next install or update, and keep signature verification on.
```

## What to do now

```steps
title: "Checks for Redis users this week"
items:
  - title: "Swap the package signing key"
    body: "On every machine that installs Redis from packages.redis.io, remove the old signing key and add the replacement Redis now publishes, before the next install or update. Do not switch off signature verification to get an update through."
  - title: "Pause and pin planned upgrades"
    body: "Redis asks customers with questions about automatic updates, version pinning or a planned upgrade to contact its support team with current and target versions, and to name the package, container image, Helm chart or Terraform provider in use."
  - title: "Treat the Terraform provider release as unverified"
    body: "Verification of Redis Cloud Terraform provider 2.21.0 against its source and build records was still pending in the 16 December report. Teams that adopted it on 14 December should check for a follow-up before relying on it further."
  - title: "Watch for the follow-up report"
    body: "Redis said some reviews were still in progress and that the report would be updated as more is verified. The open items are the release review, the credential review and the Terraform provider check."
```

## How the disclosure unfolded

```timeline
title: "From test service to signing key"
items:
  - date: "13 Dec 2026"
    title: "Test-results service reached"
    body: "The attacker gains access to a service Redis uses to manage software test results, then reads stored credentials with a compromised access key."
    tone: red
  - date: "14 Dec 2026"
    title: "Malicious workflows planted, backups retrieved"
    body: "Compromised GitHub tokens add workflows to public and internal repositories; 8.4 MB of backup data is retrieved from 26 entry-level databases. Redis revokes the tokens the same day."
    tone: red
  - date: "15 Dec 2026"
    title: "Actions disabled across 208 repositories"
    body: "Redis confirms GitHub Actions is disabled across its incident inventory and reviews Docker Hub activity."
  - date: "16 Dec 2026"
    title: "Incident report and new signing keys"
    body: "Redis publishes its account at 16:14 UTC and, by 18:00 UTC, has replaced the Open Source signing key with separate APT and RPM keys."
    tone: green
```

```faq
items:
  - summary: "Were Redis packages or container images tampered with?"
    body: "Redis says it has found no confirmed tampering in the distribution logs and Docker Hub activity it reviewed, and no writes or deletions in the software distribution storage records it examined. The release review continues, so that answer is provisional rather than final."
  - summary: "Which customers lost data?"
    body: "Only the owners of 26 entry-level databases bought through third-party services, whose backups sat in Redis-managed storage. Redis says the exposure does not extend to other tiers and that every affected owner has been contacted directly."
  - summary: "Does an installed Redis server need emergency action?"
    body: "The urgent step is for machines that install or update from packages.redis.io: replace the old signing key before the next install or update. Redis also asks anyone planning an upgrade, or unsure about automatic updates and pinning, to check with its support team first."
```
