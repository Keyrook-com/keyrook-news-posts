---
title: "Fnatic breach exposes 269,727 fan emails and hashed passwords"
summary: "Fnatic confirmed a breach on 11 December 2026, and Have I Been Pwned added a verified entry on 12 December covering 269,727 email addresses, with hashed passwords for some accounts."
date: 2026-12-14T00:55:00Z
section: breach-watch
tags: [data-breach, passwords, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Have I Been Pwned lists 269,727 unique email addresses in a verified Fnatic entry added on 12 December 2026."
  - "Usernames, countries, birth dates, linked social profiles and membership purchases were also in the data."
  - "Hashed passwords were included for some accounts, and Fnatic has not named the hashing method."
  - "Change the Fnatic password and every other password that matches it, starting with email and gaming accounts."
affects:
  - name: "Fnatic"
sources:
  - url: https://haveibeenpwned.com/breach/Fnatic
    title: "Fnatic Data Breach"
    publisher: "Have I Been Pwned"
  - url: https://tsnmedia.org/fnatic-fan-data-breach/
    title: "Fnatic Breach: HIBP Loads 269,727 Accounts"
    publisher: "TSN"
related: [security]
---

Fnatic fans should treat a reused Fnatic password as burned. The London esports organisation confirmed on 11 December 2026 that attackers reached some fans' personal information, and on 12 December Have I Been Pwned loaded a verified entry for the breach covering **269,727 unique email addresses**. That verified count, published a day after Fnatic's own statement, is the firmest measure of the breach so far.

```stats
wide: true
caption: "Figures from the verified Have I Been Pwned entry added on 12 December 2026"
items:
  - value: "269,727"
    label: "Unique email addresses"
    tone: red
  - value: "11 Dec"
    label: "Fnatic confirms the attack"
    tone: yellow
  - value: "12 Dec"
    label: "Verified breach entry added"
    tone: blue
```

## What was taken

Fnatic's statement named three kinds of data: usernames, email addresses and hashed passwords. The Have I Been Pwned entry lists more. Alongside usernames and email addresses it records countries, dates of birth, linked social media profiles and membership purchases, with hashed passwords present **for some accounts** rather than all of them.

That wider list matters for phishing. A message that knows a fan's username, country, birthday and what membership they bought can be made to look like a genuine Fnatic account notice, a tournament invite or a refund message. None of those details proves a sender is real.

Fnatic described the intrusion in its own words as a "sophisticated, AI-assisted cyber attack" that affected a number of its services. That description comes from the company and has not been independently verified. Fnatic said its technology team moved to secure its systems and fix the underlying weaknesses once the breach was found, and that the incident was reported to the relevant authorities. It has not said how the attackers got in, when the access began, or which authority was notified.

## Why the hashed passwords still matter

A hashed password is not the password itself, but it can be attacked offline, at the attacker's pace, without tripping any login limit. How fast that goes depends on the hashing method and how strong each password was. Fnatic has not named the method, so there is no sound basis for assuming the hashes are hard to crack. A short or reused password should be treated as known.

The risk is not limited to Fnatic accounts. Fans commonly reuse one password across email, Discord, Steam, Riot and streaming accounts. An email address plus a cracked password is enough to try those doors, and control of the email account then unlocks password resets elsewhere.

```callout
tone: yellow
title: "Check the address, then change the password"
icon: warning
body: |
  Search the email address used for Fnatic on Have I Been Pwned. Whether
  or not it appears, change the Fnatic password and every matching
  password elsewhere. Go to each site directly instead of following a
  link in a message about the breach.
```

## What to do now

```steps
title: "Lock down the accounts that share the password"
items:
  - title: "Change the email password first"
    body: "If the mailbox behind the Fnatic account used the same password, change it before anything else and turn on two-factor authentication."
  - title: "Change the Fnatic password"
    body: "Sign in through the official Fnatic site or app, set a long password used nowhere else, and review linked social accounts."
  - title: "Work through gaming and social accounts"
    body: "Change the password anywhere it was reused, especially Discord, Steam, Riot, Twitch and payment accounts, and enable two-factor authentication."
  - title: "Expect targeted phishing"
    body: "Treat messages quoting a username, birthday or membership purchase as untrusted until checked through official channels."
```

## What remains unknown

Fnatic has not published a count of affected fans, the entry point, the dates of access, or the password hashing method. It also has not said whether passwords were reset for affected accounts or whether active sessions were revoked. No claim about payment card data has been confirmed either way in the statements covered here, so card details should not be assumed safe or stolen on the basis of this breach alone.

The practical line is simple: the email list is verified, some password hashes are in the data, and the hashing strength is unknown. Changing every reused password removes most of the value of the stolen set.
