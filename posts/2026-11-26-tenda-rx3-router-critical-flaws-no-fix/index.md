---
title: "Tenda RX3 router has four critical flaws and no fix yet"
summary: "Four flaws in the Tenda RX3 home router, three scored 10.0 and one 9.1, were published by NVD on 25 November 2026, with working exploit code already public and no fix from Tenda yet."
date: 2026-11-26T09:10:00Z
section: patch-notes
tags: [routers, tenda, wi-fi]
points:
  - "Four flaws in the RX3's firmware 16.03.13.11 let an attacker run commands on the router or take over its login."
  - "Three of the four need no login at all, and working exploit code is already public."
  - "Tenda has not announced a fix yet, so lock the router's admin pages away from the internet."
cves:
  - id: CVE-2026-136548
    affects: "Tenda RX3, firmware 16.03.13.11"
    cvss: 10.0
  - id: CVE-2026-136549
    affects: "Tenda RX3, firmware 16.03.13.11_multi"
    cvss: 10.0
  - id: CVE-2026-136553
    affects: "Tenda RX3, firmware 16.03.13.11_multi"
    cvss: 10.0
  - id: CVE-2026-136550
    affects: "Tenda RX3, firmware 16.03.13.11_multi"
    cvss: 9.1
affects:
  - name: "Tenda"
image:
  file: "rx3.jpg"
  alt: "The Tenda RX3 AX1800 Wi-Fi 6 router, white with four antennas"
  caption: "Image: Tenda"
sources:
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-136548
    title: "CVE-2026-136548 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-136549
    title: "CVE-2026-136549 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-136553
    title: "CVE-2026-136553 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-136550
    title: "CVE-2026-136550 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://github.com/Zeyfrost/tenda-rx3-vulns
    title: "tenda-rx3-vulns"
    publisher: "GitHub"
  - url: https://vuldb.com/cve/CVE-2026-136548
    title: "CVE-2026-136548"
    publisher: "VulDB"
  - url: https://www.tenda.com.cn/
    title: "Tenda"
    publisher: "Tenda"
---

Four flaws in Tenda's RX3 home router let an attacker take it over completely, and the code to do it is already public. Three of the four need no password at all. Tenda has not announced a fix yet, so owners should lock the router down now and keep checking for new firmware.

![The Tenda RX3 AX1800 Wi-Fi 6 router, white with four antennas](rx3.jpg "Image: Tenda")

## What happened

The US National Vulnerability Database published four records for the RX3 on 25 November 2026: CVE-2026-136548, CVE-2026-136549 and CVE-2026-136553, each scored 10.0, and CVE-2026-136550, scored 9.1. All four affect firmware version 16.03.13.11 on the RX3, Tenda's AX1800 Wi-Fi 6 home router.

A security researcher had already published full write-ups of all four flaws, with working exploit code, in a public code repository. The NVD records confirm that the exploit code has been published and may be used.

The first flaw, CVE-2026-136548, sits in the router's device-discovery service, the part that listens for other devices on the network. When the service converts a device name from one text encoding to another, it copies the name into a space that is too small, and the extra text spills over into neighbouring memory. An attacker on the network can send a crafted device name and crash the service, or run their own code on the router. No login is needed.

The second flaw, CVE-2026-136549, sits in the router's remote-management settings. It takes an internet address from a request and passes it straight into a system command, so an attacker can smuggle in commands of their own and have the router run them with full system privileges. Again, no login is needed.

The third flaw, CVE-2026-136553, is the most direct route into the router's own login. It sits in the quick-setup page for Wi-Fi settings, where the router accepts a new login password without checking that the person asking already knows the old one. An attacker who can reach that page can set a password of their choosing and then sign in as the owner.

The fourth flaw, CVE-2026-136550, sits in the settings page for the router's network hardware address. Like the second flaw, it passes a value from a request straight into a system command, letting an attacker run commands with full privileges. This one is narrower: the attacker must already be signed in as an administrator, so a strong admin password still matters here.

```chart
type: bar
title: Severity of the four RX3 flaws
unit: CVSS score
source: https://nvd.nist.gov/vuln/detail/CVE-2026-136548
labels: [136548, 136549, 136550, 136553]
series:
  - name: CVSS score
    values: [10.0, 10.0, 9.1, 10.0]
```

## What this means for you

If you own a Tenda RX3 running firmware 16.03.13.11, your router can be taken over. An attacker who gets in can change its settings, watch the traffic passing through it, or use it as a launch point for further attacks on your home network. The three flaws that need no login are the most serious: anyone who can reach the router's web pages can try them, so a router whose admin pages are reachable from the internet is the most exposed.

There is no fix to install yet. As of 26 November, Tenda has published no advisory and no fixed firmware for these flaws, and the NVD records list no fixed version. That leaves owners with only the steps below until Tenda ships an update.

## What to do

1. Check whether you are affected. Open the router's admin pages from your home network, sign in, and look for the model name and the firmware version. If it says RX3 and 16.03.13.11, the flaws apply to you.
2. Keep the admin pages off the internet. In the router's settings, turn off remote management, so the admin pages answer only on your home network. If you cannot find that setting, check that nothing on the router forwards its admin port from the internet.
3. Change the admin password. Pick a long password you use nowhere else, and turn off any guest or default account you do not need. This matters twice over here: one flaw lets an attacker replace the login password, and another needs a signed-in admin to work.
4. Check for new firmware. Visit [Tenda's website](https://www.tenda.com.cn/), search for RX3, and install any firmware newer than 16.03.13.11 as soon as Tenda publishes one. Check again every few days until a fix appears.
5. Watch for strange behaviour. If the router reboots on its own, settings change without you touching them, or devices on your network start acting oddly, restart the router, change the admin password again, and check for a firmware update.
