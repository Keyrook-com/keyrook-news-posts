---
title: "Wren:AM 15.3.1 fixes unauthenticated flaw that can lead to remote code execution"
summary: "Wren:AM 15.3.1, released December 2, fixes a deserialization flaw scored 9.8 that lets anyone reach the legacy password-reset pages and run code on the server without logging in."
date: 2026-12-02T12:05:00Z
section: patch-notes
tags: [wrenam, identity, vulnerabilities, patch]
layout: split
accent: yellow
kicker: "Update now"
points:
  - "A flaw in the legacy JATO interface lets an unauthenticated attacker send crafted Java objects to the server."
  - "The entry point is a password-reset page that needs no login, so no account is required to reach it."
  - "Wren:AM 15.3.1, released December 2, closes the hole. Block the legacy pages at a proxy until the upgrade is done."
cves:
  - id: CVE-2026-142005
    affects: "Wren:AM"
    cvss: 9.8
affects:
  - name: "Wren:AM"
image:
  file: "wren-am-unauthenticated-rce.png"
  alt: "Diagram showing an unauthenticated request to a password-reset page leading to remote code execution in Wren:AM"
  caption: "How an unauthenticated request to a legacy page can end in remote code execution. Fixed in Wren:AM 15.3.1."
sources:
  - url: "https://github.com/WrenSecurity/wrenam/security/advisories/GHSA-qqrh-c575-4356"
    title: "Unauthenticated Java deserialization in the legacy JATO user interface"
    publisher: "WrenSecurity"
  - url: "https://github.com/WrenSecurity/wrenam/releases/tag/15.3.1"
    title: "Wren:AM 15.3.1"
    publisher: "WrenSecurity"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-142005"
    title: "CVE-2026-142005 Detail"
    publisher: "NIST National Vulnerability Database"
related: [security]
---

Wren:AM, the open-source identity and access management platform that grew out of ForgeRock OpenAM, has a critical hole in its oldest user interface — and it needs no login to reach. Version 15.3.1, released December 2, closes it. The flaw, [CVE-2026-142005](https://github.com/WrenSecurity/wrenam/security/advisories/GHSA-qqrh-c575-4356), carries a CVSS score of 9.8.

```stats
wide: true
caption: "Figures from the WrenSecurity advisory GHSA-qqrh-c575-4356 and NVD"
items:
  - value: "9.8"
    label: "CVSS 3.1 score"
    note: "Critical, CWE-502"
    tone: red
  - value: "15.3.0"
    label: "Last affected version"
    note: "All releases up to and including it"
    tone: yellow
  - value: "15.3.1"
    label: "Fixed version"
    note: "Released December 2"
    tone: green
```

## A password-reset page that trusts whatever it receives

The problem sits in the legacy JATO interface, the older set of pages that Wren:AM still ships alongside its modern console. When one of those pages draws a form, it reads a request value called `jato.clientSession` and turns it back into Java objects — without limiting which classes may appear. That is the classic unsafe deserialization pattern, catalogued as CWE-502.

What makes it serious is where that code runs. The legacy password-reset pages under `/ui/`, such as the user-validation and security-question pages, are open to anyone: they have to be, since the visitor has not logged in yet. An attacker can therefore hand the server a crafted session value through one of those pages, with no account and no credentials. Depending on which helper classes sit on the server's classpath, the forged objects can be chained into running the attacker's code on the server.

One related value is safe: `jato.pageSession` already passes through a whitelist of allowed classes, so it is not part of this flaw.

## What to do now

```steps
title: "Move to Wren:AM 15.3.1"
items:
  - title: "Upgrade to 15.3.1"
    body: "Install the release published December 2. It routes all JATO deserialization through the class whitelist, so forged objects are refused."
  - title: "Block the legacy pages meanwhile"
    body: "At a reverse proxy or web application firewall in front of Wren:AM, block /ui/ and the legacy administration console paths — /base/, /idm/, /realm/, /policy/, /service/, /session/, /task/, /user/, /federation/, /agentconfig/, /authentication/, /delegation/, /audit/, /sts/ and /webservices/."
  - title: "Use the modern console instead"
    body: "Blocking those paths turns off the legacy password reset and the old administration console. Use the XUI and the REST API for those jobs instead."
```

```callout
tone: yellow
title: "Watch the upper-case /UI/ path"
body: |
  The capital-letter /UI/ login servlet is a different page and is not affected. Only the lower-case legacy JATO pages need blocking.
```

```faq
items:
  - summary: "Is there evidence of attacks using this flaw?"
    body: "No confirmed exploitation has been reported, and the flaw does not appear on CISA's list of vulnerabilities used in attacks. That can change quickly for a flaw that needs no login, so the upgrade should not wait."
  - summary: "Does this affect the modern login pages?"
    body: "No. The flaw is only in the legacy JATO pages. The modern XUI and the REST API do not process the affected parameter."
  - summary: "What if the upgrade cannot happen this week?"
    body: "Blocking the legacy paths at the proxy or firewall removes the route in entirely, which is the workaround the project itself recommends until 15.3.1 is installed."
```
