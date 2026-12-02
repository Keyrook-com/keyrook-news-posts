---
title: "Exim 4.100.3 fixes a heap flaw that lets mail traffic write memory as root"
summary: "Exim 4.100.3, released 1 December 2026, fixes a heap out-of-bounds write (CVE-2026-141382, scored 8.1) in mail header handling. The 4.100.2 patch was incomplete — update and restart the daemon."
date: 2026-12-02T09:05:00Z
section: patch-notes
tags: [exim, vulnerabilities, email]
layout: standard
accent: red
kicker: "Patch now"
pointsTitle: "In short"
points:
  - "Exim 4.100.3 fixes a heap out-of-bounds write in the expansion code that runs as root."
  - "A remote attacker could trigger it with crafted SMTP traffic while decoding a mail header."
  - "The 4.100.2 fix for the same area was incomplete — 4.100.2 is not safe."
cves:
  - id: CVE-2026-141382
    affects: "Exim"
    cvss: 8.1
  - id: CVE-2026-137702
    affects: "Exim"
    cvss: 8.1
affects:
  - name: "Exim"
image:
  file: "exim-heap-flaw-flow.png"
  alt: "Three-step diagram of the Exim heap flaw: SMTP traffic, a header decode bug, then an out-of-bounds write as root"
  caption: "How the flaw works, in three steps."
sources:
  - url: "https://lists.exim.org/lurker/message/20261201.121301.5e115441.en.html"
    title: "[exim-announce] Exim Security Release - 4.100.3"
    publisher: "Exim Announce"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-141382"
    title: "CVE-2026-141382 Detail"
    publisher: "NIST NVD"
related: [security]
---

The Exim maintainers have released version 4.100.3 to fix a heap memory flaw that a remote attacker could trigger with ordinary-looking mail traffic. The announcement went out on 1 December 2026, and the flaw is recorded as [CVE-2026-141382](https://nvd.nist.gov/vuln/detail/CVE-2026-141382). Anyone running Exim should update — and anyone who already moved to 4.100.2 should update again, because that release's fix for the same area turned out to be incomplete.

```stats
wide: true
caption: "Scores and facts from the Exim announcement and NVD"
items:
  - value: "8.1"
    label: "CVSS 3.1 score"
    note: "High severity"
    tone: red
  - value: "CWE-787"
    label: "Weakness type"
    note: "Out-of-bounds write"
    tone: yellow
  - value: "4.100.3"
    label: "Fixed version"
    tone: green
  - value: "Root"
    label: "Privilege of the code"
    note: "Expansion runs as root"
    tone: red
```

## What went wrong

The flaw lives in Exim's expansion code, the part that processes values while receiving mail. When a message header is decoded, a fault in that handling can write past the end of an allocated heap buffer. The write is followed by an expansion step that runs with root privilege, so the memory corruption lands in a highly privileged context. No login is needed: the trigger is SMTP traffic sent to the server, and the complexity is rated high, meaning an attack takes careful crafting rather than a single malformed message.

The maintainers describe 4.100.3 as an extended version of the fix first shipped in 4.100.2 on 25 November for CVE-2026-137702. That earlier patch closed part of the problem but left this route open, which is why the new release exists.

```timeline
title: "How the fix unfolded"
items:
  - date: "25 Nov 2026"
    title: "Exim 4.100.2 ships"
    body: "A first fix for the header-decode flaw, recorded as CVE-2026-137702."
  - date: "1 Dec 2026"
    title: "Exim 4.100.3 ships"
    body: "An extended fix closes the remaining route, recorded as CVE-2026-141382."
```

## What to do

```steps
title: "Update Exim"
items:
  - title: "Upgrade to 4.100.3"
    body: "Install Exim 4.100.3 from the project's download site, or take the patched package from your Linux distribution."
  - title: "Restart the daemon"
    body: "Restart Exim so the running process is the new build — the old one keeps serving mail until it is restarted."
  - title: "Confirm the version"
    body: "Check the running Exim reports 4.100.3, and do not stop at 4.100.2."
```

```callout
tone: red
title: "Do not assume 4.100.2 is safe"
icon: warning
body: |
  The 4.100.2 release fixed only part of this flaw. Servers that stopped there are still exposed to CVE-2026-141382, so treat 4.100.3 as the minimum safe version.
```

```faq
items:
  - summary: "Does this affect mail servers that only receive mail from trusted relays?"
    body: "Any server that accepts SMTP traffic from the network can be reached by an attacker who can send it mail, so the exposure depends on what the server accepts, not on who usually sends to it."
  - summary: "My distribution has not shipped 4.100.3 yet. What should I do?"
    body: "Watch for your distribution's patched package, which may carry a different version number with the fix backported, and apply it as soon as it appears."
```

## Why it matters

Exim is one of the most widely used mail servers on the internet, and it handles mail as root. A memory flaw in that path is the kind of bug that can turn a single crafted message into full control of the machine, which is why the maintainers moved within a week of the first fix to close the gap properly. The short version: update, restart, and check the version number.
