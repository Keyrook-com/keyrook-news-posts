---
title: "Inception claims Costco leak: 134,208 member emails allegedly exposed"
summary: "Inception claims it leaked about 38 GB of Costco data on Dec 1, 2026, including 134,208 member emails — an unverified claim Costco has not confirmed."
date: "2026-12-02T11:55:00Z"
section: "breach-watch"
tags: [costco, ransomware, data-breach, membership]
layout: standard
accent: yellow
kicker: "Unverified claim"
points:
  - "Inception claims about 38 GB across 4,916 files, marked as leaked with an expired deadline."
  - "The alleged haul includes 134,208 member emails, pharmacy-linked records and employee identities."
  - "Costco has not confirmed any incident, and the claim remains unverified."
  - "Members should ignore payment links in Costco-themed emails and go to costco.com directly."
affects:
  - { name: "Costco" }
sources:
  - url: "https://www.ransomware.live/id/Q29zdGNvIFdob2xlc2FsZSBDb3Jwb3JhdGlvbkBJbmNlcHRpb24"
    title: "Ransomware.live - Victim: Costco Wholesale Corporation"
    publisher: "Ransomware.live"
  - url: "https://malware.news/t/inception-ransomware-targets-costco-wholesale-corporation/127810"
    title: "Inception Ransomware Targets Costco Wholesale Corporation"
    publisher: "Malware News"
  - url: "https://www.hallattorneys.com/investigations/costco"
    title: "Costco Member Data Breach Investigation"
    publisher: "Hall Attorneys"
related: ["security"]
---

A ransomware group calling itself Inception has added Costco Wholesale Corporation to its leak site, claiming it stole member, pharmacy and employee data and has already published it. Costco has not said publicly that any incident took place, and nothing in the claim has been confirmed.

```stats
items:
  - value: "~38 GB"
    label: "Data allegedly leaked"
    note: "Across 4,916 files"
  - value: "134,208"
    label: "Member emails claimed"
    note: "Unique addresses with sign-in telemetry"
  - value: "Dec 1"
    label: "Tracker discovery"
    note: "Logged Dec 1, 2026"
  - value: "Expired"
    label: "Claimed deadline"
    note: "Status shown as leaked"
```

```callout
tone: yellow
title: "Unverified claim — treat with caution"
icon: warning
body: |
  This is an allegation from a ransomware group, reported through a leak-site listing and screenshots. Costco has not confirmed a breach, no independent outlet has verified the data, and trackers describe Inception as an emerging group whose claims deserve caution.
```

## What the group claims

The listing describes the haul as Costco member and customer personal information drawn from compromised Google Drive data. Alongside the 134,208 email addresses and their sign-in activity, the group claims pharmacy-linked recipient records, employee identities and secrets tied to authentication infrastructure. The group presented the files as download archives dated November 30.

The timing is ambiguous: screenshots of the listing circulated on November 30, while Ransomware.live logged its discovery on December 1 at 03:23 UTC. The listing may have appeared earlier than trackers recorded it, and the date of any underlying incident — if one happened at all — remains unknown.

## Why the alleged data would matter

Email addresses tied to Costco accounts, paired with sign-in activity, would let scammers send convincing messages about memberships, renewals, orders or rewards, and could support account takeover attempts. Records linking people to Costco pharmacy services could reveal prescription habits — health-related information many consider private, and useful material for pharmacy or insurance themed scams. Employee identity records and authentication secrets raise a separate concern: phishing aimed at staff and impersonation.

Inception has been active only since mid-November, yet it has already listed Walmart, GoDaddy, Paramount and McDonald's. A fast-growing list of big names cuts both ways: the group may be ambitious, and its claims may be inflated.

## What Costco members should do now

```steps
title: "What Costco members should do now"
items:
  - title: "Ignore payment links in Costco-themed emails"
    body: "Treat any membership, renewal, reward or pharmacy message that asks you to click a link, sign in or pay as suspect. Go to costco.com directly instead."
  - title: "Change the Costco password"
    body: "Pick a fresh password for the Costco account, and change it anywhere else the same password was reused."
  - title: "Turn on extra sign-in protection"
    body: "Enable two-factor authentication on the Costco account where available, and check the account for orders or changes that look unfamiliar."
  - title: "Watch for pharmacy-themed scams"
    body: "Be wary of messages about prescriptions or insurance that use personal details to sound genuine. Contact the pharmacy through official channels before acting."
```

Until Costco speaks or independent evidence emerges, the sensible reading stays narrow: a group says it has Costco data, so members should harden accounts and distrust unexpected Costco messages.
