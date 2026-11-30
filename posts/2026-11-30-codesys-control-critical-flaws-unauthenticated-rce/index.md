---
title: "CODESYS patches nine Control flaws, including a 9.8 unauthenticated remote code execution bug"
summary: "CODESYS fixed nine Control flaws on 30 November 2026, including CVE-2026-127148, a 9.8-rated remote code execution bug that needs no login. Update version 3.5 products to 3.5.22.50 now."
date: "2026-11-30T12:00:00Z"
section: "patch-notes"
tags: ["codesys", "plc", "industrial-control", "patch", "rce", "vulnerability"]
layout: "standard"
accent: "red"
kicker: "Patch now"
points:
  - "CODESYS published three advisories on 30 November 2026 covering nine flaws in CODESYS Control, the runtime that drives programmable logic controllers in factories, energy systems and machine building."
  - "The worst flaw, CVE-2026-127148, scores 9.8 out of 10 and lets an attacker run code on a controller without logging in."
  - "Version 3.5 products can be updated to 3.5.22.50 now; the version 4.x fix, 4.24.0.0, is only planned for December 2026."
  - "No attacks using these flaws have been reported, and no public exploit has been confirmed."
cves:
  - { id: "CVE-2026-127148", affects: "CODESYS Control", cvss: 9.8 }
  - { id: "CVE-2026-127169", affects: "CODESYS Control RTE", cvss: 7.5 }
  - { id: "CVE-2026-127170", affects: "CODESYS Control RTE", cvss: 7.5 }
  - { id: "CVE-2026-127167", affects: "CODESYS Control for Linux", cvss: 7.2 }
  - { id: "CVE-2026-127149", affects: "CODESYS Control", cvss: 7.1 }
  - { id: "CVE-2026-127147", affects: "CODESYS Control", cvss: 6.5 }
  - { id: "CVE-2026-127150", affects: "CODESYS Control", cvss: 5.5 }
  - { id: "CVE-2026-127146", affects: "CODESYS Control", cvss: 4.3 }
  - { id: "CVE-2026-127168", affects: "CODESYS Control for Linux", cvss: 4.3 }
affects:
  - { name: "CODESYS Control" }
image:
  file: "siemens-simatic-s7-1200-plc.jpg"
  alt: "A Siemens SIMATIC S7-1200 programmable logic controller with input and output modules"
  caption: "Image: UlrichAAB / Wikimedia Commons"
sources:
  - url: "https://certvde.com/en/advisories/VDE-2026-169/"
    title: "CODESYS Control - multiple vulnerabilities"
    publisher: "CERT@VDE"
  - url: "https://certvde.com/en/advisories/VDE-2026-170/"
    title: "CODESYS Control - multiple vulnerabilities in Linux/QNX platform adaptation layer"
    publisher: "CERT@VDE"
  - url: "https://certvde.com/en/advisories/VDE-2026-171/"
    title: "CODESYS Control RTE - multiple vulnerabilities"
    publisher: "CERT@VDE"
  - url: "https://securityonline.info/codesys-control-vulnerabilities-cve-2026-127148/"
    title: "CODESYS Fixes 9 Flaws, CVSS 9.8 RCE CVE-2026-127148"
    publisher: "SecurityOnline"
  - url: "https://www.codesys.com/download/"
    title: "CODESYS download area"
    publisher: "CODESYS"
---

CODESYS has fixed nine flaws in CODESYS Control, the runtime software that runs programmable logic controllers in factories, power systems and machine building. The company disclosed the flaws in three CERT@VDE advisories published on 30 November 2026, and the worst of them needs no login at all. Anyone running CODESYS-based controllers should patch now, and keep the controllers off the open internet until the update is in.

## The worst flaw needs no login

The headline flaw is CVE-2026-127148, rated 9.8 out of 10. It sits in the channel manager of the CODESYS Control runtime, the part that handles service packets sent over the CODESYS online protocol. That code checks packet lengths incorrectly, and a malformed packet can write past the end of a buffer. An attacker on the network can send one crafted packet and run arbitrary code on the controller, with no username or password required. A successful attack takes over the controller completely: its programs, its data and its control over the physical process.

The flaw affects a long list of version 3.5 products, including Control RTE, Control Win, Gateway, HMI, Safety SIL2 and the Development System 3 simulation runtime, as well as the version 4.x Linux and PLC runtimes that run on Raspberry Pi, BeagleBone, PLCnext, WAGO and similar hardware. The fix is version 3.5.22.50 for the version 3.5 line. The version 4.x fix, 4.24.0.0, is only planned for December 2026, so those systems stay exposed for a few more weeks.

## Two more flaws also need no login

A second advisory, [VDE-2026-171](https://certvde.com/en/advisories/VDE-2026-171/), covers the network stack of CODESYS Control RTE, and both of its flaws can be triggered by anyone who can reach the device over the network. CVE-2026-127169, rated 7.5, abuses mishandled TCP connection errors to stop the service accepting new connections. CVE-2026-127170, also rated 7.5, leaks packet buffers through crafted UDP traffic until the device stops processing network traffic altogether. Either one can knock a controller off the network, which for a running production line means a halt. Both are fixed in version 3.5.22.50, and they affect Control RTE from version 3.5.16.0 onward.

## The remaining six flaws need a login

The other six flaws need an attacker to be logged in, but they still matter on shared or poorly segmented plant networks. The most serious is CVE-2026-127167, rated 7.2, in the Linux layer of the runtime: a high-privileged user can send a crafted PLC shell request and run code on the Linux host underneath. It is fixed in 4.24.0.0 for the Linux and PLC runtimes, and in 3.5.22.50 for the Runtime Toolkit.

The other five, all in the main [VDE-2026-169](https://certvde.com/en/advisories/VDE-2026-169/) advisory, are:

- **CVE-2026-127149 (7.1):** a low-privileged user can change redundancy settings or stop a PLC from controlling its process.
- **CVE-2026-127147 (6.5):** a low-privileged user can crash the runtime with a crafted settings request.
- **CVE-2026-127150 (5.5):** a high-privileged user can probe for files outside the intended directory and crash the host.
- **CVE-2026-127146 (4.3):** a low-privileged user can alter stored debug breakpoints.
- **CVE-2026-127168 (4.3):** a low-privileged user can read internal system details from a log file, in the Linux layer described in [VDE-2026-170](https://certvde.com/en/advisories/VDE-2026-170/).

```chart
type: hbar
title: "The nine flaws by CVSS score"
unit: "CVSS score"
source: "https://certvde.com/en/advisories/VDE-2026-169/"
labels: ["RCE", "TCP DoS", "UDP DoS", "Linux RCE", "Redundancy", "Settings", "Path trav.", "Log leak", "Debug"]
series:
  - name: "CVSS 3.1 score"
    values: [9.8, 7.5, 7.5, 7.2, 7.1, 6.5, 5.5, 4.3, 4.3]
```

## What to do now

```tabs
items:
  - label: "Version 3.5 products"
    body: |
      1. Update Control RTE, Control Win, Gateway, HMI, Safety SIL2, the Runtime Toolkit and the other version 3.5 products to **3.5.22.50**.
      2. Get the update through the CODESYS Installer, the CODESYS Store, or the [CODESYS download area](https://www.codesys.com/download/).
      3. Restart the runtime and confirm the new version is running before returning the controller to service.
  - label: "Version 4.x products"
    body: |
      1. The fix, version **4.24.0.0**, is planned for December 2026 and is not out yet, so mark the date and check for it.
      2. Until it ships, keep the controllers behind a firewall and on a segmented plant network, reachable only from trusted systems.
      3. Never expose a controller directly to the internet, and use a VPN with strong authentication for any remote access.
```

```callout
tone: red
title: "Do not wait for the version 4.x patch to protect the network"
body: |
  The 9.8 flaw and the two denial-of-service flaws need no login, so any controller reachable from an untrusted network is a target today. Firewall the CODESYS online protocol now, even if the update itself is already installed.
```

The flaws were reported by Felix Eberstaller of Limes Security and QuellSec, Luca Borzacchiello of Nozomi Networks, and ABB, with CERT@VDE coordinating the disclosure. No attacks using these flaws have been reported, and no public exploit has been confirmed, so this is a patch-now story rather than an active incident — but the unauthenticated flaws are the kind that get scanned for quickly once the details are public. Patch the version 3.5 systems this week, and put the December date for 4.24.0.0 on the calendar.
