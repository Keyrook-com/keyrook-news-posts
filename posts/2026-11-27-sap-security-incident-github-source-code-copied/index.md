---
title: "SAP confirms GitHub security incident, says no customer data accessed"
summary: "SAP confirmed on 27 November that it found suspicious activity in its GitHub environment, after reports that employee tokens were stolen and source code was copied and changed. It says no customer business data was accessed."
date: 2026-11-27T12:00:00Z
section: breach-watch
tags: [sap, github, supply-chain]
points:
  - "SAP confirmed suspicious activity in its GitHub environment on 27 November."
  - "Reports say employee tokens were stolen and source code was copied and changed; SAP has not confirmed those details."
  - "SAP says it has found no evidence of access to customer business data."
  - "SAP has published no customer guidance yet, so admins should verify SAP code pulled from GitHub and rotate related tokens."
affects:
  - { name: SAP, logo: sap }
image:
  file: "sap-logo.png"
  alt: "The SAP logo"
  caption: "Image: SAP"
sources:
  - url: https://www.bleepingcomputer.com/news/security/sap-confirms-security-incident-after-suspicious-github-activity/
    title: "SAP confirms security incident after suspicious GitHub activity"
    publisher: "BleepingComputer"
  - url: https://securityaffairs.com/204121/data-breach/sap-security-incident-stolen-tokens-raise-supply-chain-concerns.html
    title: "SAP Security Incident: Stolen Tokens Raise Supply Chain Concerns"
    publisher: "Security Affairs"
  - url: https://cyberinsider.com/sap-github-security-incident/
    title: "SAP investigates security incident involving its GitHub environment"
    publisher: "Cyber Insider"
---

SAP has confirmed a security incident in the GitHub environment where much of its software is built, after the German magazine Der Spiegel reported that attackers stole employee login tokens and used them to copy and change SAP source code. The company says its investigation so far has found no sign that customer business data was touched, but it has not said which code was affected, or whether any changed code reached customers.

![The SAP logo](sap-logo.png "Image: SAP")

## What happened

Der Spiegel reported on 26 November, citing an internal SAP memo it had seen, that the company was dealing with a cyberattack tracked inside SAP under the code name "Project Granite". People inside the company told the magazine that the attackers got into SAP's GitHub setup, possibly with help from AI tools, and took authentication tokens belonging to SAP employees. Those tokens were then used to copy SAP source code from GitHub and to change some of it.

SAP confirmed the incident to BleepingComputer on 27 November. A company representative said:

> "SAP has identified suspicious activity and promptly implemented the necessary measures to protect its customers and preserve the security of its services."

> "Based on our investigation to date, we have found no evidence of unauthorized access to customer business data."

The German newspaper Handelsblatt, citing people inside SAP, reported that the company restricted access to GitHub, paused automated build and delivery work, and replaced its code-signing keys. Staff were told to check whether they needed to change their login details.

![Three steps showing what was reported at SAP: employee tokens stolen, source code copied and changed on GitHub, then SAP locks down GitHub and investigates](what-happened.png "27 Nov 2026 — SAP has not confirmed the token theft or the code changes.")

What SAP has not said matters as much as what it has. It has not confirmed that tokens were stolen or that code was copied or changed, has not named the repositories involved, has not said whether the code was public or private, and has not said how the attackers got the tokens or whether AI played any part. BleepingComputer asked SAP whether customers pulling code from its GitHub repositories or installing updates fed by them should take any action, and a spokesperson declined to share any further information.

## What this means for you

For most people, nothing changes today: SAP says no customer business data was accessed, so this is not a case of your details leaking. The risk sits one step back. SAP's software runs the finance, human resources and supply chain systems of many of the world's largest companies, and the company counts about 110,000 employees in 157 countries, 300 million subscribers and more than $40 billion in annual revenue. If changed code made its way into software customers install, the damage would spread through updates rather than through a single break-in. That is the question SAP has not yet answered: whether any altered code reached shipped software or customer builds.

Until SAP answers it, treat this as an open incident, not a closed one. The token theft, the code copying and the code changes are all reports from people inside the company, not things SAP itself has confirmed.

## What to do

SAP has published no customer guidance for this incident, so the steps below are precautions to take until it does:

1. If you administer SAP systems, or your team pulls SAP code from GitHub, check SAP's support portal and security advisories for updates before your next deployment.
2. Verify the integrity of any SAP code or updates fetched from GitHub recently — check signatures or hashes against SAP's official releases — before you deploy them.
3. Rotate any tokens or credentials your team uses with SAP GitHub repositories, and review who holds access to them.
4. Treat unexpected messages claiming to be from SAP about this incident with suspicion, and go to SAP's own site rather than following links in an email or chat message.
5. If you work at SAP or develop with its code, change your GitHub credentials now — SAP has already told its own staff to check theirs.
