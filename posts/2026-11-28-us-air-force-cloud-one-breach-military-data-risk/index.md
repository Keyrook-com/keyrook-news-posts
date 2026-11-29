---
title: "US Air Force cloud platform breached: updates blocked, scope unknown"
summary: "Reuters reported on 27 November that hackers breached the US Air Force's Cloud One platform, blocking app updates and pausing migrations while the scope stays unknown."
date: 2026-11-28T03:00:00Z
section: breach-watch
tags: [air-force, cloud, breach, us-government, military]
layout: feature
accent: red
kicker: "Breaking"
toc: true
pointsTitle: "At a glance"
points:
  - "Hackers reached Cloud One, the Air Force's main cloud platform, Reuters reported on 27 November."
  - "Nobody has said who broke in, how far they got, or whether any data was taken."
  - "App updates on the platform are blocked and moves of office software onto it are paused."
  - "US Cyber Command has been called in to assess the damage."
affects:
  - name: "US Air Force Cloud One"
image:
  file: "air-force-emblem.png"
  alt: "The US Air Force emblem, blue wings and a star above the words U.S. Air Force"
  caption: "Image: SecurityAffairs"
sources:
  - url: https://securityaffairs.com/204136/security/air-force-cloud-one-breach-updates-blocked-migration-paused-scope-unknown.html
    title: "Air Force Cloud One Breach: Updates Blocked, Migration Paused, Scope Unknown"
    publisher: "SecurityAffairs"
  - url: https://www.engadget.com/2329586/hackers-reportedly-infiltrated-the-air-force-cloud-systems/
    title: "Hackers reportedly infiltrated the Air Force's cloud systems"
    publisher: "Engadget"
  - url: https://cyberinsider.com/us-air-force-cloud-one-cyberattack/
    title: "Hackers breach US Air Force's Cloud One platform"
    publisher: "Cyber Insider"
---

Hackers have broken into Cloud One, the cloud platform that carries much of the US Air Force's day-to-day computing, Reuters reported on 27 November, citing three people familiar with the matter. Engineers found the intrusion within the past month, during work to upgrade the platform — and almost everything else about it is still unknown.

```compare
wide: true
columns:
  - title: "What is known"
    tone: green
    icon: shield-check
    items:
      - "Intruders reached Cloud One's control plane through a software flaw, according to one source."
      - "The breach was found during a platform upgrade within the past month."
      - "Moves of office applications onto Cloud One are paused."
      - "Updates to applications already running on the platform are blocked."
      - "Some users have had administrator rights taken away."
      - "US Cyber Command has been asked to assess the damage."
  - title: "What is unknown"
    tone: red
    icon: lock
    items:
      - "Who the attackers are."
      - "How much of the platform they reached."
      - "Whether any data was taken."
      - "Which software flaw opened the door."
      - "When updates and migrations will resume."
```

## What happened

```timeline
title: "How the breach unfolded"
items:
  - date: "2017"
    title: "Cloud One launches"
    body: "The Air Force starts building a single home for its computing needs, drawing on Amazon, Microsoft, Google and Oracle clouds."
  - date: "2025"
    title: "Leidos takes over"
    body: "Leidos replaces SAIC as the platform's prime contractor."
  - date: "Within the past month"
    title: "Intrusion found during an upgrade"
    tone: yellow
    body: "Engineers find the intrusion while upgrading Cloud One. The exact date has not been made public."
  - date: "27 November 2026"
    title: "Breach reported"
    tone: red
    body: "Reuters reports the intrusion, and the disruption becomes public: migrations paused, updates blocked, admin rights revoked, Cyber Command called in."
```

One source said the attackers used a software flaw to reach the platform's control plane, the central layer that manages the cloud's main functions. The source likened it to a universal remote: with that level of access, someone could in theory see the readiness of aircraft and the flow of spare parts. There is no evidence the intruders did either of those things, or reached the systems that hold that information.

The Air Force declined to discuss the security of a specific system, saying only that it keeps taking careful steps to protect its information, systems and missions. Leidos, which took over as prime contractor from SAIC in 2025, sent questions to the Air Force, while SAIC did not respond.

## Why the stakes are high

Cloud One is one of the military's largest cloud platforms. It runs scores of applications, including ones that handle personnel records, pay, logistics and maintenance. Two of them show what is at stake. One, Cloud-Based Command and Control, joins radar feeds and other air defence material from across North America into a single picture. The other, the Theater Integrated Combat Munitions System, keeps count of bombs and missiles held at over 200 Air Force sites around the world.

None of the reporting says the intruders reached those systems. The risk is what the platform holds, not what has been shown to be taken. That distinction matters: the breach is serious because of the ground the attackers reached, while the question of what they did with that access is still open.

![A US Air Force aircraft fuselage with the words United States Air Force painted on its side](air-force-aircraft.jpg "Image: Cyber Insider")

The breach is one of several government incidents disclosed in recent weeks, including breaches at the FBI and earlier hacks affecting spy agencies. That run of incidents is part of why the Cloud One report drew fast attention, even with so much still unknown.

## What this means for you

For most readers, nothing changes directly: Cloud One is a military system, not a service the public logs into. The incident still matters, because it shows how a single cloud platform can become a single point of failure for an organisation that depends on it.

The update freeze is the clearest lesson. While fixes were blocked, staff could not install patches, and that happened just as several serious software flaws were being disclosed across the technology industry. A platform that cannot be patched on time leaves every application on it exposed for longer.

## What to do

The practical steps here are about your own accounts, not Cloud One itself — ordinary readers have no access to the platform and nothing to change on it.

```steps
title: "What to do after a breach like this"
items:
  - title: "Treat Air Force-themed messages with care"
    body: "If you serve, work with, or have family in the military, expect phishing that plays on this breach. Check unexpected messages through official channels before clicking or replying."
  - title: "Turn on multi-factor authentication"
    body: "On every government, work and personal account that offers it, especially email. A stolen password alone should not open an account."
  - title: "Use a different password for each account"
    body: "Reuse turns one breach into many. A password manager can keep them apart."
  - title: "Keep your own devices updated"
    body: "Install operating system and app updates promptly. The Cloud One freeze shows what happens when fixes cannot land."
  - title: "Follow official updates, not rumours"
    body: "If you hold a government or contractor account, follow the guidance your organisation sends rather than posts on social media."
```

![A spoken summary of what to do](summary.mp3)

```faq
items:
  - summary: "Was any data stolen?"
    body: "Nobody has confirmed that. Reuters reported that it could not confirm whether any data was taken, and the Air Force has not said."
  - summary: "What is the control plane?"
    body: "The central management layer of a cloud platform, where administrators control its main functions. One source compared access to it with holding a universal remote for the whole platform."
  - summary: "Which systems run on Cloud One?"
    body: "Scores of applications, including ones for personnel records, pay, logistics and maintenance, plus Cloud-Based Command and Control and the Theater Integrated Combat Munitions System."
```
