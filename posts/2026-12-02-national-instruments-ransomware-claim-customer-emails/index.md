---
title: "N0n claims National Instruments theft of millions of customer records"
summary: "N0n listed National Instruments on 2 December 2026, claiming about 2.9 million customer email addresses and 183 million invoice lines; the company has not confirmed a breach."
date: "2026-12-02T11:55:00Z"
section: "breach-watch"
tags: ["ransomware", "national-instruments", "emerson", "data-breach", "phishing"]
layout: "standard"
accent: "yellow"
kicker: "Unverified claim"
points:
  - "N0n listed National Instruments on 2 December 2026, claiming millions of customer records."
  - "The alleged haul includes about 2.9 million email addresses and 183 million invoice lines."
  - "Nothing is confirmed; customers should verify payment requests through a separate channel."
affects:
  - { name: "National Instruments" }
sources:
  - url: "https://cyberthreatintelligence.net/ransomware-victim/national-instruments-corporation-n0n-2026"
    title: "National Instruments Corporation Ransomware Attack by N0n (2026)"
    publisher: "Cyber Threat Intelligence"
  - url: "https://pulse.kalir.io"
    title: "Pulse — Underground Intel"
    publisher: "Kalir"
  - url: "https://www.ransomware.live"
    title: "Ransomware.live"
    publisher: "Ransomware.live"
related: ["security"]
---

```callout
tone: yellow
title: "Unverified claim"
icon: warning
body: |
  This story rests on a leak-site listing alone. National Instruments has not confirmed a breach, and no independent check has verified the figures the group published. Treat everything below as alleged until confirmed.
```

```stats
wide: true
caption: "Figures as claimed by N0n on its leak site — all unverified"
items:
  - value: "~2.9M"
    label: "Customer email addresses claimed"
    tone: yellow
  - value: "937,508"
    label: "Account records claimed"
    tone: yellow
  - value: "183M"
    label: "Invoice line items claimed"
    tone: yellow
  - value: "2 Dec 2026"
    label: "Leak-site listing date"
    tone: neutral
```

## What the group claims

On 2 December 2026, N0n named National Instruments Corporation on its leak site, claiming customer and sales records from the United States test-and-measurement vendor, now part of Emerson. The figures attached to the claim are large: about 2.9 million customer email addresses, 937,508 account records and 183 million invoice line items.

No independent confirmation has appeared, and no samples of the alleged data have been published in reporting that would let outsiders test the claim. Leak-site listings are the group's own statements.

## Why invoice data is useful to criminals

Email addresses alone feed spam and credential stuffing. Paired with invoice line items, they become far sharper: a message can quote a real order, product and amount, then ask the recipient to approve a changed payment destination or open an attached document. Finance and procurement teams are the natural targets for that kind of lure.

National Instruments sells test equipment and software to engineering teams across manufacturing, automotive, aerospace and research, so the customer list likely reaches deep into corporate inboxes. That makes the phishing risk a workplace problem as much as a personal one.

## A group on a spree

The listing arrived on a busy day for N0n. One threat database counts 391 victims attributed to the group, and the same day's listings included American Eagle Outfitters and Autodesk. The group has named 260 victims since September 2026, and trackers placed it atop the most-active list for the past week with 102 new victims.

```steps
title: "What National Instruments customers should do now"
items:
  - title: "Warn finance and procurement teams"
    body: "Share the claim internally so anyone handling supplier payments expects invoice-themed phishing quoting real orders and amounts."
  - title: "Verify payment changes out of band"
    body: "Confirm any new bank details or payment destination through a known phone number or contact, never by replying to the message that announced the change."
  - title: "Treat invoice attachments with suspicion"
    body: "Do not open unexpected invoice files or links, even from a familiar-looking sender; check the order in the supplier portal first."
  - title: "Tighten exposed accounts"
    body: "Where an email address doubles as a login, use a fresh password and turn on two-factor authentication."
```

Customers who receive a payment-change request naming National Instruments should pause and check it through a channel the sender did not supply. A genuine supplier will accept the delay; a criminal counting on urgency will not.
