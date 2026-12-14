---
title: "Telegram Mini App phishing steals login codes from work chats"
summary: "South Korea's KISA warned on 12 December 2026 that fake Telegram Mini Apps in work group chats harvest the five-digit login code and hand accounts to attackers."
date: 2026-12-14T12:52:00Z
section: threat-brief
tags: [phishing, mfa, privacy]
layout: standard
accent: yellow
kicker: "Threat Brief"
toc: true
points:
  - "KISA warned on 12 December 2026 about fake Mini Apps spread through work Telegram group chats."
  - "The lure claims the chat room is being moved; the linked screen asks for the five-digit login code."
  - "Entering that code can hand the account over, and hijacked accounts spread the same lure onward."
  - "Korean agencies and Hanwha Aerospace issued preventive warnings; no internal breach is confirmed."
affects:
  - { name: "Telegram", logo: "telegram" }
image:
  file: "telegram-app-smartphone.jpg"
  alt: "The Telegram app icon on a smartphone home screen"
  caption: "The Telegram app on a phone screen. Image: Yuri Samoilov, CC BY 2.0, via Wikimedia Commons"
sources:
  - url: https://www.seoulz.com/news/telegram-phishing-campaign-hits-hanwha-aerospace-staff-triggers
    title: "Telegram phishing campaign hits Hanwha Aerospace staff, triggers government alerts"
    publisher: "Seoulz"
  - url: https://en.sedaily.com/business/2026/12/13/police-ministry-warn-of-telegram-phishing-posing-as-chat
    title: "Police, Ministry Warn of Telegram Phishing Posing as Chat Room Moves"
    publisher: "Seoul Economic Daily"
related: [security]
---

A message saying a work chat room is being moved is the bait in a Telegram account-takeover campaign now drawing warnings across South Korea. The Korea Internet and Security Agency, KISA, posted an advisory on **12 December 2026** about phishing links circulating in Telegram group chats used for work. On 13 December, Korean reporting described preventive alerts at Hanwha Aerospace and several government agencies after the same lure reached their staff.

This is phishing that abuses a real Telegram feature, not a flaw in Telegram itself. No agency has confirmed that its own systems were breached, and officials described the notices as preventive.

## How the takeover works

```steps
title: "The four-step chain KISA described"
items:
  - title: "The migration lure"
    body: "A message in a work group claims the chat room is being moved or shut down, with a link or Mini App button attached."
  - title: "The fake verification screen"
    body: "The link opens a counterfeit Mini App screen asking for a phone number and a verification code."
  - title: "The genuine code arrives"
    body: "Telegram sends a real five-digit login code at that moment, which makes the fake screen look like a normal sign-in step."
  - title: "The account spreads the lure"
    body: "Whoever enters the code hands over the account, and the hijacked account posts the same migration message into other chats."
```

The trick works because the code is real. Telegram sends it to authorise a new sign-in, and typing it into the attacker's screen completes that sign-in for the attacker. A login code belongs only on Telegram's own sign-in screen, never inside a Mini App, on a website, or in reply to a message.

## Why work chats are the target

Work groups carry built-in trust: a migration notice from a colleague's account looks routine, and group members follow it together. Korean police and the Ministry of the Interior and Safety sent urgent notices to employees on 12 December, and the National Security Office asked presidential office staff to clean up affected rooms. Hanwha Aerospace's security team likewise told employees to beware the messages and clear related chat rooms. The concern is less the chat itself than what a hijacked account can read, impersonate and forward next.

KISA has not published victim counts, the Mini App names, or attribution. Claims circulating in online communities about extra bot tricks remain unverified.

## What to do, by how far it went

```cards
items:
  - title: "Message received, link untouched"
    icon: shield-check
    body: "Do not open the link. Warn the group through a separate channel that the migration notice is a lure."
  - title: "Link opened, no code entered"
    icon: warning
    body: "Stop there. Do not enter a phone number, scan a QR code, or type any verification digits into the screen."
  - title: "Code already entered"
    icon: lock
    body: "Change the account password, turn on two-step verification, and end every session that is not recognised under Settings, Privacy and Security, Devices."
  - title: "Account sent the lure onward"
    icon: key
    body: "Treat the account as hijacked: secure it as above, tell contacts the message was not genuine, and report it to the workplace security desk."
```

KISA also recommends backing up important messages and files, then leaving or deleting the affected room and rebuilding it with vetted members. Two-step verification under Settings, Privacy and Security adds a password that a stolen login code alone cannot bypass, and a passkey can be added in the same menu. Checking the Devices list for unfamiliar or overseas sessions is the fastest way to see whether an account is already shared with an attacker.
