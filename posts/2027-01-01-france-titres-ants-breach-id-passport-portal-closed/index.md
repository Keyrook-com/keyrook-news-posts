---
title: "France Titres breach closes ID and passport portal"
summary: "France confirmed on 31 December 2026 that personal data at France Titres, formerly ANTS, appears compromised and closed its ID and passport portal."
date: 2027-01-01T12:58:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "France's Interior Ministry confirmed a data compromise at France Titres on 31 December 2026."
  - "The agency runs online applications for identity cards, passports and driving licences."
  - "All online services were suspended while technical securing work is carried out."
  - "Officials have not published how many people are affected or which data fields are involved."
  - "A hacker claim of 120.4 million rows and 70,000 ID scans remains unverified by the government."
  - "Users need take no action yet, but should distrust messages claiming to come from France Titres."
affects:
  - name: "France Titres (ANTS)"
image:
  file: "france-identity-card-specimen.jpg"
  alt: "Specimen French national identity card with fictional holder details"
  caption: "Image: Wikimedia Commons"
sources:
  - url: https://www.interieur.gouv.fr/actualites/communiques-de-presse/france-titres-suspension-temporaire-du-site-des-services-en-ligne-a-suite-dun-incident-de-securite
    title: "France Titres - Suspension temporaire du site des services en ligne a la suite d'un incident de securite"
    publisher: "Ministere de l'Interieur"
  - url: https://www.selectronic.fr/web/france-titres-vol-donnees-confirme/
    title: "France Titres: l'Interieur confirme un vol de donnees"
    publisher: "Selectronic"
related: [security]
---

France has shut down the online portal where residents apply for identity cards, passports and driving licences after confirming that personal data there appears to have been compromised. The Interior Ministry said on 31 December 2026 that a data compromise had been established late that morning at France Titres, the agency formerly known as ANTS, and that checks were still under way.

The agency first became aware of a security incident on Wednesday 30 December. By the next day, every service on its website had been made unavailable as a precaution while technical work to secure the systems goes ahead. The portal was still showing a temporary unavailability notice on 1 January 2027, and the ministry has given no reopening date.

```stats
wide: true
caption: "What officials confirmed on 31 December 2026"
items:
  - value: "30 Dec 2026"
    label: "Incident became known"
    note: "France Titres began investigating"
    tone: yellow
  - value: "31 Dec 2026"
    label: "Compromise established"
    note: "Personal data appears affected"
    tone: red
  - value: "All services"
    label: "Portal suspended"
    note: "No reopening date announced"
    tone: red
```

## A fast-changing official account

The public story shifted within hours. On the morning of 31 December, Interior Minister Laurent Nunez told BFMTV there had been an intrusion into the driving licence application system but that no data had been taken. Later that day, the ministry's written statement said a compromise of personal data from the online services appeared to have happened. The minister's team then explained that no leak had been established at the time he spoke.

That sequence matters for anyone who heard the first version and stopped listening. The later, written position is the one to act on: personal data appears compromised, the full scope is not yet known, and the investigation is meant to pin down both the origin of the incident and its size.

## What is confirmed, and what is only claimed

Officials have not published a number of affected people or a list of the data categories involved. France's national cybersecurity agency, ANSSI, has been alerted, and France Titres is to refer the matter to the Paris public prosecutor so a criminal investigation can open. Once the compromise is formally qualified, the ministry says the usual procedure follows: notification to the data protection authority, CNIL, and notice to the users concerned.

Separate from that confirmed core sits a much larger claim. A hacker advertising data for sale said the haul covered 45 gigabytes across 18 database tables, about 120.4 million rows, plus roughly 70,000 scans of identity cards and passports. Those figures have not been verified by the government, and a row count is not a count of people: one applicant can generate many rows across tables. Reporting on a sample attributed to the claim described real-looking identity document copies, which is reason to take the risk seriously without treating the headline totals as fact.

```compare
wide: true
columns:
  - title: "Confirmed by officials"
    tone: red
    icon: warning
    items:
      - "An incident became known on 30 December 2026"
      - "Personal data appears compromised"
      - "All online services suspended as a precaution"
      - "ANSSI alerted; prosecutor referral planned"
  - title: "Claimed, not verified"
    tone: yellow
    icon: info
    items:
      - "45 gigabytes across 18 tables"
      - "About 120.4 million database rows"
      - "Roughly 70,000 identity document scans"
      - "Millions of licence applications and records"
```

## Why identity data is hard to undo

A stolen password can be changed. A scan of an identity card or passport, a date of birth and a home address cannot. Data of that kind feeds impersonation: opening accounts, passing identity checks, or crafting messages that quote real application details to look official. That is why the ministry's immediate advice focuses on messages rather than passwords.

This is also the second such incident at the agency in a year. An earlier breach in April 2026 was reported to involve data linked to roughly 12 million accounts. A repeat at the same portal raises a harder question than any single intrusion: what changed after April, and why was the same kind of data reachable again in December?

## What residents should do

The ministry says no action is expected from users for now. It asks people to be especially careful with suspicious texts, calls and messages that appear to come from France Titres, and reminds readers that selling or distributing data presented as belonging to the agency is illegal.

```steps
title: "While the portal is closed"
items:
  - title: "Treat unexpected France Titres messages as suspect"
    body: "With the real portal offline, any text or message urging an urgent application, payment or document upload is a trap. Do not follow its links or reply with documents."
  - title: "Go to official channels yourself"
    body: "Type government addresses by hand or use bookmarks you already trust, rather than links in a message. Wait for the ministry to announce the portal's return."
  - title: "Watch for impersonation using real details"
    body: "Be wary of callers or messages that quote your name, birth date or application history to sound legitimate. Hang up and contact the organization through a number you find yourself."
  - title: "Keep records of anything odd"
    body: "Save suspicious messages with dates and sender details. If your data is later confirmed in the breach, that record helps any complaint to CNIL or the police."
  - title: "Wait for the official notice"
    body: "The ministry says affected users and CNIL will be informed once the compromise is qualified. That notice, not a hacker's advert, will say whose data was involved."
```

Until that notice arrives, the honest summary is short: France has confirmed a compromise at the heart of its identity document system, closed the portal, and not yet said how many people are affected. The unverified claims point to identity scans, the one category residents cannot replace. Anyone who applied through France Titres should assume messages quoting their details may be fake until officials publish the real scope.

```faq
items:
  - summary: "Which services are affected?"
    body: "All online services on the France Titres website were suspended on 31 December 2026, covering identity card, passport and driving licence applications. No reopening date has been announced."
  - summary: "How many people had data compromised?"
    body: "Officials have not published a figure. The claim of 120.4 million rows comes from a hacker and counts database rows, not people, and the government has not verified it."
  - summary: "Do residents need to do anything now?"
    body: "The Interior Ministry says no action is expected yet. It advises caution with suspicious texts, calls and messages appearing to come from France Titres."
  - summary: "Has this happened before?"
    body: "Yes. The agency was hit in April 2026 in an incident reported to involve data linked to roughly 12 million accounts, making the December compromise the second in a year."
```
