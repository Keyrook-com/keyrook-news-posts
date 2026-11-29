---
title: "D-Link DWM-222W ships with a built-in admin password — update to firmware v1.02.04"
summary: "TWCERT/CC disclosed on 27 November 2026 that the D-Link DWM-222W (hardware revision B1) ships with a built-in admin password, letting anyone on the same network read every password stored on it. Firmware v1.02.04 removes it."
date: 2026-11-27T11:30:00Z
section: patch-notes
tags: [d-link, firmware, routers]
points:
  - "Anyone on the same network can use the built-in admin account to download the device's config backup."
  - "That backup holds the passwords for every account on the device in plain text."
  - "Firmware v1.02.04 removes the built-in account — install it, then change every password."
cves:
  - id: CVE-2026-137704
    affects: "DWM-222W, hardware revision B1"
    cvss: 8.8
affects:
  - { name: "D-Link DWM-222W" }
image:
  file: "dwm-222w.png"
  alt: "A white D-Link DWM-222W 4G USB adapter"
  caption: "Image: D-Link"
sources:
  - url: https://www.twcert.org.tw/en/cp-139-11441-74c3c-2.html
    title: "D-Link DWM-222W - Use of Hard-coded Credentials"
    publisher: "TWCERT/CC"
  - url: https://nvd.nist.gov/vuln/detail/cve-2026-137704
    title: "CVE-2026-137704 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://www.dlink.com/en/products/dwm-222w-4g-lte-ax300-wifi-6-usb-adapter
    title: "DWM-222W 4G LTE AX300 Wi-Fi 6 USB Adapter"
    publisher: "D-Link"
---

Taiwan's computer emergency response team published an advisory on 27 November 2026 about a pocket-sized 4G adapter: the D-Link DWM-222W. Hardware revision B1 of the adapter, running firmware v1.02.00 or older, ships with an admin account baked into its firmware. Anyone on the same network can sign in with that account and download the device's configuration backup, which holds the passwords for all user accounts in readable plain text. The flaw is tracked as CVE-2026-137704 and scored 8.8 out of 10. D-Link has released firmware v1.02.04 to remove the built-in account.

![A white D-Link DWM-222W 4G USB adapter](dwm-222w.png "Image: D-Link")

## What happened

TWCERT/CC published the advisory, TVN-202611008, on 27 November 2026. It describes a hard-coded credentials flaw, listed as CWE-798: the firmware carries an administrator account that was never meant to be changed or removed, and anyone who knows it can use it. An attacker on the same local network needs no account of their own and no click or download from the owner. They ask the device for its configuration backup, and the device hands over a file with every account password readable as plain text.

The record in the National Vulnerability Database was published the same day, 27 November 2026, with the same score of 8.8. The advisory names firmware v1.02.00 and earlier on hardware revision B1 as affected, and firmware v1.02.04 as the fix. It does not report the flaw being used in attacks.

## What this means for you

Keep the scope in mind. This is one hardware revision, B1, of one model, the DWM-222W. If the label on your adapter says a different revision, or your firmware is already v1.02.04 or newer, this does not apply to you. The attacker also has to be on the same network as the adapter — this is not something a stranger on the internet can reach directly.

On a shared network, though, the built-in account is full admin access. A home network, an office network, or a hotspot the adapter itself is serving all count. And because the backup exposes passwords in plain text, updating alone is not enough: every password the device stored could already have been read out of a backup, so change them all after the update.

## What to do

![Four steps: check the label, install firmware v1.02.04, change every password, keep config backups private](steps.png "Update first, then change the passwords.")

1. Check the label on the DWM-222W for the model and hardware revision, and check the firmware version in the admin page. If it is hardware B1 on firmware v1.02.00 or older, it needs the update.
2. Get firmware v1.02.04 from [D-Link's DWM-222W page](https://www.dlink.com/en/products/dwm-222w-4g-lte-ax300-wifi-6-usb-adapter) and install it, or use the device's own firmware update if it offers one. Keep the adapter plugged in and powered while it updates.
3. After the update, change the admin password and the Wi-Fi password, and every other password stored on the device. The old ones may already have been read out of a backup.
4. Treat any configuration backup file as sensitive: keep it somewhere private, and do not share it or leave it on a shared drive.
