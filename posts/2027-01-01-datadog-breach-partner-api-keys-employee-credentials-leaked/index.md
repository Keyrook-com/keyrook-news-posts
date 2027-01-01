---
title: "Datadog breach exposed partner API keys after employee credentials leaked"
summary: "Datadog confirmed on 31 December 2026 that leaked employee credentials let an intruder reach a small number of partner accounts and their API keys."
date: 2027-01-01T00:58:00Z
section: breach-watch
tags: [data-breach, api-keys, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Datadog confirmed on 31 December 2026 that an employee credential leak led to partner account access."
  - "A stored application key was used to reach partner data, according to a notice sent on 30 December."
  - "API keys, organization settings, and user names and email addresses were accessed."
  - "Datadog says access was cut off, addresses were blocked, and no account changes were found."
  - "The company says other systems and customers were not affected, and the issue is remediated."
  - "How the credentials leaked, and how many partners were notified, have not been disclosed."
affects:
  - name: "Datadog"
    logo: datadog
image:
  file: "datadog-partner-breach-api-keys.png"
  alt: "Datadog observability dashboard with performance charts on a purple background"
  caption: "Image: Datadog"
sources:
  - url: https://siliconangle.com/2026/12/31/datadog-confirms-leaked-employee-credentials-gave-hackers-access-to-partner-accounts/
    title: "Datadog confirms leaked employee credentials gave hackers access to partner accounts"
    publisher: "SiliconANGLE"
  - url: https://docs.datadoghq.com/account_management/api-app-keys/
    title: "API and Application Keys"
    publisher: "Datadog"
related: [security]
---

Datadog confirmed on 31 December 2026 that leaked credentials belonging to one employee gave an intruder a path into accounts held by a small number of its partners. The company told Reuters it had notified those partners about an issue affecting some Datadog Partner Network accounts, that the problem had been fixed, and that other systems and customers were not affected.

The sharper detail came from a security notice Datadog sent to at least one partner on 30 December, first reported by The Information and described by Reuters. According to that notice, the intruder used an application key stored inside one of Datadog's own systems to reach the partner's data. What was accessed included the partner's API keys, its organization settings, and the names and email addresses of its users. The partner has not been named, and Datadog has not said how many partners received a notice.

```stats
wide: true
caption: "What Datadog confirmed on 31 December 2026"
items:
  - value: "30 Dec 2026"
    label: "Partner notice sent"
    note: "At least one partner received it"
    tone: red
  - value: "Small number"
    label: "Partners notified"
    note: "Exact count not disclosed"
    tone: yellow
  - value: "No changes"
    label: "Found in accounts"
    note: "Access cut off, addresses blocked"
    tone: green
```

## Why the two kinds of key matter differently

Datadog accounts use two different secrets, and the distinction decides how much damage a copy can do. An API key mainly sends data in: metrics, logs and other telemetry from servers and applications. On its own it does not read an account back. An application key, used together with an API key, reaches the programmatic interface, which can read account data and change settings with the permissions of the user who created the key.

That is why the stored application key is the centre of this incident. It was apparently kept in a Datadog system the intruder reached with the leaked employee credentials, and it opened partner data from there. The API keys the intruder then viewed are a second-order risk: a copied API key can keep sending data into an organization, polluting monitoring and adding cost, until somebody revokes it. Neither kind of key expires on its own.

```compare
wide: true
columns:
  - title: "API key"
    tone: yellow
    icon: key
    items:
      - "Sends metrics, logs and telemetry into an account"
      - "Does not by itself read account data back"
      - "A copy can inject false data and add usage cost"
      - "Revoked keys can be restored for 7 days"
  - title: "Application key"
    tone: red
    icon: lock
    items:
      - "Used with an API key to reach the programmatic interface"
      - "Can read data and change settings"
      - "Carries the permissions of the user who created it"
      - "A revoked application key cannot be restored by the owner"
```

## What Datadog says, and what is still missing

Datadog says the unauthorized access has been terminated, the internet addresses used in the attack have been blocked, and no evidence was found that the intruder changed anything in the accounts. It also says the issue is remediated and that customers outside the affected partner accounts were not touched.

Three questions remain open. Datadog has not explained how the employee credentials leaked, whether a second sign-in factor was involved, or how long the intruder had access before the notice went out on 30 December. It has also not said whether the exposed API keys have been rotated for the affected partners, or whether partners must do that themselves. Until those answers arrive, a partner that received the notice should treat every key the intruder could have seen as copied, because viewing a key and copying it leave the same trace.

## What affected partners should do now

Datadog's own guidance for a compromised key starts with revoking it, then creating a replacement, updating services, and reviewing the account for unapproved access. Where many systems depend on a key, creating the replacement first avoids a monitoring gap, but the old key should not stay alive longer than the changeover takes.

```steps
title: "Rotate keys without losing monitoring"
items:
  - title: "Create replacement keys first"
    body: "In Organization Settings, create new API keys and application keys with only the permissions each job needs. Give application keys to service accounts rather than people where possible."
  - title: "Move services over, then revoke the old keys"
    body: "Update servers, scripts and integrations to the new keys, confirm data is flowing, then revoke every old API key and application key the intruder could have viewed."
  - title: "Review the account for unapproved access"
    body: "Check for recently added users, new resources, role or permission changes, and requests made with the affected keys. Datadog lists each of these checks in its key guidance."
  - title: "Turn on One-Time Read for application keys"
    body: "One-Time Read mode shows an application key secret only at creation, so it cannot be read back later. Organizations created after 20 August 2025 have it by default; older ones can enable it in Organization Settings."
  - title: "Ask your partner if Datadog manages your account"
    body: "Businesses whose Datadog account is run by a reseller or integration partner should ask that partner directly whether it received the 30 December notice and whether keys have been rotated."
```

## A familiar entry point

This is not the first Datadog incident to start with an employee account. In a quarterly filing with the US Securities and Exchange Commission, Datadog described notifying customers in April 2025 after an unauthorized party reached a number of its source code repositories using compromised employee credentials, and warned that exposed source code could make later attacks easier. The company has not linked that incident to this one, and there is no public evidence connecting them.

The pattern still matters for every company that stores customer keys. A partner application key kept in an internal system turns one leaked employee login into access to other companies' accounts. Scoping keys narrowly, keeping their secrets unreadable after creation, and alerting when a key is viewed from an unusual place are the controls that keep a single credential leak from becoming a multi-company breach.

```faq
items:
  - summary: "Were ordinary Datadog customers affected?"
    body: "Datadog says no. It notified a small number of partners about some Partner Network accounts and says other systems and customers were not affected."
  - summary: "What data did the intruder access?"
    body: "According to the partner notice described by Reuters, the intruder accessed API keys, organization settings, and the names and email addresses of the partner's users, using a stored application key."
  - summary: "Did the intruder change anything?"
    body: "Datadog says it found no evidence of changes to any accounts, cut off the access, and blocked the internet addresses used in the attack."
  - summary: "Should Datadog users rotate keys anyway?"
    body: "Only partners who received the notice have a confirmed reason. Any organization can still reduce risk by enabling One-Time Read mode, scoping application keys narrowly, and deleting keys nobody can explain."
```
