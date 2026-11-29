---
title: "HPE AirWave update closes three flaws that let attackers in with no password"
summary: "HPE released AirWave 8.3.0.8 on 25 November 2026, fixing 23 flaws. Three score 9.8 and need no login — one runs commands on the server. Update from 8.3.0.7 or earlier now."
date: 2026-11-26T06:00:00Z
section: patch-notes
tags: [networking, hpe, airwave, patch]
points:
  - "Three flaws scored 9.8 let an attacker reach admin rights or run commands with no login."
  - "AirWave 8.3.0.7 and earlier are affected; 8.3.0.8 fixes all 23 flaws."
  - "No attacks have been reported, but network gear like this gets scanned fast once a fix is out."
cves:
  - id: CVE-2026-133971
    affects: "HPE Networking Management Software (AirWave)"
    cvss: 9.8
  - id: CVE-2026-133972
    affects: "HPE Networking Management Software (AirWave)"
    cvss: 9.8
  - id: CVE-2026-133973
    affects: "HPE Networking Management Software (AirWave)"
    cvss: 9.8
affects:
  - { name: "HPE AirWave" }
image:
  file: "airwave-alert.webp"
  alt: "Alert graphic for the 23 HPE AirWave flaws fixed in version 8.3.0.8"
  caption: "Image: SecurityOnline.info"
sources:
  - url: https://support.hpe.com/hpesc/public/docDisplay?docId=hpesbnw05186en_us&docLocale=en_US
    title: "HPE Security Bulletin HPESBNW05186"
    publisher: "Hewlett Packard Enterprise"
  - url: https://securityonline.info/hpe-airwave-8-3-0-8-vulnerabilities-cve-2026-133973/
    title: "AirWave 8.3.0.8 Fixes 23 Flaws, CVE-2026-133973 RCE 9.8"
    publisher: "SecurityOnline.info"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-133971
    title: "CVE-2026-133971 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-133972
    title: "CVE-2026-133972 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-133973
    title: "CVE-2026-133973 Detail"
    publisher: "NIST National Vulnerability Database"
related: [security]
---

Hewlett Packard Enterprise released AirWave 8.3.0.8 on 25 November 2026, closing 23 security flaws in its network management software. Three of them score 9.8 out of 10 and need no login at all: one lets an attacker run commands on the server, and the other two let an attacker walk past the login screen and take admin rights.

![Alert graphic for the 23 HPE AirWave flaws fixed in version 8.3.0.8](airwave-alert.webp "Image: SecurityOnline.info")

## What happened

AirWave is the tool companies use to run wired and Wi-Fi networks from one place — access points, switches and controllers, all watched and configured through a single web screen. It holds device passwords and live network settings, so taking over AirWave means taking over the network it manages.

The three worst flaws all sit in that management layer:

- **CVE-2026-133973** — a command injection flaw in the web management screen. An attacker who can reach the server sends a crafted request and the server runs their commands on its own operating system, with no login needed.
- **CVE-2026-133971** — a login bypass in the web management screen. An attacker skips the login step and lands with full admin rights.
- **CVE-2026-133972** — a login bypass in the programming interface AirWave exposes to other tools. Same result, through a different door.

The other 20 flaws in the same release are nine high, ten medium and one low. Among them are a flaw that lets a low-level user pose as another account, an injection flaw in database queries, a flaw that leaks private details without a login, and eight flaws in OpenSSL and other third-party parts bundled with AirWave.

HPE says it knows of no attacks using these flaws and no public exploit code as of the release date. That picture usually changes fast once a patch is public: network management boxes are among the first things scanned when new flaws are announced.

> "Customers are strongly urged to patch their instances due to the complexity, breadth, and impact of these vulnerabilities."

```chart
type: bar
title: AirWave flaws fixed in 8.3.0.8, by severity
unit: flaws
source: https://support.hpe.com/hpesc/public/docDisplay?docId=hpesbnw05186en_us&docLocale=en_US
labels: [Critical, High, Medium, Low]
series:
  - name: Flaws fixed
    values: [3, 9, 10, 1]
```

## What this means for you

Most readers will not run AirWave at home — it is enterprise gear, bought by companies, schools and campuses to run their networks. But if the office or campus network where you work runs on AirWave, the team that runs it needs to patch now. An attacker who takes over the management server can read network settings, change device configs and reach every access point and switch behind it.

AirWave 8.3.0.7 and earlier are affected. Version 8.3.0.8 closes all 23 flaws. Versions past end of support are presumed affected too, and the fix for those is to move to a supported release.

## What to do

1. **Check the version.** Find out which AirWave release the server runs. Anything 8.3.0.7 or earlier needs the update.
2. **Install 8.3.0.8.** Get it from the HPE Networking Support Portal and apply it — one update closes all 23 flaws. [The HPE advisory, HPESBNW05186](https://support.hpe.com/hpesc/public/docDisplay?docId=hpesbnw05186en_us&docLocale=en_US), links to the download.
3. **If the patch has to wait, fence the server off.** HPE advises putting the command-line and web portals on a dedicated Layer 2 VLAN, adding Layer 3 firewall rules so only trusted addresses can reach them, and logging every user action until the update is done.
4. **After patching, check the logs.** Look for admin logins or commands around 25 November that nobody on the team recognises, and change any admin passwords that look exposed.
