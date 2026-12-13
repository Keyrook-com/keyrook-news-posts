---
title: "LOT Polish Airlines breach: attackers downloaded data from claims provider"
summary: "Polish Aviation Group said on 12 December 2026 that attackers used logins taken from LOT's outside claims provider to download some airline data. How many passengers are affected is still unknown."
date: 2026-12-13T12:57:00Z
section: breach-watch
tags: [data-breach, privacy, phishing]
layout: feature
accent: red
kicker: "Confirmed breach"
toc: true
points:
  - "Polish Aviation Group confirmed the breach on 12 December 2026; the provider handles passenger claims for LOT."
  - "Attackers used login credentials obtained directly from that provider, not from LOT itself, the group said."
  - "Security systems detected the activity and blocked access, but some data had already been downloaded."
  - "No passenger count or list of data fields has been published, and the provider has not been named."
  - "Treat refund and compensation messages quoting a real claim as unverified until checked through official LOT channels."
affects:
  - { name: "LOT Polish Airlines", logo: lotpolishairlines }
  - { name: "Polish Aviation Group" }
image:
  file: "lot-polish-airlines-boeing-787.jpg"
  alt: "A LOT Polish Airlines Boeing 787 climbing away from an airport runway"
  caption: "Image: BIGFARTINGREGULUS / Wikimedia Commons (CC0)"
sources:
  - url: https://breachnews.com/breaches/lot-polish-airlines-claims-vendor-data-breach/
    title: "LOT Polish Airlines Confirms Breach at Claims Vendor"
    publisher: "BreachNews"
  - url: https://secritic.com/2026/12/12/compromised-provider-logins-lead-to-lot-polish-airlines-data-breach/
    title: "Compromised Provider Logins Lead to LOT Polish Airlines Data Breach"
    publisher: "Secritic"
related: [security]
---

Attackers broke into an outside company that handles passenger claims for LOT Polish Airlines, used login credentials taken from that provider, and downloaded some of the carrier's data before access was cut off. Polish Aviation Group, the state-owned parent of Poland's national airline, confirmed the breach on Saturday 12 December 2026.

The group was explicit about where the failure sat. The credentials came directly from the service provider, not from LOT, and the intrusion was detected by security systems that blocked access immediately. That response limited the scale, Polish Aviation Group said, but it did not prevent the download that had already happened.

```stats
wide: true
caption: "What Polish Aviation Group confirmed on 12 December 2026"
items:
  - value: "12 Dec"
    label: "Breach confirmed"
    note: "Statement from Polish Aviation Group"
  - value: "Provider"
    label: "Where logins were taken"
    note: "Outside claims handler, not LOT itself"
    tone: yellow
  - value: "Some"
    label: "Data downloaded"
    note: "Before access was blocked"
    tone: red
  - value: "Unknown"
    label: "Passengers affected"
    note: "Analysis still under way"
```

## What is known, and what is not

Asked how many people might be affected, group spokesman Bartlomiej Zdanowicz told Reuters that analyses were under way. No count has been published, and neither the group nor LOT has listed the categories of data in the downloaded files. The provider has not been named, how its credentials were obtained has not been explained, and the start of the intrusion has not been dated.

That restraint matters for passengers trying to judge their own risk. A claims system is not a booking engine or a payment page, and nothing published so far confirms that identity documents, bank details or card numbers were taken. Polish reporting says the affected information relates to passenger complaints and may include personal details. Beyond that, any specific field list would be guesswork, and passengers should not treat speculation about claim files as a confirmed inventory of what was stolen.

LOT spokesman Krzysztof Moczulski told the Polish Press Agency that the incident had been reported to the president of Poland's Personal Data Protection Office. Polish Aviation Group said its specialists had been helping LOT establish the scope of the theft and secure its infrastructure from the first hours after detection, working with state cybersecurity institutions. No disruption to flights or bookings was reported, and no group had publicly claimed the attack when the disclosure was made.

```timeline
title: "How the disclosure unfolded"
items:
  - date: "Before 12 Dec 2026"
    title: "Provider credentials compromised"
    body: "Attackers obtain login credentials directly from the outside company that handles LOT passenger claims. The method and timing have not been disclosed."
  - date: "Detection"
    title: "Access blocked after a download"
    body: "Security systems spot the unauthorised activity and cut access at once, but part of the carrier's data has already been downloaded."
  - date: "12 Dec 2026"
    title: "Polish Aviation Group confirms the breach"
    body: "The group says analysis of the affected passengers and data is under way, and LOT reports the incident to Poland's data protection authority."
```

## Separate from the other airline breaches

The disclosure landed in the same week as confirmed breaches touching Ryanair, Jet2, Virgin Atlantic and Wizz Air customers, which made the incidents easy to blur together. Polish Aviation Group stressed that the LOT case is separate. It involves a claims provider and stolen provider logins, not the APEXX payment incident behind the Ryanair, Jet2 and Virgin Atlantic figures, and LOT passengers are not part of those totals.

The shared pattern is the supplier, not the attacker. In each case, passenger records held by a company the traveller never chose became the point of exposure, while the airline's own core systems were not the entry point described.

## What LOT passengers should do now

```steps
title: "Check claim messages the safe way"
items:
  - title: "Do not trust a correct claim reference"
    body: "A refund or compensation message that quotes a real complaint proves little after a claims-system breach. Open the official LOT site or app yourself to check its status."
  - title: "Never pay or share bank details from a message"
    body: "Compensation scams ask for card numbers, bank logins or a small fee to release money. LOT does not need those details sent through a link in a text or email."
  - title: "Use contact details you find yourself"
    body: "Call LOT on a number from its official site, not a number supplied in an unexpected message about a claim."
  - title: "Report suspicious texts"
    body: "In Poland, suspicious SMS messages can be forwarded to CERT Polska at 8080. Elsewhere, report the message to the airline and delete it."
  - title: "Watch for follow-up contact"
    body: "Until LOT publishes who is affected, anyone who filed a claim should expect convincing follow-up scams and verify each one independently."
```

The unanswered questions are the size of the download and the identity of the provider whose logins opened the door. Until Polish Aviation Group publishes both, the practical position for passengers is narrow but clear: a real claim number in a message is no longer proof that LOT sent it.
