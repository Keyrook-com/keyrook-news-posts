---
title: "CyberPanel AI Scanner flaw lets scanner keys run shell commands — update to 3.0.12"
summary: "CyberPanel 3.0.12 fixes an OS command injection flaw (CVE-2026-141600, scored 8.6) in its AI Scanner, disclosed 2 December 2026. Versions 2.4.2 to 3.0.11 are affected."
date: 2026-12-02T09:05:00Z
section: patch-notes
tags: [cyberpanel, vulnerabilities, web-hosting]
layout: standard
accent: red
kicker: "Patch now"
pointsTitle: "In short"
points:
  - "CyberPanel 3.0.12 closes an OS command injection flaw in the AI Scanner worker file API."
  - "Anyone holding a scan file-access token or a scanner API key could run shell commands as the website's Linux user."
  - "Every CyberPanel release from 2.4.2 up to 3.0.11 is affected."
cves:
  - id: CVE-2026-141600
    affects: "CyberPanel"
    cvss: 8.6
affects:
  - name: "CyberPanel"
image:
  file: "cyberpanel-ai-scanner-flow.png"
  alt: "Three-step diagram of the CyberPanel AI Scanner flaw: a scanner token, a crafted file path, then shell commands running as the site user"
  caption: "How the flaw works, in three steps."
sources:
  - url: "https://www.vulncheck.com/advisories/cyberpanel-2.4.2-before-3.0.12-os-command-injection-via-ai-scanner-file-api"
    title: "CyberPanel 2.4.2 before 3.0.12 OS Command Injection via AI Scanner File API"
    publisher: "VulnCheck"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-141600"
    title: "CVE-2026-141600 Detail"
    publisher: "NIST NVD"
  - url: "https://github.com/usmannasir/cyberpanel/commit/f179bfab8ec71c654af59c75b36e5e5aa4a231a0"
    title: "Fix for AI Scanner command injection"
    publisher: "CyberPanel"
related: [security]
---

CyberPanel has fixed a serious flaw in its AI Scanner that let a holder of a scanner credential run shell commands on the server. The fix is in [version 3.0.12](https://www.vulncheck.com/advisories/cyberpanel-2.4.2-before-3.0.12-os-command-injection-via-ai-scanner-file-api), and every release from 2.4.2 up to 3.0.11 carries the bug. The flaw was disclosed on 2 December 2026 and recorded as [CVE-2026-141600](https://nvd.nist.gov/vuln/detail/CVE-2026-141600).

```stats
wide: true
caption: "Scores from the VulnCheck advisory and NVD"
items:
  - value: "8.6"
    label: "CVSS 4.0 score"
    note: "High severity"
    tone: red
  - value: "7.2"
    label: "CVSS 3.1 score"
    note: "High severity"
    tone: red
  - value: "2.4.2–3.0.11"
    label: "Versions affected"
    tone: yellow
  - value: "3.0.12"
    label: "Fixed version"
    tone: green
```

## How the flaw works

The bug sits in the AI Scanner's worker file API, in a file called `aiScanner/api.py`. That API lets a scanner look at files on a website — listing them, reading their contents, and fetching individual files. To use it, a caller needs a scan file-access token or a scanner API key, so this is not a flaw an anonymous visitor can reach.

The trouble is what the API does with the file path it is given. A path containing double quotes and command substitution slipped past the path check that was meant to keep requests inside the website's own files. The server then ran the attacker's commands as the Linux user that owns the website — the same account that holds the site's files and data. From there, an attacker could read or change site data, plant code, or take over the site entirely.

Security researcher DQuang reported the flaw, and VulnCheck published the advisory as the CVE Numbering Authority.

## What to do

```steps
title: "Close the hole"
items:
  - title: "Upgrade to CyberPanel 3.0.12"
    body: "Install the fixed release, then confirm the panel reports 3.0.12 or later."
  - title: "Rotate scanner credentials"
    body: "Issue fresh scan file-access tokens and scanner API keys, and retire any that were shared or exposed."
  - title: "Check for unexpected changes"
    body: "Look for unfamiliar files, altered site content, or new scheduled tasks on websites the panel hosts."
```

```callout
tone: red
title: "If patching has to wait"
icon: warning
body: |
  Disable the AI Scanner API, or restrict it so only trusted addresses and accounts can reach it, until the upgrade is done. Treat any scanner token or key that was in use on an affected release as exposed and replace it.
```

## The wider picture

Web hosting panels are a tempting target because one flaw can open every site on the server, and this one needs only a low-privilege scanner credential to reach the operating system. Panels that bundle AI helpers add new API surface, and each new endpoint needs the same input checks as the old ones. The fix here is small — the path check now holds — but the lesson travels: audit every file-handling endpoint, not just the ones users see in the browser.
