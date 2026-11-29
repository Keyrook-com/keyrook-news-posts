---
title: "1Password breach took customer names and emails — your vaults are safe"
summary: "1Password said on 25 November that an attacker who got into an employee's GitHub account on 19 November copied names and sign-in emails for some customers. Vaults, passwords and Secret Keys were not touched."
date: "2026-11-25T20:30:00Z"
section: "breach-watch"
tags: ["password-manager", "data-breach", "phishing"]
points:
  - "An attacker got into an employee's corporate GitHub account on 19 November and pushed malicious code to 1Password's backend services."
  - "Names and sign-in email addresses were copied for some customers, along with account IDs and sign-in times."
  - "Vaults, account passwords and Secret Keys were not touched — 1Password says it does not store them."
  - "Watch for phishing: fake 1Password emails, texts and calls are the real risk now."
affects:
  - { name: "1Password", logo: "1password" }
image:
  file: "main.webp"
  alt: "Chain links and a check mark on 1Password's blue background"
  caption: "1Password's own illustration for its incident update. Image: 1Password"
sources:
  - { title: "Update on a security incident involving 1Password's backend systems.", publisher: "1Password", url: "https://1password.com/blog/update-on-nov-2026-security-incident" }
  - { title: "1Password said hackers broke into its internal systems, but customer passwords are safe", publisher: "TechCrunch", url: "https://techcrunch.com/2026/11/25/1password-said-hackers-broke-into-its-internal-systems-but-customer-passwords-are-safe/" }
---

1Password, the password manager used by millions of people and more than 200,000 businesses, has confirmed that an attacker broke into its internal systems and copied customer account records. The company says your vaults were never reached — but your name and sign-in email may now be in the attacker's hands, so expect phishing attempts that trade on this breach.

![Chain links and a check mark on 1Password's blue background](main.webp "1Password's own illustration for its incident update. Image: 1Password")

## What happened

1Password began investigating on 19 November 2026, after spotting signs that an attacker had reached an employee's corporate GitHub account. GitHub is where the company keeps its source code. The attacker used that access to push malicious code to 1Password's backend services, and that code downloaded administrative records about customers.

The company published its account of the incident on 25 November. It says the attacker copied records for a subset of customers — it has not said how many. The records hold names and the email addresses people use to sign in, account and user identifiers, and the dates accounts were created and last signed into. They also hold public keys, Secure Remote Password protocol parameters, tokens carried in some emailed invitation and account-recovery links, and other internal metadata that 1Password describes as non-secret.

The attacker also copied source code from private repositories and reached the company's system for building and shipping its software. 1Password says the source code holds no customer secrets, and that it has rotated or revoked every internal credential that may have been exposed.

How the attacker got into the employee's GitHub account has not been explained. 1Password has not said whether it will notify every customer whose records were copied, or whether the attacker made any demands.

## What this means for you

The good news is the part that matters most: your vaults were not touched. 1Password stores vault contents encrypted with keys only you hold — your account password and your Secret Key — and the company says it does not store either of them, so an attacker inside its servers cannot read your passwords.

The bad news is the part the attacker did take. A name and a sign-in email address are exactly what a phishing email needs to look convincing. Expect messages that pretend to be 1Password — fake invitations, fake account-recovery requests, fake security alerts — and expect them to be better targeted than usual, because the sender knows you are a 1Password customer and knows the email address you sign in with.

The tokens in the copied records cannot open an account on their own. Each one also needs a sign-in through the company's single sign-on, or a code sent to the account's registered email address. 1Password has lengthened those codes from six digits to ten letters and numbers as a precaution, and says it has found no sign of anyone's account being taken over with an exposed token. A small number of people whose accounts were in that state have been told directly.

Your apps and browser extensions are unaffected, and the company says its services are running normally. You do not need to change your account password or your Secret Key.

## What to do

![If you use 1Password, do this now](steps.png "Four steps to stay safe after the 1Password breach")

1. Do not click links in unexpected emails or texts that mention 1Password, invitations or account recovery. Open the app instead, or type the address yourself.
2. Only enter your account password or Secret Key in the official 1Password app, or on the official website that you opened yourself. 1Password says it will never ask for them by email, text or call.
3. Treat any invitation or account-recovery message you did not start as suspicious — even if it uses your real name and email address.
4. If something looks wrong, tell 1Password support from inside the app or through its official website, and delete the suspicious message.

![A spoken summary of what to do](summary.mp3)
