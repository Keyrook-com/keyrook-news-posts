---
title: "pCloud Pass update: hackers could reach encrypted copies of user vaults"
summary: "pCloud said on 30 November that attackers could access fully encrypted copies of Pass vault data, reversing its 27 November assurance that vaults were untouched."
date: 2026-12-01T05:30:00Z
section: breach-watch
tags: [password-managers, pcloud, data-breach]
layout: standard
accent: red
kicker: "Update"
points:
  - "pCloud now says attackers could access email addresses and fully encrypted copies of Pass vault data."
  - "That reverses its first account on 27 November, which said vault contents had not been touched."
  - "Master Passwords were not exposed, pCloud says, and its cloud storage service was not affected."
affects:
  - name: "pCloud Pass"
image:
  file: "pcloud-logo.png"
  alt: "The pCloud logo"
  caption: "Image: pCloud"
sources:
  - url: https://www.securityweek.com/pcloud-says-hackers-accessed-encrypted-password-manager-data/
    title: "pCloud Says Hackers Accessed Encrypted Password Manager Data"
    publisher: "SecurityWeek"
  - url: https://thehackernews.com/2026/11/pcloud-password-manager-hit-by-cyber.html
    title: "pCloud Password Manager Hit by Cyber Attack Involving Email Address Exposure and Login Attempts"
    publisher: "The Hacker News"
  - url: https://smtpedia.com/pcloud-pass-attack-user-email-addresses-login-attempts/
    title: "pCloud Pass Attack Exposes Some User Email Addresses and Triggers Login Attempts"
    publisher: "SMTPedia"
---

pCloud has changed its account of the attack on its password manager. In a follow-up notice to users on 30 November, the company said attackers could reach email addresses and fully encrypted copies of pCloud Pass vault data — a step beyond its first statement, which said vault contents had not been touched.

That shift matters because the first version of events shaped what users did next. People who read the original assurance had reason to think their stored passwords were out of reach. The revised notice says the encrypted vaults themselves were within the attackers' reach, even though the contents inside them remain locked without each user's Master Password.

## What pCloud first said, and what it says now

```compare
wide: true
columns:
  - title: "27 November: first account"
    tone: neutral
    items:
      - "A small number of user email addresses were exposed"
      - "Login attempts were made against those accounts"
      - "Vault contents were not affected"
  - title: "30 November: follow-up notice"
    tone: red
    items:
      - "Attackers could access fully encrypted copies of vault data"
      - "Email addresses were also within reach"
      - "Master Passwords were not exposed"
```

## How the attack surfaced

The incident came to light when Pass users began receiving email alerts that a new device had signed in to their accounts. The device was named "pd", and in the cases users reported it connected from addresses inside pCloud's own infrastructure in Luxembourg — even for people who had two-factor authentication turned on. Some users also noted that the alerts offered a settings link pointing at what looked like an internal test environment that did not load.

pCloud replied on the Reddit threads where users were comparing notes, confirming an attack it said had been contained quickly, and saying a small number of email addresses had been exposed. The Hacker News reported that confirmation on 28 November. The follow-up notice on 30 November, reported by SecurityWeek, added the encrypted vault copies to the picture.

## The encryption still stands — with a catch

pCloud's position is that the vault data stays unreadable without each user's Master Password, which it says was not compromised. Pass encrypts passwords, notes and card details on the user's own device, so a copy of the encrypted vault is not the same as a list of readable passwords.

The catch is time. If attackers kept encrypted copies, a Master Password that is short, predictable or reused elsewhere could be guessed offline at leisure, with no further contact with pCloud's systems. And the exposed email addresses hand attackers a ready-made audience for phishing: fake security alerts that copy the real ones and ask for a Master Password or recovery words. pCloud itself has warned users to watch for messages impersonating the company.

## What pCloud has not said

Three questions remain open. The company has not said whether the vaults were actually downloaded or only reachable, how many users are affected, or how the attackers got in — or when the intrusion began. Only pCloud Pass was affected, the company says; its cloud storage services were not. It has not said when it will publish a fuller account.

```callout
tone: red
title: "Change your Master Password now"
icon: key
body: |
  Open the Pass app or the pCloud website directly — never through a link in an email — and set a long Master Password you use nowhere else. It is the one thing standing between an encrypted copy of your vault and readable passwords.
```

## If you use pCloud Pass

```steps
title: "What to do now"
items:
  - title: "Change your Master Password"
    body: "Set a long, unique password inside the Pass app or on the pCloud site itself, above all if the old one was short or reused elsewhere."
  - title: "Turn on two-factor authentication"
    body: "Check it is on for Pass, and for the important accounts stored inside it as well."
  - title: "Review connected devices"
    body: "Remove any device you do not recognise, including one named 'pd'."
  - title: "Rotate the logins that matter most"
    body: "Start with email, banking and cloud accounts stored in the vault, above all if your old Master Password was weak or reused."
  - title: "Treat security emails with suspicion"
    body: "pCloud never asks for a Master Password or recovery words by email, phone or chat. Verify any alert by opening the app or site yourself."
```

This is the third password manager incident reported in November, after mSecure and 1Password — a reminder that the services holding the keys to everything else have become targets in their own right.
