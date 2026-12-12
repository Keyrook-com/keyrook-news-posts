---
title: "Gumtree breach copied hashed passwords, emails and phone numbers"
summary: "Gumtree confirmed on 11 December 2026 that intruders copied names, email addresses, hashed passwords and some phone numbers. No payment or bank details were involved."
date: 2026-12-12T12:56:00Z
section: breach-watch
tags: [data-breach, passwords, phishing]
layout: standard
accent: red
kicker: "Confirmed breach"
toc: true
points:
  - "Gumtree emailed affected UK users on 11 December 2026 and published an incident notice the same day."
  - "Names, email addresses and hashed account passwords were copied; some phone numbers were taken too."
  - "No financial information, payment card details or bank account numbers were copied, Gumtree says."
  - "Gumtree has not said how many accounts are affected, when the access began or how the intruder got in."
  - "Change your Gumtree password in the app or on the site directly, and anywhere else you reused it."
affects:
  - { name: "Gumtree" }
image:
  file: "london-second-hand-market.jpg"
  alt: "Second-hand goods laid out for sale at an outdoor market in London"
  caption: "Image: Acabashi / Wikimedia Commons (CC BY-SA 4.0)"
sources:
  - url: https://www.gumtree.com/info/safety/p/trust-safety/protecting-users/incident/gumtree-security-incident-december-2026/
    title: "Gumtree Security Incident: December 2026"
    publisher: "Gumtree"
  - url: https://openclassactions.com/news/data-breaches/gumtree-data-breach-december-2026.php
    title: "Gumtree Data Breach: Names, Emails, Hashed Passwords"
    publisher: "Open Class Actions"
---

Gumtree has confirmed a breach of its UK marketplace, emailing affected users on 11 December 2026 and publishing an incident notice the same day. The company says an intruder had temporary unauthorised access to part of its systems, that the access was quickly identified and stopped, and that basic account and contact details were copied before it was cut off.

The copied set is narrow but pointed: names, email addresses and account passwords stored in hashed form, plus telephone numbers for users who had added one to their profile. Gumtree says no financial information, payment card details or bank account numbers were copied, and that it does not keep card or banking information on the affected systems. It has notified the UK Information Commissioner's Office and brought in independent security specialists.

```callout
tone: yellow
title: "Hashed is not the same as safe"
icon: key
body: |
  A hash is a one-way scramble of a password, so the copied values are not readable passwords. Attackers can still guess passwords offline and check each guess against the hash, at no risk of lockout. Short, common or reused passwords fall first. Gumtree has not named its hashing method, so treat a weak Gumtree password as already known.
```

## What Gumtree has not said

The notice leaves the scale blank. Gumtree has not published how many accounts were copied, when the access began, how long it lasted, or how the intruder entered. It says users who did not receive the 11 December email are not affected, which makes that email the only reliable test of whether your account is in the set, and also makes a convincing fake of it valuable to scammers.

That is why the company's own guidance stresses the channel, not just the password change. Genuine Gumtree security notices for this incident carry no clickable password-reset or login links, the company says, and it will never ask for a password, a two-factor code or banking details. Official mail comes from gumtree.com addresses, but a sender address alone is weak proof.

```compare
wide: true
columns:
  - title: "Copied, per Gumtree"
    tone: red
    icon: warning
    items:
      - "Name"
      - "Email address"
      - "Account password in hashed form"
      - "Phone number, where one was in the profile"
  - title: "Not copied, per Gumtree"
    tone: green
    icon: shield-check
    items:
      - "Financial information"
      - "Debit or credit card details"
      - "Bank account numbers"
      - "Passwords in readable plain text"
```

## Why a classifieds account is worth taking

A marketplace account is a ready-made identity for scams. With a name, email, phone number and a working login, an attacker can post listings under an established account, message buyers and sellers who already trust it, and steer payments off the platform. The same email and password pair will also be tried against shopping, banking and email accounts, because password reuse is still common. The phone numbers widen the risk to text and call scams that quote real account details.

## What to do now

```steps
title: "Secure your Gumtree account and everything sharing its password"
items:
  - title: "Change the password through a door you chose"
    body: "Open the Gumtree app or type gumtree.com yourself. On the web, use Menu, then My Details, then Edit Password. In the app, use My Gumtree, then Account Settings, then Edit Password."
  - title: "Change every reused password"
    body: "Any account that shared your Gumtree password needs a new, unique one, starting with your email account, since email resets everything else."
  - title: "Turn on two-factor authentication where offered"
    body: "A second factor stops a cracked or reused password from opening the account on its own. Prefer an authenticator app over text codes where you have the choice."
  - title: "Check your listings and messages"
    body: "Look for listings you did not post, replies you did not send and profile changes you did not make. Report anything unfamiliar to Gumtree."
  - title: "Expect targeted scams"
    body: "Messages that know your name, phone number or listings are not proof of legitimacy. Gumtree says it will never ask for passwords, codes or banking details."
```

Gumtree still owes users three numbers: how many accounts, how long the access lasted, and how it happened. Until those arrive, the safe assumption for anyone who got the 11 December email is that their password hash is being tested and their contact details are in circulation, and the fix is a new unique password set through the app or site directly.
