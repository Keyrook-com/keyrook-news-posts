---
title: "Jagex confirms RuneScape breach: change your password and reset MFA"
summary: "Jagex said on 28 November that unauthorised access may have exposed RuneScape players' email addresses, hashed passwords and authenticator data. Logins are back online — change your password and set up MFA again."
date: 2026-11-29T03:00:00Z
section: breach-watch
tags: [gaming, runescape, jagex, breach, passwords]
layout: standard
accent: red
kicker: "Breach Watch"
points:
  - "Jagex found unauthorised access inside some of its systems on 28 November 2026."
  - "Email addresses, hashed passwords and authenticator token information may have been reached."
  - "Jagex reset every authentication token and restored logins the same evening."
  - "Jagex has not said how many accounts are affected, and the investigation is still running."
image:
  file: "runescape-keyart.jpg"
  alt: "The RuneScape logo over a golden shield emblem against a bright fantasy landscape"
  caption: "Image: Jagex"
sources:
  - url: "https://secure.runescape.com/m=news/november-28th-downtime?oldschool=1"
    title: "November 28th Downtime"
    publisher: "Jagex"
  - url: "https://www.osrstools.net/blog/jagex-security-incident-nov-28-2026"
    title: "OSRS hacked? 28 Nov login lockdown, then breach disclosed"
    publisher: "OSRS Tools"
  - url: "https://windowsforum.com/news/jagex-login-outage-locks-runescape-and-osrs-players-out-on-november-28-2026.454438/"
    title: "Jagex Login Outage Locks RuneScape and OSRS Players Out on November 28, 2026"
    publisher: "Windows Forum"
related: [security]
---

RuneScape players spent most of 28 November locked out of their accounts. By the evening, Jagex had an explanation: someone had got into some of its systems without permission, and the studio had shut the login servers down while it dealt with the intrusion.

The company says it has contained the incident, reset every authentication token, and brought logins back. A full investigation is still under way, and Jagex says it will share more if it finds anything else that matters.

## What may have been taken

Jagex lists three kinds of account data that the intruders may have reached:

- Email addresses tied to Jagex Accounts
- Hashed passwords — scrambled so the original password cannot be read from the stored value, but still open to attack
- Authenticator token information

Its early checks found no sign that game data, payment details or other sensitive information was exposed. That is an initial finding, not a final one, and it could change as the investigation continues.

What Jagex has not said is how many accounts are affected. No number has been given, no attacker has been named, and nobody has publicly claimed the intrusion.

```timeline
title: "How 28 November unfolded"
items:
  - date: "28 Nov, around 11:00 UTC"
    title: "Logins go down"
    body: "Jagex Account logins stop working across RuneScape and Old School RuneScape. Players see launcher and login errors while the studio investigates."
  - date: "28 Nov, afternoon UTC"
    title: "Lockdown holds"
    body: "Login servers stay offline as a precaution while Jagex works out what happened inside its systems."
  - date: "28 Nov, evening UTC"
    title: "Breach disclosed, logins return"
    body: "Jagex publishes its notice, confirms unauthorised access, says it has reset all authentication tokens, and restores logins and game access."
```

## What to do now

Every RuneScape and Old School RuneScape player should treat this as a prompt to tidy up account security, whether or not their own details were reached. Jagex recommends the following, and all of it is worth doing today rather than next week.

```steps
title: "Secure your Jagex Account"
items:
  - title: "Change your password"
    body: "Sign in on the official Jagex or RuneScape website and set a new, unique password for your Jagex Account."
  - title: "Change it everywhere you reused it"
    body: "If the same password protects any other account — email, banking, another game — change those too, starting with your email."
  - title: "Set up MFA again"
    body: "Because every authentication token was reset, set up your preferred second factor again after logging in, such as an authenticator app like Google Authenticator."
  - title: "Check your email for the new code"
    body: "Your next login verification code will arrive by email at the address tied to your Jagex Account, so make sure you can still reach that inbox."
```

If you cannot log in at all, or cannot change your password or MFA settings, Jagex asks players to contact Player Support, which is prioritising login cases.

```callout
tone: red
title: "Expect phishing to follow"
icon: warning
body: |
  Breaches like this one are followed by fake "your account is locked" emails and messages, and by people posing as support staff in Discord servers and chats. Jagex will not ask for your password, and account problems should only be handled on the official Jagex or RuneScape website — never through a link in a message or a stranger offering help.
```

## Why this one stings

The timing is awkward for players. Jagex had only just made Jagex Accounts compulsory for everyone on 17 November, ending 25 years of separate username-and-email logins. That switch put every RuneScape and Old School RuneScape player behind one central account system — the same system this intrusion reached.

A hashed password is far better than a stored plain-text one, and Jagex is right to stress that the passwords were not held in readable form. But hashes can still be attacked, especially weak or reused ones, which is why the studio's advice is to change the password and reset MFA rather than wait to see whether anything comes of it.

```faq
items:
  - summary: "Does this affect Old School RuneScape too?"
    body: "Yes. Both RuneScape and Old School RuneScape use Jagex Accounts, and the login outage on 28 November hit players of both games."
  - summary: "Was my gold or my items stolen?"
    body: "Jagex's initial checks found no game information exposed. That covers characters, items and progress as far as the studio can tell so far — but the investigation is not finished."
  - summary: "Is a new password needed if the old one was strong?"
    body: "Jagex recommends changing it regardless. A strong, unique password is much harder to crack from its hash, but changing it removes the question entirely, and it costs a few minutes."
  - summary: "What if MFA was never turned on?"
    body: "Turn it on now. With email addresses and password hashes potentially in other hands, a second factor is the single most useful extra layer, and Jagex supports authenticator apps."
```

Jagex says it has strengthened its security controls since containing the incident. Players should watch the official RuneScape channels for the next update — and treat any message about the breach that does not come from Jagex itself with suspicion.
