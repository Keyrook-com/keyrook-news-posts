---
title: "Kestra flaw lets attackers steal an admin's login with one click — update now"
summary: "CVE-2026-138119, published 28 November and scored 8.8 out of 10, lets an attacker steal a logged-in Kestra admin's login with one crafted link. Versions before 1.3.36 are affected — update to 1.3.36 or newer."
date: 2026-11-28T00:00:00Z
section: patch-notes
tags: [kestra, orchestration, cross-site-scripting]
points:
  - "A crafted link to the executions page runs script in a logged-in admin's browser."
  - "The script can read the login cookie, because the cookie is not marked HttpOnly."
  - "Update Kestra to 1.3.36 or newer, and change admin credentials if a link was clicked."
cves:
  - id: "CVE-2026-138119"
    affects: "Kestra"
    cvss: 8.8
affects:
  - name: "Kestra"
image:
  file: "kestra-logo.png"
  alt: "The Kestra logo and its tagline, One Platform to Run All Your Workflows"
  caption: "Image: Kestra"
cover: false
sources:
  - url: https://github.com/kestra-io/kestra/security/advisories/GHSA-j26h-55cv-c7pm
    title: "Reflected XSS leading to Account Takeover"
    publisher: "GitHub Security Advisory"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138119
    title: "CVE-2026-138119 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://github.com/kestra-io/kestra/releases/tag/v1.3.36
    title: "Release v1.3.36"
    publisher: "Kestra"
  - url: https://www.vulncheck.com/advisories/kestra-before-1.3.36-reflected-xss-via-executions-page-sort-parameter
    title: "Kestra before 1.3.36 Reflected XSS via Executions Page Sort Parameter"
    publisher: "VulnCheck"
related: [security]
---

A single link can hand a stranger the keys to a Kestra server. The flaw, published on 28 November as CVE-2026-138119, turns an ordinary page of Kestra's web interface into a trap: a logged-in admin who clicks a doctored link runs the attacker's script inside their own browser, and that script can read the login cookie Kestra stores there. With those credentials, the attacker can walk in as the admin. The fix has existed since 1 September in version 1.3.36, but the public security record only appeared now — so any team still running an older version should check today.

![The Kestra logo and its tagline, One Platform to Run All Your Workflows](kestra-logo.png "Image: Kestra")

## What happened

Kestra is open-source software that runs data, AI and infrastructure workflows: scheduled jobs, pipelines and automated tasks, often with access to cloud accounts and databases. The problem sits on its executions page, which lists past and running workflow runs. That page takes a `sort` value from the address bar, and an invalid value is rejected with an error that carries the value back, unsanitised.

The web interface then shows that error in a small pop-up message — and renders it as HTML instead of plain text. So markup hidden in the link executes as code in the victim's browser, the classic shape of a reflected cross-site scripting flaw. Building the link needs no login at all; anyone can send one. It only needs a logged-in admin to click it.

What turns this from a script flaw into a full takeover is where Kestra keeps the login. With Basic Auth switched on, the login is stored, encoded in Base64, in a cookie that JavaScript can read — it is not marked HttpOnly, the flag that would keep scripts away from it. The researcher who reported the flaw, Apostolos Sakellariou, showed the whole chain works: a test page read the cookie, and the captured value opened an authenticated Kestra API call.

```chart
type: bar
title: How severe is the flaw
unit: score out of 10
source: https://nvd.nist.gov/vuln/detail/CVE-2026-138119
labels: ["CVSS 3.1", "CVSS 4.0"]
series:
  - name: Severity score
    values: [8.8, 8.7]
```

Kestra confirmed the fix in the 1.3.36 release notes, which name the advisory and the researcher. The flaw is scored 8.8 out of 10 under CVSS 3.1 and 8.7 under CVSS 4.0, and is listed as CWE-79, cross-site scripting.

## What this means for you

Only Kestra before 1.3.36 is affected. If an instance runs 1.3.36 or newer — the 1.3 line is now at 1.3.49, and the 2.x line at 2.0.13 — this flaw does not touch it. Anything older, including 1.3.30 and 1.3.35, is open to it.

An orchestration server is a valuable target. It runs workflows that often carry cloud credentials, database logins and API keys, and it can trigger jobs across other systems. An attacker with admin access can read those secrets, change flows, start new executions and alter settings — damage that reaches well beyond the Kestra server itself.

Ordinary users of a Kestra instance are not the target here: the link has to be clicked by somebody logged in as an admin. But anyone who administers a Kestra server, or works on a team that does, should pass this on.

## What to do

1. Find the version the Kestra instance runs and compare it with 1.3.36. Anything below that is affected.
2. Update to 1.3.36 or newer — the current 1.3 release is 1.3.49, or move to the 2.x line, now at 2.0.13. The [1.3.36 release page](https://github.com/kestra-io/kestra/releases/tag/v1.3.36) lists the fix.
3. If the instance uses Basic Auth, treat any suspicious Kestra link clicked by an admin as a possible credential theft: change the admin credentials in the Kestra configuration, and change any other credentials the instance stores that an admin could reach.
4. Look over recent executions and flow changes for anything nobody on the team recognises, and remove or revert it.
