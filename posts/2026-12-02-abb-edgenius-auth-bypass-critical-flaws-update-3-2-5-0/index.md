---
title: "ABB Edgenius: update now to close a critical auth bypass and three more flaws"
summary: "ABB fixed four flaws in Edgenius on 1 December 2026, led by a 9.8 authentication bypass that needs no login. Edgenius 3.2.5.0 and APM Predict 26.1 close them all."
date: 2026-12-02T06:00:00Z
section: patch-notes
tags: [abb, edgenius, industrial, patch]
layout: standard
accent: red
kicker: "Critical update"
points:
  - "A remote attacker needs no login to reach internal Edgenius APIs and take over apps running on the node."
  - "Three further flaws let logged-in users run scripts in other users' browsers, leak login details and alter assets."
  - "Update Edgenius Gateway and Server to 3.2.5.0 and APM Predict to 26.1."
cves:
  - id: CVE-2026-18377
    affects: "ABB Ability Edgenius Gateway and Server"
    cvss: 9.8
  - id: CVE-2026-16010
    affects: "ABB Ability Edgenius Dashboard and APM Predict"
    cvss: 8.0
  - id: CVE-2026-16011
    affects: "ABB Ability Edgenius Dashboard and APM Predict"
    cvss: 8.0
  - id: CVE-2026-16012
    affects: "ABB Ability Edgenius Streaming Calculation Engine and Structuring Tool"
    cvss: 7.1
affects:
  - { name: "ABB Ability Edgenius", logo: "abb" }
image:
  file: "diagram.png"
  alt: "Four ABB Edgenius flaws and their scores, with the fixed versions 3.2.5.0 and 26.1"
  caption: "The four flaws in ABB advisory 7PAA025545, and the updates that close them."
sources:
  - url: "https://search.abb.com/library/Download.aspx?DocumentID=7PAA025545&LanguageCode=en&DocumentPartId=&Action=Launch"
    title: "Vulnerabilities in ABB Ability Edgenius and APM Predict"
    publisher: "ABB"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-18377"
    title: "CVE-2026-18377 Detail"
    publisher: "NVD"
---

ABB published a security advisory on 1 December 2026 covering four flaws in its Ability Edgenius edge platform and the APM Predict dashboard. The worst of them, CVE-2026-18377, lets a remote attacker bypass authentication entirely. The fixes are Edgenius Gateway and Server 3.2.5.0 and APM Predict 26.1, and ABB asks customers to apply them at the earliest convenience.

## The four flaws

The advisory bundles four separate weaknesses found during ABB's own penetration testing. None of them had been reported as exploited when the advisory was issued.

```chart
type: hbar
title: "The four flaws, by CVSS 3.1 score"
unit: "CVSS 3.1"
labels: ["Auth bypass", "Stored XSS", "Data exposure", "Weak checks"]
series:
  - name: "Score"
    values: [9.8, 8.0, 8.0, 7.1]
```

**CVE-2026-18377 — authentication bypass, 9.8.** Internal and external programming interfaces on the Edgenius platform were not kept apart well enough. A remote attacker with no account can send crafted requests that reach internal APIs, then read and write data, take actions inside apps deployed on the node, and raise their own privileges. This is the flaw that matters most: it needs no login and no user interaction.

**CVE-2026-16010 — stored cross-site scripting, 8.0.** Files carrying JavaScript can be uploaded and then served to other users of the Dashboard and APM Predict. When a victim opens the page, the script runs in their browser session and can act on their behalf inside apps on the node.

**CVE-2026-16011 — sensitive data sent out, 8.0.** In some setups, login details are included in calls the Dashboard and APM Predict make to user-configured data sources. An attacker who obtains those details can impersonate the user they belong to.

**CVE-2026-16012 — weak server-side checks, 7.1.** The Streaming Calculation Engine and the Structuring Tool trusted input that should have been validated on the server. A logged-in attacker can shape requests to change or delete assets, reach information outside the intended scope, or disrupt the node.

## What is affected

Edgenius Gateway and Server 3.2.4.1 and earlier are affected, when used with the Dashboard, the Streaming Calculation Engine, the Structuring Tool or the Principal Manager. APM Predict 25.2.1 and earlier is also affected. The flaws need network access to the node, and three of the four also need a logged-in account with particular roles — but the 9.8 bypass needs neither.

## What to do

```callout
tone: red
title: "Update first, restrict second"
body: |
  Move Edgenius Gateway and Server to **3.2.5.0** and APM Predict to **26.1**. The update separates the internal APIs from external interfaces, blocks file uploads that browsers can execute, and adds server-side validation to the affected APIs.
```

Until the update is in place, ABB suggests two stopgaps: review the roles handed out through Principal Manager and keep only the minimum each user needs, and limit the Dashboard Seeder, APM Dashboard Seeder and similar permissions to engineering staff who genuinely need them. Industrial systems should also stay behind a firewall with no direct connection to the internet, as ABB's own guidance repeats.

Note the version numbers carefully: this advisory, 7PAA025545, is not the October Edgenius advisory that fixed an earlier flaw in 3.2.4.1. The current fixes are 3.2.5.0 for Edgenius and 26.1 for APM Predict.

[ABB's advisory](https://search.abb.com/library/Download.aspx?DocumentID=7PAA025545&LanguageCode=en&DocumentPartId=&Action=Launch) carries the full list of affected components, workarounds and role guidance.
