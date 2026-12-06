---
title: "Mixpanel breach: attackers got in through a third-party software flaw"
summary: "Mixpanel disclosed on 4 December that attackers reached a subset of customers through a flaw in third-party open-source software, and has revoked OAuth access and project API secrets."
date: 2026-12-06T01:00:00Z
section: breach-watch
tags: [data-breach, api-keys, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
pointsTitle: "At a glance"
points:
  - "Attackers used a flaw in third-party, open-source software in Mixpanel's web application to reach a subset of customers."
  - "Mixpanel patched the flaw, blocked the attackers, signed out every user and rotated internal credentials."
  - "Project API secrets no longer work on the export and query APIs, service accounts only, and OAuth access for third-party apps was revoked."
  - "Mixpanel has not named the software, the flaw, how many customers were hit, or what data was exposed."
affects:
  - { name: "Mixpanel", logo: "mixpanel" }
image:
  file: "mixpanel-logo.png"
  alt: "The Mixpanel logo in purple"
  caption: "Image: Mixpanel"
sources:
  - url: "https://trust.mixpanel.com/updates"
    title: "Security Updates"
    publisher: "Mixpanel Trust Center"
  - url: "https://www.bleepingcomputer.com/news/security/mixpanel-discloses-new-security-breach-impacting-customers/"
    title: "Mixpanel discloses new security breach impacting customers"
    publisher: "BleepingComputer"
  - url: "https://gazewire.com/technology-innovation/cybersecurity/mixpanel-discloses-second-breach-in-13-months-cites-third-party-software-flaw"
    title: "Mixpanel Breach: Third-Party Flaw Triggers API Overhaul"
    publisher: "GazeWire"
---

Mixpanel, the product analytics platform used by thousands of companies to track how people use their websites and apps, has disclosed a new security incident. In a security update published on Friday, 4 December, the company said attackers exploited a vulnerability in third-party, open-source software used by its web application and gained unauthorised access to its systems. The incident began earlier that week and affected a subset of customers.

The investigation, supported by outside cybersecurity experts, is still under way. Mixpanel said the flaw has been fixed and the attackers' access blocked. As a precaution, the company signed out all users, rotated internal credentials, and purged cached content so that any exposed data would no longer be reachable through cached copies.

The response goes further than containment. Mixpanel disabled project API secret authentication for its export and query APIs, which now accept only service accounts, and revoked access for every third-party application connected through OAuth. Any integration that relied on a project secret, or on an OAuth connection, has stopped working until its owner sets it up again.

## What is still unknown

Mixpanel has not named the software that carried the flaw, or the vulnerability itself. It has not said how many customers were affected, or what data the attackers may have seen. BleepingComputer reports that Mixpanel declined to answer those questions when asked, including whether any data was stolen.

That leaves customers in an awkward spot: they know an incident happened, and they know the company took sweeping action, but they cannot yet judge what of their own data was involved. Mixpanel says it has directly notified customers whose accounts were found to be affected. If you use Mixpanel and have heard nothing, that is not proof your data was untouched, only that Mixpanel has not linked your account to the incident so far.

```callout
tone: red
title: "Watch for phishing that rides on this breach"
icon: warning
body: |
  Mixpanel warns customers to be alert for phishing emails asking for credentials or payment. Treat any message about this incident that asks you to sign in or pay as suspect: go to Mixpanel directly instead of following a link in the message.
```

## What Mixpanel customers should do now

```steps
title: "If you run Mixpanel in your company"
items:
  - title: "Sign back in and check activity"
    body: "Mixpanel signed out all users. After signing back in, review recent account activity and data exports for anything unfamiliar."
  - title: "Move export and query integrations to service accounts"
    body: "Project API secrets no longer authenticate on the export and query APIs. Rebuild those integrations on service accounts before they fail silently."
  - title: "Reconnect only the apps you recognise"
    body: "OAuth access for third-party apps was revoked across the board. Re-authorise each connection one by one, and drop any app you no longer use."
  - title: "Rotate project API secrets"
    body: "Any project secret that touched the export or query APIs should be treated as exposed. Rotate it, and check where else it was stored or shared."
  - title: "Tell your team what changed"
    body: "Anyone who exports Mixpanel data or builds on its APIs needs to know the old secrets and connections no longer work, and why."
```

## The second breach in about a year

This is Mixpanel's second breach in roughly thirteen months. In November 2025, an SMS phishing attack led to a breach that hit several companies, including OpenAI and crypto portfolio tracker CoinTracker.

The new disclosure is more detailed about what Mixpanel did, but it repeats the same pattern on the questions that matter most to customers: which software, how many accounts, what data. Until Mixpanel names the flaw, other companies using the same open-source component cannot check whether they carry the same hole. That is the detail to watch for in the next update.
