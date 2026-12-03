---
title: "WatchGuard Endpoint Security 10.0 POP3 flaw can run code — update to 8.00.26.00013"
summary: "WatchGuard disclosed four Endpoint Security flaws on 2 December 2026, led by a 10.0 POP3 parser overflow. Windows builds before 8.00.26.00013 are affected."
date: 2026-12-03T00:10:00Z
section: patch-notes
tags: [watchguard, endpoint-security, pop3, remote-code-execution]
layout: standard
accent: red
kicker: "Patch now"
points:
  - "Four flaws in WatchGuard Endpoint Security for Windows, disclosed 2 December 2026."
  - "The worst is a 10.0 stack overflow in the POP3 parser, reachable without logging in."
  - "A second POP3 flaw can corrupt kernel memory; a third hits the malware scanner."
  - "Update to Endpoint Security for Windows 8.00.26.00013 or later."
cves:
  - id: CVE-2026-138716
    affects: "WatchGuard Endpoint Security for Windows"
    cvss: 10.0
  - id: CVE-2026-138715
    affects: "WatchGuard Endpoint Security for Windows"
    cvss: 9.5
  - id: CVE-2026-138723
    affects: "WatchGuard Endpoint Security for Windows"
    cvss: 9.3
  - id: CVE-2026-142041
    affects: "WatchGuard Endpoint Security for Windows"
    cvss: 9.1
affects:
  - name: "WatchGuard Endpoint Security"
image:
  file: "watchguard-logo.png"
  alt: "The WatchGuard logo"
  caption: "Image: WatchGuard"
sources:
  - url: https://psirt.watchguard.com/CVE-2026-138716
    title: "CVE-2026-138716 — WatchGuard Endpoint Security Stack Buffer Overflow in POP3 Parser Allows Remote Code Execution"
    publisher: "WatchGuard PSIRT"
  - url: https://psirt.watchguard.com/CVE-2026-138715
    title: "CVE-2026-138715 — WatchGuard Endpoint Security Use-After-Free in POP3 Parser Allows Remote Code Execution"
    publisher: "WatchGuard PSIRT"
  - url: https://psirt.watchguard.com/CVE-2026-142041
    title: "CVE-2026-142041 — WatchGuard Endpoint Security Stack Out-of-Bounds Write in Malware Scanning Engine Allows Denial of Service"
    publisher: "WatchGuard PSIRT"
  - url: https://psirt.watchguard.com/CVE-2026-138723
    title: "CVE-2026-138723 — WatchGuard Endpoint Security Improper State Reset in Policy Translator Allows Silent Policy Integrity Corruption"
    publisher: "WatchGuard PSIRT"
related: [security]
---

WatchGuard has disclosed four flaws in Endpoint Security for Windows, all fixed in version 8.00.26.00013. The worst scores the maximum 10.0: a stack overflow in the product's POP3 parser that a remote attacker can trigger without logging in, and that can run code or crash the kernel driver. Every Windows build before the fixed release is affected.

## The POP3 parser flaws

Two of the four flaws sit in the same place — the parser that inspects POP3 mail traffic — and both are remotely triggerable without authentication.

**CVE-2026-138716 (10.0)** is a stack-based buffer overflow in the POP3 protocol parser. Sending a specially crafted POP3 `RETR` command — the command a mail client uses to fetch a message — can overflow the stack and execute arbitrary code, or crash the kernel driver. The same parsing routine also carries unbounded-read and null-pointer conditions that malformed POP3 commands can trigger to deny service.

**CVE-2026-138715 (9.5)** is a use-after-free in the same parser, with a race at its heart. An attacker sends a POP3 command over a monitored connection and immediately closes it, so the session object is freed while a parsing worker thread still holds a reference and keeps using it. The result is corrupted kernel memory and potentially code execution.

The pair is a reminder that security software parsing network traffic is itself exposed to that traffic. The parser sits in the path of mail connections, so the attacker does not need an account on the machine, or the user to open anything — a crafted command over a monitored connection is enough.

## The other two flaws

**CVE-2026-142041 (9.1)** is a stack-based out-of-bounds write in the malware scanning engine. A remote, unauthenticated attacker can cause a denial of service by submitting a specially crafted signature file that gets processed during content scanning.

**CVE-2026-138723 (9.3)** is subtler and, in some ways, more worrying. An improper initialization flaw in the policy translation component lets an attacker who can submit a policy for translation corrupt the string values — group names, hostnames, addresses, match patterns — of a later, unrelated policy. The affected process keeps leftover state from a translation that failed partway through, and the next translation silently inherits it. The compiled policy then says something different from what was submitted, with no error or warning raised.

```chart
type: hbar
title: "The four flaws by NVD score"
unit: "CVSS"
source: "NVD"
labels: ["CVE-2026-138716", "CVE-2026-138715", "CVE-2026-138723", "CVE-2026-142041"]
series:
  - name: "NVD score"
    values: [10.0, 9.5, 9.3, 9.1]
```

## How to update

The fix is a single version line: Endpoint Security for Windows **8.00.26.00013 or later**. All Windows builds before that release are affected, and WatchGuard's advisory lists no other platform.

```steps
title: "Update Endpoint Security"
items:
  - title: "Check the installed version"
    body: "On a managed endpoint, confirm the installed Endpoint Security for Windows build. Anything below 8.00.26.00013 is affected."
  - title: "Push the fixed release"
    body: "Deploy 8.00.26.00013 or later through the management console so every Windows endpoint receives it."
  - title: "Verify coverage"
    body: "Confirm no endpoint is left on an older build, including machines that were offline or out of the office when the update went out."
```

```callout
tone: red
title: "Do not leave the policy flaw to chance"
body: |
  The policy translation flaw corrupts protections silently, so a deployment that looks healthy may be enforcing the wrong rules. After updating, re-check that deployed policies match what was submitted, especially on systems where policies were translated around the time of the disclosure.
```

WatchGuard has not reported exploitation of any of the four flaws. That is the moment to patch — before the details, which are now public, turn into working attacks against the parser that watches every mailbox.
