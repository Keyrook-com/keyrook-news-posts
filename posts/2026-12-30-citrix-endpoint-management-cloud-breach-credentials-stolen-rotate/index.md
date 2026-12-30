---
title: "Citrix cloud breach copied customer credentials: rotate every stored secret"
summary: "Citrix said on 28 December 2026 that an attacker copied Endpoint Management cloud data on 24 December, including stored credentials. Every cloud customer should rotate secrets."
date: 2026-12-30T00:50:00Z
section: breach-watch
tags: [data-breach, vulnerabilities, passwords, api-keys]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Citrix disclosed on 28 December 2026 that its Endpoint Management cloud service was breached on 24 December."
  - "Copied data can include names, emails, mobile numbers, device location history and stored credentials."
  - "Citrix treats every stored credential and key for affected customers as exposed, encrypted values included."
  - "All cloud customers should rotate API keys, tokens, certificates and directory and policy passwords."
  - "Self-hosted XenMobile Server was not part of the data theft, but its hotfix should be installed promptly."
cves:
  - id: CVE-2026-90436
    affects: "Apache Axis 1.4 in Citrix Endpoint Management and XenMobile Server"
affects:
  - name: "Citrix Endpoint Management"
  - name: "Citrix XenMobile Server"
image:
  file: "citrix-endpoint-management-breach.jpg"
  alt: "Citrix wordmark beside a torn red incident sheet naming the Apache Axis flaw and credential rotation"
  caption: "Image: The Hacker News"
sources:
  - url: https://community.citrix.com/techzone-blogs/110_security-updates/notice-of-security-incident-citrix-endpoint-management-cloud-service-r1675/
    title: "Notice of Security Incident: Citrix Endpoint Management Cloud Service"
    publisher: "Citrix"
  - url: https://support.citrix.com/external/article/CTX697472/citrix-security-advisory-for-impact-of-c.html
    title: "Citrix Security Advisory for Impact of CVE-2026-90436 on Citrix Endpoint Management - XenMobile Server"
    publisher: "Citrix Support"
  - url: https://thehackernews.com/2026/12/citrix-says-hacker-stole-customer-data.html
    title: "Citrix Says Hacker Stole Customer Data in Endpoint Management Cloud Breach, Urges Credential Rotation"
    publisher: "The Hacker News"
related: [security]
---

Citrix said on 28 December 2026 that an intruder entered the production systems behind its Endpoint Management cloud service on 24 December and took copies of customer data. The company says it has cut off that access, moved every cloud customer onto newly built servers, replaced secrets under its own control and contacted the organisations it believes were hit.

The warning reaches further than the notified group. Citrix is asking every customer of the hosted service to replace the secrets configured inside it, because the copied material can include live credentials rather than only contact details. Organisations that have heard nothing directly should still work through the same rotation list.

```stats
wide: true
caption: "Key dates in the Citrix disclosure"
items:
  - value: "24 Dec"
    label: "Intrusion and data copying"
    note: "Christmas Eve, 2026"
    tone: red
  - value: "28 Dec"
    label: "Public disclosure by Citrix"
    note: "Four days later"
    tone: yellow
  - value: "9.8"
    label: "Reported score for the entry flaw"
    note: "CVE-2026-90436"
    tone: red
```

## How the attacker got in

Citrix attributes the entry to CVE-2026-90436, a flaw in Apache Axis 1.4, an old third-party component inside the hosted product. Taking over one cloud server gave the intruder a path to service credentials, customer databases and backup material elsewhere in the same environment.

That component had a public history before the break-in. The Hacker News reported that the flaw was disclosed on 6 November 2026, that the Axis 1.x line is end of life with no fixed release planned, and that the United States Cybersecurity and Infrastructure Security Agency added it to its Known Exploited Vulnerabilities catalog on 18 November. The cloud intrusion followed on 24 December.

Citrix says it has found no sign that another Citrix or Cloud Software Group product was entered, and it has not named a suspect group. It also has not published a count of affected organisations.

## What may have been copied

Endpoint Management is the console companies use to enrol phones, tablets and laptops and push settings to them. What an attacker could take therefore depends on what each customer had loaded into the service. Citrix lists staff names, email addresses and mobile numbers, device records that can include location history, directory and gateway configuration, and the credentials, tokens, certificates and keys set up for the service.

The sharpest point in the notice is how broadly Citrix wants those secrets treated. For an affected customer, every credential and key held in the service counts as exposed, including values that were stored encrypted. In practice that can reach Active Directory and Microsoft Entra ID account passwords, the Wi-Fi and VPN passwords sent to devices by policy, and Apple device-management material such as VPP and DEP tokens and the APNs certificate.

```callout
tone: red
title: "Encrypted does not mean safe here"
icon: lock
body: |
  Citrix is not asking customers to work out which stored values an attacker could read. Treat the whole set as compromised and replace it, then check where the old values may have been used since 24 December 2026.
```

## What cloud customers should do now

```steps
title: "Rotate first, then review"
items:
  - title: "Replace keys and tokens"
    body: "Rotate API keys and access tokens configured in the service, including Apple VPP and DEP tokens."
  - title: "Renew certificates"
    body: "Replace certificates tied to the instance, including the Apple Push Notification service certificate."
  - title: "Reset directory credentials"
    body: "Change Active Directory and Microsoft Entra ID credentials provisioned through the service, including the LDAP bind service-account password."
  - title: "Change policy passwords"
    body: "Replace Wi-Fi, VPN and other passwords distributed to enrolled devices through policy."
  - title: "Review activity since 24 December"
    body: "Check enrolled devices and accounts created through the service for anything the team cannot explain."
  - title: "Warn staff and assess duties"
    body: "Tell users to expect phishing that uses their name, email or mobile number, and assess notification duties for the personal data held in the service."
```

Rotation order matters. Directory credentials and tokens that open other systems should go first, followed by certificates and device-policy passwords. Teams should also look for sign-ins, enrolments or configuration changes that used the old values after 24 December, because replacing a secret does not undo access already gained with it.

## Self-hosted XenMobile is a separate job

Citrix says the data theft did not involve XenMobile Server installations that customers run themselves. That does not leave those servers safe. In bulletin CTX697472, published on 28 December 2026, Cloud Software Group rated the same flaw critical and said exploitation attempts against unmitigated XenMobile Server instances had been observed.

Administrators should install XenMobile Server 10.15 Rolling Patch 15 Hotfix or a later 10.15 release, or 10.16 Rolling Patch 10 Hotfix or a later 10.16 release. The word Hotfix deserves a check: reporting on the bulletin notes that the base rolling-patch release notes list no security fix, so a server showing only the rolling patch number should not be assumed patched. Citrix also points to updated NetScaler Web App Firewall signatures as a mitigation, not a substitute for the hotfix.

```timeline
title: "From public flaw to cloud breach"
items:
  - date: "6 Nov 2026"
    title: "Apache Axis flaw disclosed"
    body: "CVE-2026-90436 becomes public, with no fix planned for the end-of-life Axis 1.x line."
  - date: "18 Nov 2026"
    title: "Listed as exploited"
    body: "CISA adds the flaw to its Known Exploited Vulnerabilities catalog."
  - date: "24 Dec 2026"
    title: "Cloud service entered"
    body: "An attacker takes over a server and copies customer data, Citrix says."
  - date: "28 Dec 2026"
    title: "Disclosure and hotfix"
    body: "Citrix publishes the incident notice and the XenMobile Server bulletin CTX697472."
    tone: green
```

## What remains unknown

Citrix has not said how many organisations lost data, how much was copied, or whether the stolen secrets have been used. Its notice says affected customers were told directly and that the post will be updated if the picture changes. Until a fuller account appears, the safest reading is the one Citrix itself gives: every hosted customer rotates, and every self-hosted XenMobile server gets the hotfix.
