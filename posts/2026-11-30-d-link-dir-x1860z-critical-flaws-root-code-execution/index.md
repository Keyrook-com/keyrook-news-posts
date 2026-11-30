---
title: "D-Link DIR-X1860Z hit by two critical flaws with public exploits and no fix yet"
summary: "Two flaws scoring 10.0 out of 10 hit the D-Link DIR-X1860Z on its newest firmware, 1.0.7.260821.161908. Exploit code has been public since 4 November 2026, and no fix is out yet."
date: 2026-11-30T00:22:00Z
section: "patch-notes"
tags: ["routers", "d-link", "vulnerabilities"]
layout: "standard"
accent: "red"
kicker: "Critical flaws"
pointsTitle: "In short"
points:
  - "Both flaws score the maximum 10.0 and need no login."
  - "One overflows a buffer in the router's management daemon; the other injects commands through a Telnet settings page."
  - "The affected firmware is the newest one D-Link has released, 1.0.7.260821.161908."
  - "No fix has been released yet, so owners should keep the admin interface off the internet."
cves:
  - id: "CVE-2026-138278"
    affects: "D-Link DIR-X1860Z, firmware 1.0.7.260821.161908"
    cvss: 10.0
  - id: "CVE-2026-138279"
    affects: "D-Link DIR-X1860Z, firmware 1.0.7.260821.161908"
    cvss: 10.0
affects:
  - { name: "D-Link DIR-X1860Z" }
sources:
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-138278"
    title: "CVE-2026-138278 Detail"
    publisher: "National Vulnerability Database"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-138279"
    title: "CVE-2026-138279 Detail"
    publisher: "National Vulnerability Database"
  - url: "https://vuldb.com/vuln/445103"
    title: "D-Link DIR-X1860Z routerd liblubus.so hexString2bin stack-based overflow"
    publisher: "VulDB"
  - url: "https://vuldb.com/vuln/445104"
    title: "D-Link DIR-X1860Z telnet os command injection"
    publisher: "VulDB"
  - url: "https://github.com/jiangnandiyishenqin/D-link-DIR-X1860Z"
    title: "D-link-DIR-X1860Z"
    publisher: "GitHub"
  - url: "https://supportannouncement.us.dlink.com/security/publication.aspx?name=SAP10513"
    title: "(Non-US) DIR-X1860 / (Non-US) DIR-X1860Z : CVE-2026-94050- Unauthenticated Administrator Password Change and Access Control Vulnerability"
    publisher: "D-Link Technical Support"
---

The newest firmware for the D-Link DIR-X1860Z carries two critical flaws, and both let an attacker run commands as root without logging in. Working exploit code has been public since 4 November 2026, and the CVE records appeared in the National Vulnerability Database on 29 November 2026. D-Link has not released a fix for either flaw.

Both flaws sit in the router's own management interface, so anyone who can reach that interface over the network can try them. The flaws need no password, no user click, and no special setup on the attacker's side. That combination is why each one carries the maximum score of 10.0.

```stats
wide: true
caption: "Figures from the National Vulnerability Database and the public exploit write-ups"
items:
  - value: "10.0"
    label: "CVSS score, both flaws"
    tone: red
  - value: "2"
    label: "Critical flaws in the newest firmware"
    tone: red
  - value: "4 Nov 2026"
    label: "Exploit code published"
    tone: yellow
  - value: "0"
    label: "Fixes released so far"
    tone: yellow
```

## A buffer overflow in the management daemon

The first flaw, CVE-2026-138278, lives in `routerd`, the daemon that runs the router's management functions. The daemon offers a method called `get_rand_key` through the ubus interface at `/ubus`, and that method takes a value named `key_index` without checking its length.

The value passes into a helper called `hexString2bin`, which turns hex text into raw bytes inside a 32-byte stack buffer. Nothing on that path enforces the buffer's size, so a long value writes past the end of it. The researcher showed that a 1,024-character value decodes to 512 bytes, enough to overwrite saved registers and the return address and take over the daemon's control flow. From there, a crafted chain of code fragments called the system shell and ran attacker-chosen commands as root in an emulated copy of the firmware.

```chart
type: hbar
title: "CVSS scores of the two flaws"
unit: "CVSS"
source: "NVD"
labels: ["Overflow", "Injection"]
series:
  - name: "CVSS score"
    values: [10, 10]
```

## Command injection in the Telnet settings page

The second flaw, CVE-2026-138279, is simpler and just as severe. The router ships a small shell script at `/www/cgi-bin/telnet` that handles Telnet settings through the web interface. The script takes the first query parameter from the request, splits it into a name and a value, and feeds both into the shell's `eval` command, which runs text as code.

A single quote inside the value breaks out of the intended assignment and appends extra shell commands, which then run as root. The script performs no session or permission check before doing this, and the injected command runs before the script even tries to change any Telnet setting. Turning Telnet off does not help: the flaw is in the settings script itself, not in the Telnet service. A single crafted web request is enough, and the researcher published working exploit code for this flaw too.

The full write-ups and exploit code sit in a public repository on GitHub, linked in the sources below.

## The fix that these flaws slipped past

There is an awkward backstory here. Firmware 1.0.7.260821.161908 was itself a security release: D-Link published it on 25 August 2026 to close earlier flaws in the same management interface, including an unauthenticated password-change flaw reported that month. The new flaws affect that very release, and they touch the same area — one of them abuses the same `get_rand_key` method that featured in the earlier report.

```timeline
title: "How this unfolded"
items:
  - date: "25 Aug 2026"
    title: "D-Link ships firmware 1.0.7.260821.161908"
    body: "The release closes earlier flaws in the router's management interface, including an unauthenticated password change."
  - date: "4 Nov 2026"
    title: "Researcher publishes exploit code"
    body: "Write-ups and working exploits for both new flaws appear in a public repository, credited to a researcher using the name Lumina."
  - date: "29 Nov 2026"
    title: "CVE records go public"
    body: "CVE-2026-138278 and CVE-2026-138279 appear in the National Vulnerability Database, both scored 10.0."
  - date: "30 Nov 2026"
    title: "No fix yet"
    body: "D-Link has not published a newer firmware for these two flaws, and 1.0.7.260821.161908 remains the latest release."
    tone: red
```

```compare
wide: true
columns:
  - title: "Affected"
    tone: red
    icon: warning
    items:
      - "D-Link DIR-X1860Z, firmware 1.0.7.260821.161908"
      - "Any setup where the management interface is reachable over the network"
  - title: "Not named in these CVE records"
    tone: green
    icon: shield-check
    items:
      - "The DIR-X1860, a different model that has reached end of life"
      - "Routers whose admin interface cannot be reached by untrusted networks"
```

## What owners should do

There is no patch to install, so the priority is shrinking who can reach the management interface until D-Link ships one.

```steps
title: "Protect a DIR-X1860Z until a fix ships"
items:
  - title: "Confirm the model and firmware"
    body: "Check the label on the device and the admin page. These flaws concern the DIR-X1860Z on firmware 1.0.7.260821.161908 — do not install DIR-X1860 firmware on it, or the reverse."
  - title: "Turn off remote management"
    body: "Make sure the admin interface is not reachable from the internet. If remote access is on, switch it off."
  - title: "Keep admin access on the local network only"
    body: "Manage the router from a wired connection or a trusted Wi-Fi network, and use a strong, unique admin password."
  - title: "Watch for a new firmware release"
    body: "Check D-Link's support page for the DIR-X1860Z regularly, and install the next release as soon as it appears."
  - title: "Consider replacing an exposed router"
    body: "If the router has to sit directly on the internet with its admin interface reachable, replacing it with a model that has a fix is the safer option."
```

D-Link's own announcement for the August release confirms that the DIR-X1860Z remains an active product, while the similarly named DIR-X1860 has reached end of life. Owners of the DIR-X1860Z should therefore expect a fix to arrive eventually — the question is how soon, with exploit code already public.

```faq
items:
  - summary: "Is there a fix yet?"
    body: "No. As of 30 November 2026, D-Link has not published a newer firmware covering these two flaws, and 1.0.7.260821.161908 remains the latest release for the DIR-X1860Z."
  - summary: "Do attackers need the Wi-Fi password?"
    body: "No. The flaws are in the router's management interface, which is reachable over the network. No login and no Wi-Fi credentials are needed."
  - summary: "Does this affect the DIR-X1860?"
    body: "The CVE records name only the DIR-X1860Z. The DIR-X1860 is a different model and has reached end of life, so it no longer receives firmware updates at all."
  - summary: "Does turning off Telnet protect against the second flaw?"
    body: "No. The flaw is in a web settings script called telnet, not in the Telnet service. The injected command runs whether or not Telnet itself is turned on."
```
