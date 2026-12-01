---
title: "Shibboleth ECP flaw lets anyone forge a login session — update OpenSAML now"
summary: "Shibboleth's service provider lets an unauthenticated attacker forge a login session for any identity. OpenSAML 3.3.2 closes the flaw, which has existed since 2008."
date: "2026-12-01T11:30:00Z"
section: "patch-notes"
tags: ["saml", "shibboleth", "universities", "authentication"]
layout: "feature"
accent: "red"
kicker: "Critical Patch"
toc: true
points:
  - "An unauthenticated attacker can forge a session carrying any identity data, apparently from any trusted identity provider."
  - "The ECP endpoint that makes the attack possible is enabled by default."
  - "Update to OpenSAML 3.3.2, shipped in Shibboleth Service Provider 3.6.1, or block inbound ECP at the service provider."
affects:
  - name: "Shibboleth Service Provider"
  - name: "OpenSAML C++"
image:
  file: "shibboleth-share.jpg"
  alt: "The Shibboleth Consortium logo on a dark background"
  caption: "Image: Shibboleth Consortium"
sources:
  - url: "https://shibboleth.net/community/advisories/secadv_20261130.txt"
    title: "Shibboleth Service Provider Security Advisory [30 November 2026]"
    publisher: "Shibboleth Consortium"
  - url: "https://shibboleth.net/community/advisories/secadv_20261130a.txt"
    title: "Shibboleth Service Provider Security Advisory [30 November 2026]"
    publisher: "Shibboleth Consortium"
---

Universities and research institutions around the world run their "log in with your institution" pages on Shibboleth. A flaw in the software behind those pages now lets someone with no account at all walk in as anyone they choose — and the project's own developer calls it the worst flaw in its history.

The Shibboleth Consortium published the advisory on 30 November 2026. The bug sits in OpenSAML C++, the library that handles SAML messages for the Shibboleth Service Provider. A weakness in how the provider processes SAML 2 Enhanced Client/Proxy, or ECP, messages means crafted messages are accepted as the basis for a session, carrying whatever identity details the sender invents. The advisory says the forged messages can appear to come from any trusted identity provider, so every access rule that relies on the login is defeated.

```quote
tone: "red"
text: "The worst vulnerability in our history"
by: "Scott Cantor"
role: "Shibboleth developer"
```

## Why this one matters

The ECP endpoint is switched on by default, so most installations are exposed without anyone having changed a setting. The flaw reaches back to Service Provider 2.0.0, released in March 2008, which means nearly two decades of versions carry it. Debian, which shipped fixes the same day, rated the flaw "grave".

No exploitation has been confirmed, and no public proof of concept has been reported. But the attack needs no password and never touches the university login page itself, so there is nothing for a user to spot. Passwords are not at risk — the danger is everything behind the login: library systems, research data, internal tools, and any service that trusts the forged session.

```stats
wide: true
caption: "Public federation registries counted on 30 November 2026"
items:
  - value: "5,726"
    label: "Shibboleth services"
    note: "Services using Shibboleth in eduGAIN, InCommon, the UK federation and DFN-AAI"
    tone: "red"
  - value: "10,086"
    label: "Services counted"
    note: "Total services across the four registries"
    tone: "neutral"
  - value: "3,966"
    label: "List ECP endpoint"
    note: "Services advertising the vulnerable ECP endpoint"
    tone: "red"
```

## What to do

```steps
title: "Patch or block ECP now"
items:
  - title: "Update OpenSAML to 3.3.2"
    body: "The fix ships in Shibboleth Service Provider 3.6.1 on Windows, and as updated opensaml packages on Linux. Debian's fixed builds arrived on 30 November."
  - title: "Check the startup log"
    body: "After updating, shibd.log should show OpenSAML 3.3.2 at startup. Older libsaml packages lying around are not a problem on their own, but removing them is good practice."
  - title: "If patching must wait, block ECP"
    body: "Disable or block inbound ECP at the service provider, for example by removing the PAOS binding for /SAML2/ECP in protocols.xml. Do this at the service provider itself: tricks with URL encoding can slip past simple rules on a load balancer."
```

The advisory notes that a similar weakness exists in the SOAP endpoints, but those are not used to create sessions, so forged logout requests are the main risk there.

## A second flaw in the same release

A companion advisory published the same day covers SQL injection in the Service Provider's ODBC storage plugin, which some distributions ship, notably on Windows. Crafted input could pull data out of the database the provider uses for its session cache and related storage. The flaw is moderate to high severity for anyone running the ODBC plugin, and no impact for everyone else. The same 3.6.1 update closes it; anyone who cannot update should move off the ODBC storage plugin.

## What ordinary users should do

Almost nothing — the fix sits on the server side. If your institution uses Shibboleth for sign-in, watch for a forced re-login or a password-reset notice from the institution itself, and follow it. The work that matters now belongs to the administrators running the affected services, and it should not wait: the flaw has been public since 30 November, the vulnerable endpoint is on by default, and the patch is already available.

```faq
items:
  - summary: "Has anyone used this flaw in an attack?"
    body: "No exploitation has been confirmed, and no public proof of concept has been reported. The exact conditions an attack needs have not been disclosed."
  - summary: "Does this affect the identity provider my university runs?"
    body: "The flaw is in the Service Provider and its OpenSAML library, not in identity provider software. What is at risk is every service protected by a vulnerable service provider."
  - summary: "Why is there no CVE number?"
    body: "No CVE identifier has been assigned yet. The Shibboleth project has asked for one, and Debian's notice also records that no CVE ID is available yet."
```
