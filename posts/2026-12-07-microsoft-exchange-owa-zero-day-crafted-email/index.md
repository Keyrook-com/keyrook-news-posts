---
title: "Exchange zero-day: a crafted email can run code in Outlook Web Access"
summary: "Microsoft said on 6 December that attackers are exploiting a flaw in Exchange Outlook Web Access: opening a crafted email can run JavaScript in the victim's session. No patch exists yet, but an emergency mitigation is available now."
date: 2026-12-07T13:00:00Z
updated: 2026-12-08T01:08:40Z
section: patch-notes
tags: [vulnerabilities, patch, microsoft]
layout: standard
accent: red
kicker: "Zero-day"
points:
  - "A crafted email can run JavaScript in a victim's Outlook Web Access session — and the attacker needs no account of their own."
  - "Microsoft says exploitation has been detected. Exchange Server Subscription Edition is affected at every update level."
  - "Exchange Online is not affected. Exchange 2016 and 2019 are out of support and will stay vulnerable."
  - "No patch yet. The fix for now is the same emergency mitigation Microsoft issued for a similar flaw in May."
  - "CISA added the flaw, CVE-2026-145693, to its exploited-vulnerabilities list on 7 December, with a 10 December deadline for federal agencies to apply the mitigation."
cves:
  - id: CVE-2026-145693
    affects: "Microsoft Exchange Server"
    cvss: 9.3
  - id: CVE-2026-42897
    affects: "Microsoft Exchange Server"
    cvss: 8.1
affects:
  - { name: Microsoft Exchange Server }
image:
  file: "microsoft-campus.jpg"
  alt: "Aerial view of the Microsoft campus in Redmond"
  caption: "Image: Atomic Taco, via Wikimedia Commons (CC BY-SA 2.0)"
sources:
  - url: https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588
    title: "Addressing the Exchange Server December 2026 vulnerability CVE-2026-145693"
    publisher: "Microsoft Exchange Team"
  - url: https://www.bleepingcomputer.com/news/security/microsoft-warns-of-exchange-server-zero-day-exploited-in-attacks/
    title: "Microsoft warns of Exchange Server zero-day exploited in attacks"
    publisher: "BleepingComputer"
  - url: https://www.securityweek.com/microsoft-warns-of-exploited-exchange-zero-day/
    title: "Microsoft warns of exploited Exchange zero-day"
    publisher: "SecurityWeek"
  - url: https://www.cisa.gov/news-events/alerts/2026/12/07/cisa-adds-one-known-exploited-vulnerability-catalog
    title: "CISA Adds One Known Exploited Vulnerability to Catalog"
    publisher: "CISA"
---

Microsoft warned on 6 December that attackers are already exploiting a flaw in Outlook Web Access, the webmail interface of on-premises Exchange Server. A single crafted email is enough: if the recipient opens it in Outlook Web Access and certain conditions are met, JavaScript runs in the browser inside the victim's session — and code running there can act as the user, reading and sending mail from the account. Microsoft has not said what the extra conditions are. SecurityWeek reports the attack needs no authentication, and the attacker needs no account on the target server.

The flaw is a cross-site scripting bug in Outlook Web Access. It is now tracked as CVE-2026-145693, scored 9.3, and CISA added it to its Known Exploited Vulnerabilities catalog on 7 December, giving federal agencies until 10 December to apply the mitigation. It affects Exchange Server Subscription Edition at every update level. Exchange Online is not affected. Exchange 2016 and 2019 are out of support and will not receive a fix, so Microsoft says they should be considered permanently vulnerable.

There is no patch yet. Microsoft says a security update for Exchange Server Subscription Edition is coming, with no date given. The protection available now is an emergency mitigation — the same one Microsoft issued in May for a similar Outlook Web Access flaw, CVE-2026-42897, which a Russia-linked group later exploited in July, according to SecurityAffairs. Servers that still have that May mitigation in place are already protected against the December flaw.

```stats
wide: true
caption: "Figures from Microsoft and secondary reports"
items:
  - value: "9.3"
    label: "CVSS score of the December flaw"
    tone: red
  - value: "0"
    label: "Patches available yet"
    tone: yellow
  - value: "5,000"
    label: "Exchange servers exposed online and still open to the May flaw"
    note: "Nearly 5,000, per Shadowserver via BleepingComputer"
    tone: blue
```

## Who is affected

```compare
wide: true
columns:
  - title: "Affected"
    tone: red
    icon: warning
    items:
      - "Exchange Server Subscription Edition, at any update level"
      - "Exchange 2016 and 2019 — out of support, permanently vulnerable"
  - title: "Not affected"
    tone: green
    icon: shield-check
    items:
      - "Exchange Online"
      - "Servers with the May emergency mitigation still in place"
```

## What Exchange admins should do now

```steps
title: "Apply the emergency mitigation"
items:
  - title: "Check whether the mitigation is in place"
    body: "Run the Exchange Health Checker script. Its report has a section on the emergency mitigation service that shows what is applied."
  - title: "Turn on the emergency mitigation service"
    body: "Servers on June 2026 builds or newer pick up the mitigation automatically once the service is enabled. The service is on by default, but check it — it cannot fetch new mitigations on builds older than June 2026."
  - title: "For servers that cannot use the automatic service"
    body: "Download the latest Exchange on-premises Mitigation Tool and apply the May flaw's mitigation from an elevated Exchange Management Shell."
  - title: "Plan the permanent fix"
    body: "Microsoft is working on a security update for Exchange Server Subscription Edition. Exchange 2016 and 2019 will not get one — those servers need migrating, not patching."
```

For servers that cannot use the automatic service, Microsoft gives this command, run per server from an elevated Exchange Management Shell:

```powershell
.\EOMT.ps1 -CVE "CVE-2026-42897"
```

```callout
tone: yellow
title: "What the mitigation breaks"
icon: warning
body: |
  The mitigation stops OWA Print Calendar from working, inline images may not show in the reading pane, and published calendars can return an error. It also does not protect sessions opened in Internet Explorer or Edge in Internet Explorer mode, because those browsers do not support the Content Security Policy the mitigation relies on.
```

## If you use Outlook Web Access

The fix sits with your organisation's Exchange administrators, not with you. Until the mitigation is in place, treat unexpected mail in webmail with extra care — especially messages that ask you to click through, or that look out of character for the sender. If you notice mail in your Sent folder that you did not send, tell your IT team at once.

## How the December flaw surfaced

```timeline
title: "How the December flaw surfaced"
items:
  - date: "May 2026"
    title: "A similar Outlook Web Access flaw is disclosed"
    body: "Microsoft ships an emergency mitigation for the May flaw. A Russia-linked group later exploits it in July, according to SecurityAffairs."
  - date: "6 Dec 2026"
    title: "Microsoft discloses the December flaw"
    body: "The Exchange team says exploitation has been detected and publishes the emergency mitigation. The flaw was reported by Gregory Lesnewich of Proofpoint."
  - date: "7 Dec 2026"
    title: "CVE record published, CISA adds it to its exploited list"
    body: "The CVE record for CVE-2026-145693 is published with a 9.3 score, and CISA adds it to the Known Exploited Vulnerabilities catalog, with a 10 December deadline for federal agencies to apply the mitigation. Microsoft says a security update for Exchange Server Subscription Edition is coming, with no date given."
```
