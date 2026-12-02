---
title: "Spring Boot flaw lets a trailing slash slip past security rules"
summary: "Spring disclosed a critical 9.1 flaw on 2 December 2026: a trailing slash can let requests dodge security checks in Spring Boot 4.1.0–4.1.2 and older lines. Upgrade to the fixed release for your branch."
date: 2026-12-02T09:03:00Z
section: patch-notes
tags: [spring-boot, java, vulnerabilities, updates]
layout: standard
accent: red
kicker: "Critical flaw"
points:
  - "A trailing slash can make a security rule miss the path it was meant to protect."
  - "Five Spring Boot lines are affected, from 2.7 through 4.1."
  - "Upgrade to the fixed release for your line, and test protected paths with a trailing slash."
cves:
  - id: CVE-2026-59414
    affects: "Spring Boot"
    cvss: 9.1
affects:
  - name: "Spring Boot"
    logo: springboot
image:
  file: "gateway-bypass.png"
  alt: "A glowing request path curving around a security checkpoint gate between two servers while other paths stop at the gate"
  caption: "A request that the security rule fails to recognise can reach the app unchecked."
sources:
  - url: "https://spring.io/security/cve-2026-59414/"
    title: "Possible authorization bypass due to mismatched path normalization"
    publisher: "Spring"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-59414"
    title: "CVE-2026-59414 Detail"
    publisher: "National Vulnerability Database"
---

A single trailing slash can open a door that was meant to stay locked. Spring disclosed the flaw on 2 December 2026, rating it critical at 9.1 out of 10, and the fix is an upgrade — there is no configuration change that closes it.

```stats
wide: true
caption: "Figures from Spring's advisory and the NVD entry for CVE-2026-59414"
items:
  - value: "9.1"
    label: "CVSS score"
    note: "Critical, network reachable, no login needed"
    tone: red
  - value: "5"
    label: "Release lines affected"
    note: "From 2.7 through 4.1"
    tone: yellow
  - value: "CWE-647"
    label: "Weakness type"
    note: "Authorisation decided from a path that was not normalised"
    tone: blue
```

## How a slash defeats the rule

Spring Boot apps often guard their endpoints with request matchers built by `EndpointRequest` or `PathRequest` — the helpers that say which paths need a login, or an admin role, before the request gets through. The flaw is in how those matchers read a path that ends with a slash.

A rule written to protect `/admin` may simply not recognise `/admin/` as the same path. The check quietly does nothing, and the request reaches the endpoint without the protection the developer intended. The visitor needs no credentials of their own: the check that would have asked for them never runs. Spring's advisory describes it plainly — the matcher mishandles the trailing slash, so a security rule may not have its intended effect and a path is left unintentionally unsecured.

That makes this a flaw to check by hand, not just to patch. Any rule built with these helpers could be affected, and the gap only shows up when a path is requested with the extra slash.

## Which versions are affected, and what fixes them

Five release lines are affected. Spring lists a fixed release for each, but the two open-source releases and the patch releases are not all available the same way:

```compare
wide: true
columns:
  - title: "Affected"
    tone: red
    icon: warning
    items:
      - "4.1.0 – 4.1.2"
      - "4.0.0 – 4.0.9"
      - "3.5.0 – 3.5.17"
      - "3.0.0 – 3.4.18"
      - "2.7.35 and earlier"
  - title: "Fixed release"
    tone: green
    icon: shield-check
    items:
      - "4.1.3, or 4.1.2.1 for enterprise support"
      - "4.0.10, or 4.0.9.1 for enterprise support"
      - "3.5.18, enterprise support only"
      - "3.4.19, enterprise support only"
      - "2.7.36, enterprise support only"
```

Two details matter when planning the upgrade. First, 4.1.3 and 4.0.10 are the open-source releases that carry the fix, while 4.1.2.1 and 4.0.9.1 are patch releases for enterprise support customers. Second, at the time of writing, neither 4.1.3 nor 4.0.10 had yet appeared on Maven Central, so check for the release before upgrading — or take the enterprise patch release if your organisation has support. The older lines — 3.5, 3.4 and 2.7 — only have enterprise support releases, so teams still on them need a support agreement to get the fix.

The flaw was reported by two researchers at Beijing University of Posts and Telecommunications. Spring says no further mitigation steps are necessary beyond upgrading.

## What to do now

```steps
title: "Close the gap"
items:
  - title: "Find your Boot version"
    body: "Check the Spring Boot version your app runs — anything from 2.7.35 or earlier, or in the 3.0 to 4.1.2 ranges, is affected."
  - title: "Upgrade to the fixed release for your line"
    body: "Move to 4.1.3 or 4.0.10 when they are available, the enterprise patch release if you have support, or 3.5.18, 3.4.19 or 2.7.36 for the older lines."
  - title: "Audit rules built with EndpointRequest and PathRequest"
    body: "Look for rules that protect paths by exact match, and check what happens when each one is requested with a trailing slash."
  - title: "Test protected paths with a slash added"
    body: "Request a guarded path such as /admin/ in a test environment and confirm the login or role check still runs."
```

Spring's advisory is the [primary source for the affected and fixed versions](https://spring.io/security/cve-2026-59414/), and the [NVD entry for CVE-2026-59414](https://nvd.nist.gov/vuln/detail/CVE-2026-59414) carries the 9.1 score and the weakness details.
