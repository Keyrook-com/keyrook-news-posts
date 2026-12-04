---
title: "CheckLeaked breach exposed API keys, tokens and saved searches"
summary: "CheckLeaked.cc said on 3 December 2026 that an intruder copied account data on 29-30 November, including API keys and access tokens it has since replaced. Saved searches may hold leaked passwords."
date: 2026-12-04T01:00:00Z
section: breach-watch
tags: [data-breach, api-keys, passwords]
layout: standard
accent: red
kicker: "Confirmed breach"
points:
  - "An intruder got into CheckLeaked.cc servers on 29-30 November 2026 and copied account data."
  - "Every customer API key and access token was replaced. The old ones no longer work."
  - "Saved search results can include leaked passwords, so change any password that still appears in yours."
affects:
  - { name: "CheckLeaked.cc" }
image:
  file: "checkleaked-og.png"
  alt: "CheckLeaked.cc home page banner describing its data breach search engine and leak checker"
  caption: "Image: CheckLeaked.cc"
sources:
  - url: https://checkleaked.cc/security-incident
    title: "Security incident of 30 November 2026"
    publisher: "CheckLeaked.cc"
  - url: https://theweatherreport.ai/incidents/2026-12-03-checkleaked-cc/
    title: "CheckLeaked.cc servers breached, account data and API keys exposed"
    publisher: "The Weather Report"
---

A service people use to check whether their own details have leaked has been breached itself. CheckLeaked.cc said on 3 December 2026 that an intruder got into its servers on 29 and 30 November and copied data from its databases. The company has not said how many accounts were affected.

CheckLeaked.cc sells breach lookups: type in an email, phone number or username and it reports where that detail has turned up in past leaks. It also offers a developer API, so its customers include people who build breach checks into their own tools. That makes the stolen material awkward in a specific way. Alongside emails and names, the intruder took every customer's API keys and access tokens, plus saved search results that can contain leaked passwords returned by earlier searches.

## What was taken

The copied data covers CheckLeaked.cc accounts, and not every item applies to every account:

- Who the account belongs to: the name and email on file, the plan, the language setting, and which sign-in method the account uses, plus a link to its profile picture
- The keys that let tools and scripts talk to the service: every API key and access token, all now replaced
- Purchase history: which plan was bought, what it cost, when, and the email and status attached to the order
- License keys, and a record of which account redeemed each one
- Past searches the account saved, which can contain passwords that those searches turned up in other leaks
- Items the account was watching, such as emails or domains, together with the results those watches produced
- Any LeakCheck.io key the account had stored with the service
- Session records from the last 90 days: the IP address, browser and dates of each session, with no session token that could still be used

The intruder also opened sessions in a small number of accounts. CheckLeaked.cc says it ended those sessions.

```timeline
title: "How the breach unfolded"
items:
  - date: "29 Nov 2026"
    title: "Intruder gets in"
    body: "An unauthorised person reaches CheckLeaked.cc servers through a weakness in one of its services."
  - date: "30 Nov 2026"
    title: "Data copied out"
    body: "Account data is copied from the databases. The copy also sits for about a day in an online folder reachable by link."
  - date: "3 Dec 2026"
    title: "Disclosure"
    body: "CheckLeaked.cc publishes its incident notice and reports the breach on X. The shared folder is deleted."
```

## What was not taken

The notice also sets out what the intruder did not get. Passwords do not appear in the copied account table. Nothing in the purchase history shows a card number. And in the lists of copied files the company has reviewed so far, there are no two-factor secrets. But the intruder's own notes say they kept a copy of the stolen data, so CheckLeaked.cc treats everything listed above as exposed, even though the shared folder is gone.

## What to do now

```steps
title: "If you have a CheckLeaked.cc account"
items:
  - title: "Copy your new API key"
    body: "If you use the API, MCP server, scripts or integrations, take the new key from your profile. The old one no longer works."
  - title: "Sign in again if asked"
    body: "Sessions the intruder opened have been ended, so the site may ask you to sign in again."
  - title: "Replace a saved LeakCheck.io key"
    body: "If you saved a LeakCheck.io key with CheckLeaked.cc, replace it at LeakCheck.io and save the new one with CheckLeaked.cc."
  - title: "Change passwords in your saved results"
    body: "If a password you still use appears in a saved search result or a tracked entry, change it, and change it anywhere else you used it."
  - title: "Treat unexpected mail with suspicion"
    body: "CheckLeaked.cc says it will never ask for your password or your API key. An email asking for either is not from the company."
```

CheckLeaked.cc says it has closed the way in, removed the intruder's tools it found, replaced the keys and secrets of its own services, and added constant monitoring of its servers with stricter access to them. The [incident page](https://checkleaked.cc/security-incident) carries the full list of what was copied and will be updated if the company's review changes anything.
