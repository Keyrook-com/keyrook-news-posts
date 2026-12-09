---
title: "Hackers breach US State Department payment system for embassies worldwide"
summary: "Hackers broke into SHIFTS, the State Department system that pays US embassies worldwide, about two weeks before 7 December 2026. The system is still offline, and officials have not said what data was taken."
date: 2026-12-09T00:50:00Z
section: breach-watch
tags: [data-breach, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
points:
  - "Hackers broke into SHIFTS, the payment system for US embassies worldwide, about two weeks before the breach surfaced on 7 December."
  - "The system is still offline. The exploited flaw is patched, and payments continue through a workaround."
  - "No data theft, diverted money or restoration date has been confirmed, and no one has been publicly blamed for this breach."
affects:
  - { name: US Department of State }
image:
  file: "state-department-building.jpg"
  alt: "A sign reading Department of State outside the Harry S. Truman Building in Washington"
  caption: "Image: U.S. Department of State via Wikimedia Commons"
sources:
  - url: https://kelofm.com/2026/12/07/us-state-department-payment-tool-shifts-shuts-down-after-hack-nbc-news-reports/
    title: "US State Department payment tool 'SHIFTS' breached in hack, NBC News reports"
    publisher: "Reuters"
  - url: https://www.nextgov.com/cybersecurity/2026/12/state-dept-probes-hack-unclassified-diplomat-payment-system/417630/
    title: "State Department probes hack of unclassified diplomat payment system"
    publisher: "Nextgov/FCW"
---

The US State Department shut down the payment system that keeps its embassies running after hackers broke in — and about two weeks later, the system is still offline.

SHIFTS — the Secure HTTP Internet File Transfer System — is the central hub the department uses to move money to US missions abroad. It pays for diplomats' housing, school fees for their children and salaries for diplomats and locally hired staff, and it settles invoices from foreign vendors. It also handles payments on behalf of other federal agencies, including personnel linked to intelligence and defense organizations.

NBC News first reported the breach on 7 December, citing two people familiar with the incident. A department official confirmed it the same day, telling Reuters the breach was spotted quickly and the exploited flaw had been patched. The department is still searching for other weaknesses in the system, and a workaround keeps payments moving while SHIFTS stays down.

```callout
tone: red
title: "What is still not known"
icon: warning
body: |
  Officials have not said whether any data was taken, how many people are affected, whether any money was diverted, or when SHIFTS will return. The department has also not said how the attackers got in, and no person or group has been publicly linked to this breach.
```

```stats
wide: true
caption: "The breach in figures"
items:
  - value: "2 weeks"
    label: "SHIFTS offline since the intrusion"
    tone: red
  - value: "7 Dec"
    label: "Breach first reported"
    tone: yellow
  - value: "0"
    label: "Confirmed cases of stolen data or diverted funds"
    tone: green
```

## Why it matters

The risk goes beyond money. SHIFTS holds account lists and payment records for people working abroad, including staff linked to intelligence and defense agencies. Sources familiar with the incident told NBC News that if attackers obtained those lists, the names, locations and payment patterns in them could help identify US intelligence operations overseas. Personnel data in the system could also expose overseas staff to scams and fraud.

The intrusion is the latest in a run of recently disclosed incidents at US federal agencies, including the CIA, the FBI and the Agriculture and Treasury departments. The New York Times reported that China-linked hackers were the likely culprits behind that wider wave — but that attribution covers the wave, not this breach. No one has been publicly linked to the SHIFTS intrusion.

The department has been hit before: in 2023, China-linked hackers exploited a flaw in Microsoft systems to read the email of senior officials.

```timeline
title: "How the incident unfolded"
items:
  - date: "Late Nov 2026"
    title: "Intrusion takes place"
    body: "Hackers break into SHIFTS, about two weeks before the breach is reported."
  - date: "7 Dec 2026"
    title: "Breach reported and confirmed"
    body: "NBC News reports the intrusion, citing two people familiar with it. The State Department confirms it the same day and says the exploited flaw is patched."
  - date: "8 Dec 2026"
    title: "System still offline"
    body: "SHIFTS remains down while officials search for other weaknesses. Payments continue through a workaround."
```

## What to watch for

```steps
title: "If you are paid through SHIFTS"
items:
  - title: "Expect manual processing"
    body: "Payments are moving through a workaround while the system stays offline, so allow extra time and check that expected payments arrive."
  - title: "Verify payment changes through a known contact"
    body: "Confirm any request to change bank details through a contact you already trust — never through a link in an email or message."
  - title: "Treat unexpected payment messages with suspicion"
    body: "Personal details from the system could be used to craft convincing fraud attempts aimed at overseas staff. Question urgent requests for money or credentials."
```

```faq
items:
  - summary: "Was classified information involved?"
    body: "No. The department says SHIFTS does not process classified information."
  - summary: "Are embassy staff still being paid?"
    body: "Yes, through a workaround, according to the department — though the system itself remains offline."
  - summary: "Has anyone been blamed for the breach?"
    body: "No. No person or group has been publicly linked to the SHIFTS intrusion."
```
