---
title: "D-Link R32 router has three critical flaws and no fix yet"
summary: "Three command-injection flaws in the D-Link R32 home router, scored 10.0, 9.9 and 9.9, were published by NVD on 25 November 2026, with working exploit code already public and no fix from D-Link yet."
date: 2026-11-26T06:00:00Z
section: patch-notes
tags: [routers, d-link, wi-fi]
points:
  - "Three flaws in the R32's firmware 1.10B02 let an attacker run commands as root on the router."
  - "The worst of the three needs no login at all, and working exploit code is already public."
  - "D-Link has not announced a fix yet, so lock the router's admin pages away from the internet."
cves:
  - id: CVE-2026-136823
    affects: "D-Link R32, firmware 1.10B02"
    cvss: 10.0
  - id: CVE-2026-136822
    affects: "D-Link R32, firmware 1.10B02"
    cvss: 9.9
  - id: CVE-2026-136821
    affects: "D-Link R32, firmware 1.10B02"
    cvss: 9.9
affects:
  - name: "D-Link"
image:
  file: "r32.png"
  alt: "The D-Link R32 EAGLE PRO AI AX3200 Wi-Fi 6 router, white with four antennas"
  caption: "Image: D-Link"
sources:
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-136823
    title: "CVE-2026-136823 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-136822
    title: "CVE-2026-136822 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-136821
    title: "CVE-2026-136821 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://github.com/Zzzhangxxx/cve
    title: "cve"
    publisher: "GitHub"
  - url: https://www.securityintelhub.com/article/nvd-cve-2026-136821
    title: "NVD CRITICAL: CVE-2026-136821"
    publisher: "Security Intel Hub"
  - url: https://support.dlink.com/
    title: "D-Link Technical Support"
    publisher: "D-Link"
---

Three flaws in D-Link's R32 home router let an attacker take it over completely, and the code to do it is already public. The worst of the three needs no password at all. D-Link has not announced a fix yet, so owners should lock the router down now and keep checking for new firmware.

![The D-Link R32 EAGLE PRO AI AX3200 Wi-Fi 6 router, white with four antennas](r32.png "Image: D-Link")

## What happened

The US National Vulnerability Database published three records for the R32 on 25 November 2026: CVE-2026-136823, scored 10.0, and CVE-2026-136822 and CVE-2026-136821, each scored 9.9. All three affect the same firmware, version 1.10B02, on the R32, D-Link's AX3200 Wi-Fi 6 home router.

A security researcher had already published full write-ups of all three flaws, with working exploit code, in a public code repository. The NVD records confirm that the exploit code has been published and may be used.

The worst flaw, CVE-2026-136823, sits in the router's file-upload handler. An attacker sends a crafted request to the router's web service, and the router runs the attacker's commands with full system privileges. The researcher's write-up shows this needs no login, no session and no password: the handler never checks who is asking.

The other two flaws sit in the router's management interface, the part that handles settings such as the time zone and the device name. CVE-2026-136821 hides in the time-settings function and CVE-2026-136822 in the device-settings function. Both take a time-zone value from a signed-in request and pass it straight into a system command, so a logged-in attacker can run any command as root. The danger there is narrower, because the attacker first needs a valid session on the router, but home routers are often shared by a whole household, and a single weak or reused admin password is enough.

```chart
type: bar
title: Severity of the three R32 flaws
unit: CVSS score
source: https://nvd.nist.gov/vuln/detail/CVE-2026-136823
labels: [136821, 136822, 136823]
series:
  - name: CVSS score
    values: [9.9, 9.9, 10.0]
```

## What this means for you

If you own a D-Link R32 running firmware 1.10B02, your router can be taken over. An attacker who gets in can change its settings, watch the traffic passing through it, or use it as a launch point for further attacks on your home network. The flaw that needs no login is the most serious: anyone who can reach the router's web pages can try it, so a router whose admin pages are reachable from the internet is the most exposed.

There is no fix to install yet. As of 26 November, D-Link has published no advisory and no fixed firmware for these flaws, and the NVD records list no fixed version. That leaves owners with only the steps below until D-Link ships an update.

## What to do

1. Check whether you are affected. Open the router's admin pages from your home network, sign in, and look for the model name and the firmware version. If it says R32 and 1.10B02, the flaws apply to you.
2. Keep the admin pages off the internet. In the router's settings, turn off remote management, so the admin pages answer only on your home network. If you cannot find that setting, check that nothing on the router forwards its admin port from the internet.
3. Change the admin password. Pick a long password you use nowhere else, and turn off any guest or default account you do not need.
4. Check for new firmware. Visit [D-Link support](https://support.dlink.com/), search for R32, and install any firmware newer than 1.10B02 as soon as D-Link publishes one. Check again every few days until a fix appears.
5. Watch for strange behaviour. If the router reboots on its own, settings change without you touching them, or devices on your network start acting oddly, restart the router, change the admin password again, and check for a firmware update.
