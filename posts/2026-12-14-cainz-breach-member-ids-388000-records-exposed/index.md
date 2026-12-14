---
title: "CAINZ breach widens to 388,135 member records, mostly IDs only"
summary: "CAINZ said on 13 December 2026 that attackers also reached its member system, putting 388,135 records at risk, almost all of them member IDs with no passwords or card data."
date: 2026-12-14T00:58:00Z
section: breach-watch
tags: [data-breach, phishing, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "A second CAINZ notice on 13 December 2026 covers 388,135 member-system records accessed on 6 to 8 December."
  - "Almost all records held a member ID only; 472 added point history and 16 held contact or profile fields."
  - "CAINZ says login passwords and credit card details were not leaked, and no misuse is confirmed so far."
  - "Watch for breach-themed phishing, and reach CAINZ through its official site or app rather than message links."
affects:
  - name: "CAINZ"
image:
  file: "cainz-store-yoshikawa-saitama.webp"
  alt: "A CAINZ home centre store in Yoshikawa, Saitama, under a clear blue sky"
  caption: "A CAINZ store in Yoshikawa, Saitama. Image: Souka Kinmei, CC BY 4.0, via Wikimedia Commons"
sources:
  - url: https://skylancesecurity.com/briefings/global-2026-12-10-cainz-reform-data-breach
    title: "CAINZ: Second official notice confirms unauthorized access to member management system affecting over 388,000 records"
    publisher: "Skylance Security"
  - url: https://mamoruhacker.com/en/incidents/4243/
    title: "Cainz unauthorized access and possible data leak (Dec 2026)"
    publisher: "MamoruHacker"
related: [security]
---

Japanese home centre chain CAINZ has widened its December breach disclosure. In a second official notice on **13 December 2026**, the company said the system that manages member information was also accessed without authorisation, beyond the CAINZ Reform renovation site named in its first notice three days earlier. The new notice puts **388,135 records** at risk, but the contents are far thinner than the headline number suggests.

```chart
type: hbar
title: "What the 388,135 member-system records held"
unit: records
source: "CAINZ notice of 13 December 2026"
labels: [Member ID only, ID and points, Contact fields]
series:
  - name: Records
    values: [387647, 472, 16]
```

## What the second notice actually says

CAINZ said investigators determined on 11 December that the member system was accessed between **6 and 8 December**. The records break down into three groups:

- **387,647 records** containing a CAINZ member ID and nothing else.
- **472 records** containing a member ID and point history.
- **16 records** containing one or more of member ID, point history, email address, name, home address or phone number.

CAINZ said credit card details and login passwords were not leaked, and that no impersonation or other misuse has been confirmed so far. The company assessed that the member-system intrusion was very likely carried out by the same attacker behind the first incident, targeting system weaknesses from inside or outside Japan. The exact weakness has not been disclosed.

That distinction between the three groups is the whole story for members. A member ID on its own does not open an account, and CAINZ says passwords were not taken. The 16 people whose contact or profile fields may have been exposed face a different risk: messages or calls that quote real details to look like CAINZ.

## How this connects to the first notice

The first CAINZ notice, on 10 December, covered the CAINZ Reform renovation site, accessed between 5 and 7 December, with 17,127 customer records potentially exposed and the site shut down on 7 December. The member system is a separate system, reached in an overlapping window. Together the two notices describe one campaign against two customer-facing systems in the same week, which is why the second notice matters even though most of its records are IDs alone.

CAINZ said it filed follow-up reports with Japan's Personal Information Protection Commission and related authorities, published advisories on its corporate website, online store and mobile app, and began system changes and stronger monitoring. Affected customers with a registered email address are being notified by email, and those without one are to be contacted by direct mail and similar channels in sequence.

## What members should do

```steps
title: "Sensible steps for CAINZ members"
items:
  - title: "Read the notice, distrust the link"
    body: "A genuine notification may arrive by email or post. Check the details through the official CAINZ site or app instead of tapping links in a message."
  - title: "Watch points and account activity"
    body: "Members with point history in the data should check balances and recent activity, and report anything unrecognised to CAINZ."
  - title: "Be wary of breach-themed contact"
    body: "Attackers use breach news as a lure. CAINZ has said passwords and card details were not leaked, so a request for either is a warning sign."
  - title: "Keep the letter or email"
    body: "The notification states which group a member falls into. Keep it until CAINZ publishes the final investigation result."
```

## What remains unknown

CAINZ has not named the vulnerability, explained how the attacker moved between systems, or said whether the member IDs were copied out or merely viewed. It also has not finished checking whether other services were affected. Until that work ends, the confirmed position is narrow but clear: a large count of mostly bare member IDs, a small group with contact details, and no passwords or card data in the leak.
