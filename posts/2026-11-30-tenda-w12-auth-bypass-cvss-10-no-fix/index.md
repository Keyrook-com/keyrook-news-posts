---
title: "Tenda W12 access point flaw lets anyone in without a password — no fix yet"
summary: "A flaw in the Tenda W12 access point, published 29 November 2026, lets anyone on the network change its settings without a password. It scores 10.0 and has no fix yet."
date: 2026-11-30T00:20:00Z
section: patch-notes
tags: [tenda, access-points, authentication, firmware]
layout: standard
accent: red
kicker: "Critical flaw"
points:
  - "Firmware 3.0.0.7 on the Tenda W12 lets an unauthenticated request run admin settings changes."
  - "The flaw scores the maximum 10.0 under CVSS 3.1, and a working proof of concept is public."
  - "No fix has been published yet — lock the admin interface away from untrusted networks."
cves:
  - id: CVE-2026-138274
    affects: "Tenda W12, firmware 3.0.0.7"
    cvss: 10.0
affects:
  - { name: "Tenda W12" }
image:
  file: "w12.png"
  alt: "The Tenda W12 in-wall access point, a white square faceplate with a network port"
  caption: "Image: Tenda"
sources:
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138274
    title: "CVE-2026-138274 Detail"
    publisher: "National Vulnerability Database"
  - url: https://www.cve.org/CVERecord?id=CVE-2026-138274
    title: "CVE-2026-138274 Record"
    publisher: "CVE Program"
  - url: https://vuldb.com/?id.445100
    title: "Tenda W12 Web Management httpd loginCheck improper authentication"
    publisher: "VulDB"
  - url: https://github.com/buobo/bo-s-CVE/tree/main/tenda/w12
    title: "Tenda W12 authentication bypass proof of concept"
    publisher: "GitHub"
  - url: https://www.tenda.com.cn/material/show/780163542634565
    title: "Tenda W12 firmware download page"
    publisher: "Tenda"
---

The login page on Tenda's W12 in-wall access point is not much of a barrier. A flaw in firmware 3.0.0.7 lets anyone who can reach the device's web interface send a single crafted request and act as an administrator — no password, no session cookie. The flaw, tracked as [CVE-2026-138274](https://nvd.nist.gov/vuln/detail/CVE-2026-138274), carries the maximum CVSS score of 10.0, and a working proof of concept is public. No fix has been published.

```stats
wide: true
items:
  - value: "10.0"
    label: "CVSS 3.1 score"
    note: "Maximum severity"
    tone: red
  - value: "9.3"
    label: "CVSS 4.0 score"
    tone: red
  - value: "29 Nov 2026"
    label: "NVD record published"
    tone: blue
  - value: "3.0.0.7"
    label: "Affected firmware"
    note: "Build 4763"
    tone: yellow
```

## A single key opens the door

The W12's web interface is driven by one JSON endpoint, `POST /goform/modules`. Each top-level key in the request body names a settings module, and the server runs the matching handler for every key it finds. Before that happens, a function called `loginCheck()` in the web server program, `/bin/httpd`, is supposed to confirm the request comes from a logged-in session. It does not check any cookie or password. It only looks at the name of the first key in the body.

If that first key contains `sysLoginGet` or `apQuicksetGet` — the login and quick-setup calls, which have to work before anyone is logged in — the whole request is treated as authenticated. The dispatcher then walks through every key and runs each handler with administrator rights. So an attacker only has to put `"sysLoginGet": {}` first and any privileged module second. The researcher who found the flaw showed it with the LAN settings module: the same request without the leading key is refused with `{"errCode":"logout"}`, while the request with it, sent with no cookie at all, is answered with `{"lanCfgSet":"ok"}` and the new settings are saved.

![The login check reads only the first key of the request, so a harmless-looking key at the front lets a privileged module run behind it](bypass-diagram.png "One leading key is enough to pass the check.")

```http
POST /goform/modules HTTP/1.1
Host: 192.168.0.254
Content-Type: application/json

{
  "sysLoginGet": {},
  "lanCfgSet": {
    "lanType": "static",
    "lanIp": "192.168.0.254",
    "lanMask": "255.255.255.0",
    "deviceName": "W12V30000"
  }
}
```

The check has three separate weaknesses feeding each other: the authentication decision is taken from routing data the attacker controls, the allow-list is a substring test rather than an exact match, and the exemption meant for one login call is applied to the request as a whole instead of to that call alone. Any module can be substituted for the LAN settings call in the example above.

## What an attacker can change

```cards
columns: 3
items:
  - title: "Network settings"
    icon: globe
    tone: red
    body: "LAN and WAN configuration, including the address the device answers on."
  - title: "Wi-Fi"
    icon: devices
    tone: red
    body: "Wireless settings, including the Wi-Fi key, and MAC filtering rules."
  - title: "Security controls"
    icon: shield
    tone: red
    body: "Firewall rules, port forwarding, and remote management settings."
  - title: "Device control"
    icon: settings
    tone: yellow
    body: "Reboot the unit or wipe it back to factory settings."
  - title: "Stored configuration"
    icon: eye
    tone: yellow
    body: "Read back the settings the device holds, rather than only changing them."
  - title: "Code execution"
    icon: warning
    tone: red
    body: "The same request format reaches handlers with stack buffer overflows, opening the way to pre-authentication remote code execution."
```

The code execution angle is the sharpest part. The researcher notes that the ping, system time, Wi-Fi radio and MAC filter handlers reached through this path contain stack-based buffer overflows, so the bypass can be a stepping stone to running code on the device before any login. The flaw was reproduced on a physical W12 running the affected firmware, build 4763.

## Who is at risk

The W12 is an AC1200 dual-band in-wall access point, the kind fitted into hotel rooms, offices and apartment blocks so each room gets its own Wi-Fi. That puts the admin interface within reach of anyone sharing the local network — guests, tenants, or a compromised device on the same segment. Normally the web interface answers on the local network only, but if remote management has been switched on, it answers from the internet as well.

There is no sign yet of a fix from Tenda, and no statement from the vendor about this flaw. Until one ships, the password on the login page offers no protection against this attack, because the check that is bypassed never looks at the password in the first place.

```callout
tone: red
title: "Treat the admin interface as exposed"
icon: warning
body: |
  If you run a W12, assume anyone who can reach its web interface can administer it. Keep that interface off guest networks and the internet until a firmware update closes the flaw.
```

## What to do now

```steps
title: "Protect a Tenda W12 until a fix ships"
items:
  - title: "Confirm the model and firmware"
    body: "Log in to the web interface and check the firmware version. Version 3.0.0.7, build 4763, is affected."
  - title: "Switch off remote management"
    body: "Make sure the admin interface is not reachable from the internet, and keep it off guest and tenant networks — ideally on a management-only network segment."
  - title: "Review the settings for tampering"
    body: "Look through the LAN, Wi-Fi, firewall and port forwarding settings for changes nobody on your team made. If anything looks altered, reset the unit and configure it from scratch."
  - title: "Change the admin password and Wi-Fi key"
    body: "The password does not stop this attack, but rotate both anyway if the device may have been touched, so a changed key does not stay in unknown hands."
  - title: "Watch for a firmware update"
    body: "Check Tenda's firmware page for the W12 regularly. If no update appears, plan to replace the unit rather than leave an unfixable admin bypass in place."
```

## How it unfolded

```timeline
title: "From disclosure to public record"
items:
  - date: "28 Nov 2026"
    title: "Advisory disclosed"
    body: "The flaw is disclosed and the VulDB entry is created, crediting researcher bazhuayu."
  - date: "29 Nov 2026"
    title: "CVE record published"
    body: "CVE-2026-138274 is published, and the National Vulnerability Database records it the same day with a CVSS 3.1 score of 10.0."
  - date: "30 Nov 2026"
    title: "No fix published"
    tone: red
    body: "No firmware update addressing the flaw has appeared. The proof of concept remains public."
```

## Questions readers ask

```faq
items:
  - summary: "Do attackers need the admin password?"
    body: "No. The login check looks only at the first key of the request body, never at a password or session cookie, so the password is never tested."
  - summary: "Can this be used over the internet?"
    body: "Only if the web interface is reachable from outside — normally it answers on the local network, unless remote management has been switched on."
  - summary: "Is there a patch?"
    body: "No fix has been published as of 30 November 2026. Check Tenda's firmware page for the W12 for an update."
  - summary: "Does changing the admin password help?"
    body: "It does not close the flaw, since the bypassed check never looks at the password. Change it anyway if the settings may have been tampered with, along with the Wi-Fi key."
```
