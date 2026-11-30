---
title: "Tenda AC6 router flaw scores 9.9 with no fix: turn off remote access"
summary: "A stack overflow in the Tenda AC6 router, firmware 15.03.05.19, scored 9.9 and published on 30 November 2026, has a public exploit and no patch. Turn off remote management now."
date: 2026-11-30T06:10:00Z
section: patch-notes
tags: [routers, tenda, vulnerabilities]
layout: standard
accent: red
kicker: "No fix yet"
points:
  - "Firmware 15.03.05.19 has a stack overflow in the GetValue function, reachable over the network."
  - "The flaw scores 9.9 under CVSS 3.1, and working exploit code is public."
  - "No patch exists, so switch off remote management and block the web interface from the internet."
cves:
  - id: CVE-2026-138354
    affects: "Tenda AC6 15.03.05.19"
    cvss: 9.9
affects:
  - name: "Tenda AC6"
image:
  file: "ac6.jpg"
  alt: "A black Tenda AC6 router with four antennas and blue status lights"
  caption: "Image: cdr.pl"
sources:
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138354
    title: "CVE-2026-138354 Detail"
    publisher: "National Vulnerability Database"
  - url: https://vuldb.com/vuln/445157
    title: "CVE-2026-138354 Tenda AC6 Configuration Management httpd GetValue stack-based overflow"
    publisher: "VulDB"
  - url: https://gist.github.com/aaaakkun/a93cfdcfd1fd89d980a0fe907a49a5ce
    title: "Tenda AC6 V15.03.05.19 — Stack-based Buffer Overflow in GetValue (libCfm.so)"
    publisher: "Zekun Xie"
  - url: https://www.tenda.com.cn/product/ac6.html
    title: "AC6"
    publisher: "Tenda"
---

A critical flaw in the Tenda AC6 home router carries a near-maximum severity score and has no patch. The bug, tracked as CVE-2026-138354, earned a 9.9 out of 10 under CVSS version 3.1, with an 8.6 under version 4.0, and the code needed to trigger it is already public. Anyone still running an AC6 on firmware 15.03.05.19 should shut off remote access to its web interface now.

```stats
items:
  - value: "9.9"
    label: "CVSS 3.1 score"
    note: "Critical, scored by VulDB as CNA"
    tone: red
  - value: "8.6"
    label: "CVSS 4.0 score"
    note: "High severity under the newer scale"
    tone: red
  - value: "1,131"
    label: "GetValue call sites"
    note: "Places in the web server that reach the flawed function"
    tone: yellow
  - value: "0"
    label: "Fix available"
    note: "No patched firmware has been published"
    tone: neutral
```

## How the flaw works

The fault sits in GetValue, a helper inside the router's libCfm.so library that reads saved settings for the web server process, /bin/httpd. When a settings page asks for a stored value, GetValue fetches it and copies it into a small buffer on the stack using strcpy, a copy routine that never checks how long the value is.

The matching save routine, SetValue, accepts values of up to 1,499 bytes, while the buffers waiting to receive them are typically only 256 to 512 bytes. A value longer than its buffer spills past the end and overwrites the saved return address on the stack. That can crash the web server or, with a crafted value, hand an attacker control of it — and the web server runs as root, so a takeover would be total.

The researcher who found the bug, Zekun Xie, counted 1,131 places in the web server that call GetValue, spread across more than 100 web-form handlers. That reach is what makes the flaw so easy to trigger: an oversized value sent to an ordinary settings form can set the overflow in motion.

```chart
type: hbar
title: "A 1,495-byte value into a 512-byte buffer"
unit: bytes
source: "Researcher's write-up"
labels: [Stack buffer, Stored value]
series:
  - name: Bytes
    values: [512, 1495]
```

The 9.9 score reflects an attack over the network that needs only low-level access, no action from the victim, and full loss of confidentiality, integrity and availability if it succeeds. The weakness is classed as CWE-119, improper restriction of operations within the bounds of a memory buffer, and more specifically CWE-121, a stack-based buffer overflow.

## A short history

```timeline
title: "How the disclosure unfolded"
items:
  - date: "28 Nov 2024"
    title: "Firmware 15.03.05.19 ships"
    body: "The latest firmware for the AC6, still the newest available and still carrying the flaw."
  - date: "29 Nov 2026"
    title: "VulDB publishes its entry"
    body: "The flaw is recorded as CVE-2026-138354, with the researcher's write-up and exploit code already public."
  - date: "30 Nov 2026"
    title: "NVD publishes the record"
    body: "The National Vulnerability Database entry goes live, confirming the 9.9 score and the affected version."
```

## What to do now

```callout
tone: red
title: "There is no patch to install"
icon: warning
body: |
  No fixed firmware exists for this flaw, and the public write-up notes the disclosure went ahead without the vendor's involvement. Until a patched release appears, the only defence is to stop the router's web interface from being reachable by attackers.
```

```steps
title: "Protect an AC6 today"
items:
  - title: "Turn off remote management"
    body: "Open the router's settings and switch off remote management, so its web interface no longer answers from the internet."
  - title: "Block the web interface from the wide-area network"
    body: "If your setup allows it, add a rule that drops inbound traffic to the router's web port from outside your home network."
  - title: "Change the admin password"
    body: "Set a long, unique password for the router's admin account, and check the admin panel for accounts or settings you do not recognise."
  - title: "Plan a replacement"
    body: "VulDB's entry suggests replacing the affected device, and with no patch in sight that is the only sure fix. Watch Tenda's support pages for a fixed firmware in the meantime."
```

The AC6 is an older AC1200 dual-band model, so many units in use today have been running the same firmware for years. That age cuts both ways: the router is a familiar piece of home equipment, and it is also exactly the kind of device that rarely gets checked for updates. If an AC6 is still serving a home or a small office, this is the moment to check its firmware version — and, since no safe version exists, to decide whether it should keep facing the internet at all.

Readers can follow the [National Vulnerability Database entry for CVE-2026-138354](https://nvd.nist.gov/vuln/detail/CVE-2026-138354) and the [VulDB entry](https://vuldb.com/vuln/445157) for the scoring details, and the [researcher's full write-up](https://gist.github.com/aaaakkun/a93cfdcfd1fd89d980a0fe907a49a5ce) for the technical breakdown. Tenda's [AC6 product page](https://www.tenda.com.cn/product/ac6.html) is the place to watch for a fixed firmware.
