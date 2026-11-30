---
title: "Tenda FH1201 login bypass scores 10.0 — no fix, replace the router"
summary: "Tenda FH1201 firmware 1.2.0.19(946) lets anyone skip the login by adding a suffix to the address, scoring 10.0; a second flaw can crash the web server, and no patch exists."
date: 2026-11-30T00:15:00Z
section: patch-notes
tags: [routers, tenda, vulnerabilities, firmware]
layout: standard
accent: red
kicker: "No fix"
points:
  - "A flaw in the Tenda FH1201 lets anyone skip the login by adding /login.asp to a protected address — scored 10.0, the maximum."
  - "147 of 148 admin actions open without a password, including handlers that run commands as root."
  - "A second flaw, scored 7.5, crashes the web server with a 128-byte upload boundary and rides in through the same bypass."
  - "No patch exists for firmware 1.2.0.19(946), and the model is end-of-life — replace the router."
cves:
  - id: CVE-2026-138280
    affects: "Tenda FH1201, firmware 1.2.0.19(946)"
    cvss: 10.0
  - id: CVE-2026-138285
    affects: "Tenda FH1201, firmware 1.2.0.19(946)"
    cvss: 7.5
affects:
  - name: "Tenda"
image:
  file: "router.jpg"
  alt: "A black Tenda FH1201 router with two antennas and green status lights"
  caption: "Image: WISP Store"
sources:
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138280
    title: "CVE-2026-138280 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138285
    title: "CVE-2026-138285 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://github.com/dujiaode/FH1201_CVE/tree/main/01-auth-bypass-login-asp
    title: "Authentication bypass in Tenda FH1201 httpd via login.asp substring matching"
    publisher: "GitHub"
  - url: https://github.com/dujiaode/FH1201_CVE/tree/main/06-boundary-overflow-uploadcfg
    title: "Multipart boundary buffer overflow in webCgiGetUploadFile"
    publisher: "GitHub"
  - url: https://vuldb.com/cve/CVE-2026-138280
    title: "CVE-2026-138280 in FH1201"
    publisher: "VulDB"
  - url: https://vuldb.com/cve/CVE-2026-138285
    title: "CVE-2026-138285 in FH1201"
    publisher: "VulDB"
  - url: https://www.tenda.com.cn/
    title: "Tenda"
    publisher: "Tenda"
---

Two flaws in the Tenda FH1201 home router reached the public record on 29 November, and the worse of the two carries the maximum severity score. The first lets anyone on the network walk past the login screen without a password. The second can knock the router's web server over with a single oversized request. Working exploit code for both is already public, and Tenda has released no fix.

```stats
wide: true
items:
  - value: "10.0"
    label: "Login bypass score"
    note: "CVE-2026-138280, CVSS 3.1"
    tone: red
  - value: "7.5"
    label: "Upload overflow score"
    note: "CVE-2026-138285, CVSS 3.1"
    tone: yellow
  - value: "147 of 148"
    label: "Admin actions reachable"
    note: "Without any login at all"
    tone: red
  - value: "128 bytes"
    label: "Boundary that stops the server"
    note: "Or longer, in the upload handler"
    tone: yellow
```

## How the login check fails

The router's web server keeps a short list of addresses that do not need a login: the login page itself, style sheets, scripts, pictures, and a few setup pages. One entry on that list is checked the wrong way. Instead of asking whether the requested address is the login page, the check asks whether the address contains the words `login.asp` anywhere at all.

Appending `/login.asp` to the end of a protected address satisfies the check. A request to the command handler without the suffix is bounced back to the login page; the same request with the suffix runs as an administrator. The write-up that disclosed the flaw counts 147 of the router's 148 admin actions reachable this way, along with every handler under `/cgi-bin`.

```text
POST /goform/exeCommand            -> 302, back to /login.asp
POST /goform/exeCommand/login.asp  -> 200, admin action runs
```

## Why it matters so much

Once past the login, an attacker reaches the router's whole admin interface — including command handlers that run operating-system commands as root. What looks like a login flaw is therefore a route to full remote control of the device, with no password and no click from the owner. The management interface normally answers only on the local network, but it answers from the internet too wherever remote management has been switched on.

## A second flaw rides on the first

[CVE-2026-138285](https://nvd.nist.gov/vuln/detail/CVE-2026-138285) sits in the upload handler. It copies the boundary marker from a multipart request into a fixed-size buffer without checking its length. A boundary of 128 bytes or more overflows the buffer and stops the web server, which stays down until the router restarts. The same parsing code also serves the firmware upgrade handler, so both are affected. The request reaches the faulty code only after passing the login check — which the first flaw removes.

```chart
type: hbar
title: "Severity of the two flaws"
unit: "CVSS 3.1"
source: "NVD"
labels: [Auth bypass, Upload overflow]
series:
  - name: "Score"
    values: [10.0, 7.5]
```

## How the flaws surfaced

```timeline
title: "From firmware release to public record"
items:
  - date: "13 Jul 2026"
    title: "Tenda ships firmware V1.2.0.19(946)"
    body: "The latest public release for the FH1201, published as a security update for an earlier flaw, even though the model is listed as end-of-life."
  - date: "17 Oct 2026"
    title: "Researcher finds both flaws"
    body: "Zimo-666 reports the flaws after rehosting the firmware and studying its web server. The vendor is notified."
  - date: "29 Nov 2026"
    title: "Both flaws enter the public record"
    body: "NVD publishes CVE-2026-138280 at 15:16 UTC and CVE-2026-138285 at 16:17 UTC. Exploit code is already public."
```

```callout
tone: red
title: "No fix exists"
icon: warning
body: |
  Tenda has released no patch for firmware V1.2.0.19(946), and the FH1201 is an end-of-life model discontinued in 2015. Settings alone cannot make a router safe when its login can be skipped entirely.
```

## What owners should do

```steps
title: "If you run a Tenda FH1201"
items:
  - title: "Check the model and firmware"
    body: "Look for FH1201 on the label and firmware V1.2.0.19(946) in the admin pages. Earlier builds are likely affected too."
  - title: "Take it off the internet"
    body: "Switch off remote management and make sure the admin pages answer only on the home network."
  - title: "Replace the router"
    body: "With no patch and no login standing between an attacker and full control, the safe move is a supported model from any vendor."
  - title: "Watch for a vendor update"
    body: "Check Tenda's support pages for new firmware, but do not wait on it before replacing the device."
```

The disclosure is part of a wider series of flaws found in the same firmware by the same researcher. The two records published on 29 November are [CVE-2026-138280](https://nvd.nist.gov/vuln/detail/CVE-2026-138280) and [CVE-2026-138285](https://nvd.nist.gov/vuln/detail/CVE-2026-138285), with full technical write-ups on [GitHub](https://github.com/dujiaode/FH1201_CVE/tree/main/01-auth-bypass-login-asp).
