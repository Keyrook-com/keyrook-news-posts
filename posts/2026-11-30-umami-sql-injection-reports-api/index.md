---
title: "Umami flaw lets share-token holders run SQL through the Reports API"
summary: "Umami 3.5.0 and earlier carry a critical SQL injection flaw, CVE-2026-138445, scored 9.9, that lets share-token holders reach data beyond their own website. No fixed release exists yet."
date: 2026-11-30T06:10:00Z
section: patch-notes
tags: [umami, sql-injection, web-analytics, open-source]
layout: standard
accent: red
kicker: "Critical flaw"
pointsTitle: "In short"
points:
  - "Umami through 3.5.0 has a critical SQL injection flaw in its Reports API, tracked as CVE-2026-138445."
  - "Anyone with a share token or a signed-in account can send a crafted filter and run database queries beyond the website they are allowed to see."
  - "The flaw scores 9.9 under CVSS 3.1 and 9.4 under CVSS 4.0, and it is rated CWE-89."
  - "A fix exists as a code commit, but no patched release has shipped yet — apply the commit or wait for the next release."
cves:
  - id: CVE-2026-138445
    affects: "Umami through 3.5.0"
    cvss: 9.9
affects:
  - name: "Umami"
    logo: umami
image:
  file: "umami-dashboard.png"
  alt: "Umami logo and analytics dashboard on a blue blueprint grid"
  caption: "Image: Umami"
sources:
  - url: https://www.vulncheck.com/advisories/umami-through-3.5.0-sql-injection-via-reports-api-filter-prefix
    title: "Umami through 3.5.0 SQL Injection via Reports API Filter Prefix"
    publisher: "VulnCheck"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138445
    title: "CVE-2026-138445 Detail"
    publisher: "National Vulnerability Database"
  - url: https://github.com/umami-software/umami/commit/98937e71bd776a44c58190051a58cdac811a5daf
    title: "Build object filters from operator and value only"
    publisher: "GitHub"
---

Umami, the self-hosted web analytics tool, has a critical hole in the way it builds report queries. Anyone holding a share token — or simply signed in to an Umami account — can slip database commands into a report filter and run them against the analytics database, reaching records that belong to other websites on the same instance. The flaw, CVE-2026-138445, was published on 29 November 2026, and it affects every release up to and including 3.5.0, the newest version available.

```stats
wide: true
items:
  - value: "9.9"
    label: "CVSS 3.1 score"
    note: "Critical, network access, low privileges"
    tone: red
  - value: "9.4"
    label: "CVSS 4.0 score"
    note: "Critical, with scope changed"
    tone: red
  - value: "3.5.0"
    label: "Latest release affected"
    note: "Released 12 November 2026"
    tone: yellow
  - value: "CWE-89"
    label: "Weakness type"
    note: "Improper neutralisation of SQL commands"
    tone: neutral
```

## How the flaw works

Umami's Reports API lets callers narrow a report with object filters, and one of those filter fields is a text prefix. The server-side helper that turns filters into a database query, `getFilterQuery`, pasted that prefix straight into a Postgres `WHERE` clause without quoting or escaping it. A crafted prefix therefore stops being a filter value and starts being part of the query itself.

That matters because the Reports API is not limited to administrators. A share token — the kind handed out so someone can view a single website's statistics — is enough, and so is any ordinary signed-in account. With either, an attacker can send a doctored filter to the `/api/reports/` endpoints and read or change data outside the website they were given access to. The impact covers all three: private analytics can be read, records can be altered, and heavy or destructive queries can disrupt the service.

VulnCheck, which disclosed the flaw, credits OrolXamraev with finding it. The researcher reported it privately, and the CVE record went live in the National Vulnerability Database on 29 November 2026 at 23:17 UTC.

```chart
type: hbar
title: "How severe is CVE-2026-138445?"
unit: CVSS score
source: "National Vulnerability Database"
labels: [CVSS 3.1, CVSS 4.0]
series:
  - name: "Base score"
    values: [9.9, 9.4]
```

## No patched release yet

There is a fix, but it has not reached a numbered release. On 25 November 2026, Umami maintainer Francis Cao committed a change that rebuilds object filters from the operator and value only, so the attacker-controlled prefix no longer lands in the query. That commit is public on GitHub, but version 3.5.0 — released on 12 November 2026 — remains the latest download, and it still contains the flaw.

```timeline
title: "How the disclosure unfolded"
items:
  - date: "12 Nov 2026"
    title: "Umami 3.5.0 ships"
    body: "The newest release goes out, still carrying the flaw in the Reports API."
  - date: "25 Nov 2026"
    title: "Fix committed"
    body: "Maintainer Francis Cao commits a change that builds object filters from operator and value only."
  - date: "29 Nov 2026"
    title: "CVE published"
    body: "CVE-2026-138445 goes live in the National Vulnerability Database at 23:17 UTC, scored 9.9 under CVSS 3.1."
```

```callout
tone: red
title: "No release to install yet"
icon: warning
body: |
  Updating through the usual release channel does not close this flaw yet, because 3.5.0 is still the latest version. Self-hosted operators need to apply the patch commit themselves or wait for the next release — and tighten access in the meantime.
```

## What to do now

```steps
title: "Protect an Umami instance today"
items:
  - title: "Apply the patch commit"
    body: "Take the fix commit from the Umami repository and rebuild, or wait for the next numbered release and install it as soon as it lands."
  - title: "Rotate and review share tokens"
    body: "Revoke share tokens you no longer need, rotate the ones you keep, and check who holds each one — a leaked token is all this flaw needs."
  - title: "Trim account privileges"
    body: "Remove accounts that do not need access, and keep the number of people who can call the Reports API as small as possible."
  - title: "Limit exposure of the Reports API"
    body: "If outside users do not need report access, block /api/reports/ at the reverse proxy or firewall until the fix is in place."
  - title: "Watch the database logs"
    body: "Look for unusual report queries, odd filter values, or bulk reads that do not match normal analytics use, and treat them as a sign of probing."
```

Anyone running Umami for more than one website should treat this as urgent: the flaw turns a low-privilege view of a single site into a route to the whole analytics database. The patch is small and public, so the gap between now and the next release is the window that matters.

```faq
items:
  - summary: "Do attackers need an admin account?"
    body: "No. A share token for a single website, or any ordinary signed-in account, is enough to reach the vulnerable Reports API endpoints."
  - summary: "Which versions are affected?"
    body: "Every release through 3.5.0, which was the newest version when the CVE was published on 29 November 2026."
  - summary: "Is there a patched release to install?"
    body: "Not yet. The fix exists as a commit dated 25 November 2026. Apply it directly, or install the next release once it ships."
```

The full advisory is on [VulnCheck's site](https://www.vulncheck.com/advisories/umami-through-3.5.0-sql-injection-via-reports-api-filter-prefix), the CVE record is on the [National Vulnerability Database](https://nvd.nist.gov/vuln/detail/CVE-2026-138445), and the fix is visible in the [patch commit on GitHub](https://github.com/umami-software/umami/commit/98937e71bd776a44c58190051a58cdac811a5daf).
