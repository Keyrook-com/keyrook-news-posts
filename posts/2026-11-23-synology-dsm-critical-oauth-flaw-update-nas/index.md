---
title: "Synology fixes critical DSM flaw — update your NAS now"
summary: "Synology fixed a critical flaw in DiskStation Manager that lets a remote attacker read or write files on a NAS without logging in. Update DSM 7.4 to 7.4.1-90080-2 or DSM 7.3 to 7.3.2-86009-6."
date: 2026-11-23T15:44:00Z
section: patch-notes
tags: [nas, vulnerability, update]
cves: [{ id: CVE-2026-120382, affects: "Synology DSM" }]
points:
  - "A critical flaw in Synology DSM lets a remote attacker read or write files on a NAS without logging in."
  - "Fixed builds are out for DSM 7.4 and 7.3; older versions should upgrade to 7.3.2-86009-6 or switch off the OAuth Service package."
  - "Synology says no exploitation has been observed, and the flaw is not in CISA's exploited list."
affects:
  - { name: Synology DSM, logo: synology }
image:
  file: "main.png"
  alt: "What the Synology DSM flaw does, and the fixed versions"
  caption: "Severity 9.8 out of 10. No exploitation has been observed."
sources:
  - url: https://www.synology.com/en-global/security/advisory/Synology_SA_26_21
    title: "Synology_SA_26_21"
    publisher: "Synology"
  - url: https://www.rescana.com/post/synology-dsm-oauth-cve-2026-120382-nginx2root-patch-now
    title: "Synology DSM OAuth Flaw (CVE-2026-120382) and NGINX2Root Fixes: Patch DSM Now"
    publisher: "Rescana"
---

Synology has fixed a critical flaw in DiskStation Manager (DSM), the software that runs its NAS devices, that lets a remote attacker read or write files on a device without logging in. The flaw, tracked as CVE-2026-120382, is rated 9.8 out of 10. Fixed builds are out for DSM 7.4 and 7.3. If your NAS is on an older version, upgrade to 7.3 or switch off the OAuth Service package now.

## What happened

The flaw sits in the OAuth API of DSM, the part that lets third-party apps reach DSM services through tokens instead of passwords. A specially crafted request can be executed as a system command, so an attacker who can reach the device over the network can read or write arbitrary files and stop the device responding. No login and no click are needed.

Synology published advisory SA-26:21 on 19 November, and the fixed builds for DSM 7.4 and 7.3 followed on 20 November. The CVE record was published on 23 November.

Fixed builds are out for two versions: DSM 7.4.1-90080-2 and DSM 7.3.2-86009-6. For DSM 7.2.2 and 7.2.1, no fixed build exists yet, and Synology recommends upgrading to 7.3.2-86009-6. For DSM 7.1 and BeeStation OS 1.5, the fix is still ongoing. Not affected: DSM Enterprise 1.0, SRM 1.2 and 1.3, and APM 1.2 and 2.0.

Synology's mitigation, whatever version you run, is to deactivate the OAuth Service package.

No exploitation has been observed, Synology says, and the flaw is not in CISA's Known Exploited Vulnerabilities catalog. Synology has not published the vulnerable endpoint or any request pattern.

## What this means for you

If your Synology NAS can be reached from the internet, anyone who can reach it can try this flaw: no password, no click. The files on the device are what is at risk — photos, documents, backups.

If your NAS is only on your home network, the risk is lower, but anything that gets onto that network could still reach it. Update anyway.

The fix is a DSM update, not a package update. Check your build first, in Control Panel, then Info Center, then General.

If you are on 7.2 or 7.1, there is no fixed build for your version yet. The official advice is to upgrade to 7.3, and to switch off the OAuth Service package in the meantime.

## What to do

![Update your Synology NAS](steps.png "Check your DSM version, install the fixed build, switch off OAuth Service on older DSM, upgrade 7.2 to 7.3.")

1. Find your DSM version: Control Panel, then Info Center, then General. It looks like "DSM 7.2.2-72806 Update 3".
2. On DSM 7.4, install 7.4.1-90080-2 or above; on DSM 7.3, install 7.3.2-86009-6 or above. Go to Control Panel, then Update & Restore. Back up your data first, and expect a restart.
3. On DSM 7.2.2, 7.2.1, 7.1 or BeeStation OS 1.5, deactivate the OAuth Service package now: Package Center, then Installed, then OAuth Service, then Stop. Then plan the upgrade to 7.3.2-86009-6 or above.
4. If your NAS is reachable from the internet, limit that exposure while you update: close port forwards you do not need.

![A spoken summary of what to do](summary.mp3)
