---
title: "Endowus client files downloaded through its security vendor"
summary: "Endowus said on 29 December 2026 that files downloaded on 24 December through vendor Nightfall held client names, emails, broker account numbers and invested amounts."
date: 2026-12-30T12:58:00Z
section: breach-watch
tags: [data-breach, privacy, phishing, api-keys]
layout: split
accent: blue
kicker: "Breach Watch"
toc: true
points:
  - "Endowus disclosed on 29 December 2026 that client files were downloaded on 24 December 2026."
  - "The downloads used access held by Nightfall, the vendor hired to spot sensitive data."
  - "Files held names, emails, residency status, broker account numbers and funding sources."
  - "No passwords or one-time codes were in the files, and accounts show no sign of access."
  - "Endowus has not said how many clients are affected. Affected clients were emailed directly."
affects:
  - name: "Endowus"
  - name: "Nightfall"
image:
  file: "endowus-client-files-nightfall-breach.webp"
  alt: "Endowus sign and phone graphic above an escalator, with people walking past"
  caption: "Image: Endowus"
sources:
  - url: https://endowus.com/important-notices/cybersecurity-incident-at-nightfall-a-third-party-vendor
    title: "Important update: Cybersecurity incident at Nightfall, a third-party vendor"
    publisher: "Endowus"
  - url: https://cpanel.mwcradio.com/news/articles/2026/dec/29/endowus-says-vendor-breach-exposed-client-data-no-sign-of-account-access/1564791/?refer-section=technology
    title: "Endowus says vendor breach exposed client data, no sign of account access"
    publisher: "Reuters"
  - url: https://horizonvision.sg/endowus-data-breach-third-party-vendor/
    title: "Endowus hit by data breach after security incident involving third-party vendor"
    publisher: "Horizon Vision"
related: [security]
---

Endowus told affected clients on 29 December 2026 that an unauthorised party had downloaded internal files holding their personal information five days earlier. The route in was not the investment app. It was the access granted to Nightfall, the data-security vendor Endowus uses to detect and protect sensitive information inside its own systems.

That twist is the story. A tool brought in to find exposed data became the path to it, and the files it could reach were detailed enough to make a convincing impersonation attempt: names, email addresses, residency status, broker account numbers, account status and the sources clients invest from.

## How the files were taken

Nightfall told Endowus on 24 December 2026 that its access had been used that day to download files from Endowus internal document storage, Reuters reported. Endowus confirmed on 28 December that some of the files contained client information, then emailed affected clients and published a notice on 29 December.

Nightfall disabled the access key used for the downloads on 24 December. Endowus has since revoked all remaining Nightfall access, reported the incident to the Monetary Authority of Singapore and the Personal Data Protection Commission, and said it is reviewing vendor access and tightening controls around internal document storage. The company also said the Nightfall incident affected several other Nightfall clients across the region, without naming them.

```timeline
title: "From download to disclosure"
items:
  - date: "24 Dec 2026"
    title: "Files downloaded"
    body: "Nightfall access is used to take files from internal document storage. The key is disabled the same day."
    tone: red
  - date: "28 Dec 2026"
    title: "Client data confirmed"
    body: "Endowus confirms some downloaded files contained client information."
    tone: yellow
  - date: "29 Dec 2026"
    title: "Clients told"
    body: "Affected clients are emailed, a public notice is published, and regulators are notified."
    tone: green
```

## What was in the files, and what was not

Client emails described in reporting listed names, email addresses, residency status, broker account numbers tied to custodian UOB Kay Hian, account status, funding sources and amounts invested or deposited. Funding sources can show whether money came from Central Provident Fund savings, Supplementary Retirement Scheme funds or cash. Reports differ on some finer points, and Endowus has not published a client count, so the full field list per person is best read from the email each affected client received.

The limits matter as much. Endowus said the files sat in internal storage separate from the app and website, that investigators found no client passwords or one-time passwords in them, and that there is no sign of access to client accounts, investments or cash. The details taken are not enough on their own to sign in, trade or withdraw, the company said.

```compare
wide: true
columns:
  - title: "In the downloaded files"
    tone: red
    icon: eye
    items:
      - "Names and email addresses"
      - "Broker account numbers"
      - "Invested or deposited amounts"
      - "Residency, funding source, account status"
  - title: "No sign of access"
    tone: green
    icon: lock
    items:
      - "Endowus app and website logins"
      - "Passwords and one-time codes"
      - "Investments and cash"
      - "Trades or withdrawals"
```

## Why this still puts clients at risk

A scammer does not need a password if a message sounds exact. A caller who knows a name, an email address, a broker account number and roughly how much was invested can pose as Endowus, UOB Kay Hian, a bank or an authority and ask for the one thing the breach did not supply: a password, a one-time code, or a transfer to a supposedly safe account.

Endowus drew that line clearly in its notice. It said it will never ask for a password or one-time passcode, never ask a client to transfer money to another account, never direct clients to a website other than its own, and never open accounts or run investment transactions outside its platform. Contact may come by phone, email, text, WhatsApp or Telegram, and a sender knowing personal details is not proof of anything.

```steps
title: "What affected clients should do"
items:
  - title: "Treat exact details as no proof"
    body: "Names, account numbers and invested amounts may already be known to a scammer. Verify through the app or website you open yourself."
  - title: "Never share codes or move money on request"
    body: "Refuse any request for a password, one-time code or transfer, whoever the caller claims to be."
  - title: "Check the account directly"
    body: "Sign in through the official app or site and review balances, trades and contact details for changes you did not make."
  - title: "Report suspicious contact"
    body: "Endowus lists (65) 3138 9167 for clients who are contacted by someone claiming to represent the firm or who notice anything unusual."
  - title: "Expect follow-up attempts"
    body: "Investment details stay persuasive for months. Keep the same checks for messages that arrive long after the headlines fade."
```

## The vendor question left open

Neither Endowus nor Nightfall has explained how Nightfall access was obtained in the first place, how many files were downloaded, or how many clients and other regional Nightfall customers are involved. Nightfall did not immediately respond to a request for comment, Reuters reported.

For clients, the immediate job is scam defence rather than account recovery, because accounts themselves show no sign of entry. For every firm that grants a security vendor broad reach into internal documents, the harder question is the one this incident raises: the access meant to protect sensitive files needs limits, monitoring and revocation as strict as the data it can see.
