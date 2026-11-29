---
title: "Acer Connect M6E router has critical flaws — update it now"
summary: "Acer has fixed seven flaws in its Connect M6E 5G portable router, three scoring a maximum 10 out of 10. Anyone on its Wi-Fi could read device details and delete recordings without a password. Update to firmware M6E_GBL_1.00.000107."
date: 2026-11-24T09:15:00Z
updated: 2026-11-24T09:25:00Z
section: patch-notes
tags: [routers, vulnerability, update]
points:
  - "Three of the seven flaws score 10 out of 10, the highest possible severity."
  - "Anyone connected to the router's Wi-Fi could read device details and delete meeting recordings without a password."
  - "The fix is firmware M6E_GBL_1.00.000107, available now as an over-the-air update."
cves:
  - { id: CVE-2026-9790, affects: "Acer Connect M6E" }
  - { id: CVE-2026-128791, affects: "Acer Connect M6E" }
  - { id: CVE-2026-128798, affects: "Acer Connect M6E" }
affects:
  - { name: "Acer Connect M6E", logo: "acer" }
image:
  file: "acer-connect-m6e-photo.jpg"
  alt: "The Acer Connect M6E 5G Mobile WiFi portable router"
  caption: "The Acer Connect M6E 5G Mobile WiFi. Image: Acer"
sources:
  - { title: "Security Advisory: Firmware Update for Acer Connect M6E 5G Portable Wi-Fi Router", publisher: "Acer", url: "https://community.acer.com/en/en/kb/articles/20236-security-advisory-firmware-update-for-acer-connect-m6e-5g-portable-wi-fi-router" }
  - { title: "CVE-2026-128798 Detail", publisher: "NVD", url: "https://nvd.nist.gov/vuln/detail/CVE-2026-128798" }
  - { title: "CVE-2026-9790 Detail", publisher: "NVD", url: "https://nvd.nist.gov/vuln/detail/CVE-2026-9790" }
  - { title: "CVE-2026-128791 Detail", publisher: "NVD", url: "https://nvd.nist.gov/vuln/detail/CVE-2026-128791" }
---

The Acer Connect M6E is a small portable router that shares a 5G connection over Wi-Fi with up to 20 devices. Acer has now fixed seven security flaws in it, and three of them carry the highest possible severity score. If you own one, update it before you next take it out.

## What happened

Acer published a security advisory for the Connect M6E after an independent researcher, Kornel Wojtasiak, reported the flaws. The advisory was published on 18 November and updated on 19 November. The CVE records for the three worst flaws were published on 23 and 24 November.

The three flaws that score 10 out of 10 all come down to the same problem: parts of the router's own web interface asked for no password at all. Anyone already connected to the router's Wi-Fi could reach them.

First, several of the router's internal endpoints were open to any Wi-Fi client, including pages that reveal whether a SIM card is fitted and the router's device details. That is CVE-2026-9790. Second, any connected Wi-Fi client could fetch device information and the details of stored meeting recordings, again with no login. That is CVE-2026-128798. Third, any connected Wi-Fi client could send a delete request to the meeting-recording endpoint and permanently remove those recordings, with no login and no confirmation. That is CVE-2026-128791.

The advisory lists four more flaws. One lets anyone on the Wi-Fi force a password-change prompt on the next admin login. Another stores the admin password in plain text in one of the router's own app files, where any app with file access could read it. A third, once logged in, exposes the SIM card's phone number and the ID of the mobile tower the router is using, which can reveal where it is. And a system service on the device lets any app send low-level commands to the modem, which can read the device's IMEI, IMSI and SIM card numbers and manage text messages. The router's admin panel also listens on every network interface, including public IPv6 addresses, so its internal endpoints could be reached from the internet.

Routers running firmware up to M6E_GBL_1.00.000079 are affected. Acer has released firmware M6E_GBL_1.00.000107, which fixes all seven flaws and is available now as an over-the-air update. No exploitation of these flaws has been reported.

## What this means for you

The risk here is not someone breaking in from the internet. It is someone who is already on your hotspot's Wi-Fi. That could be a person you shared the password with, a device you no longer trust, or anyone who guessed a weak hotspot password. Once on the network, they needed no password at all to read the router's details or to delete your meeting recordings.

The recordings are the most immediate loss: a delete request removes them permanently, with no recovery. The other flaws are quieter. The SIM phone number and tower ID can show where the router is, and the modem commands can read the identifiers tied to your mobile account. The plain-text admin password matters if the device was ever shared or rooted, since the same password may unlock the settings.

The fix is a single firmware update, and it closes all seven flaws at once. The update is free and takes a few minutes.

## What to do

1. **Open the router's settings.** Connect to the router, open a browser and go to 192.168.76.1 or acer-connect.com.
2. **Install the update.** Go to System Settings, then Firmware Update, and install version M6E_GBL_1.00.000107. Wait for the router to restart.
3. **Set a strong admin password.** Use a long password you do not use anywhere else. If you used the old admin password on another service, change it there too.
4. **Keep the hotspot password private.** Only share the Wi-Fi password with devices you trust, and change it if you have shared it widely.
5. **Check your recordings.** After updating, look through your meeting recordings to confirm nothing is missing.

![Four steps to update your Acer Connect M6E router](steps.png)

![A spoken summary of what to do](summary.mp3)
