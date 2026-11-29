---
title: "Update Office now: a Visio flaw lets attackers run code with no sign-in"
summary: "Microsoft fixed a critical Visio flaw on 24 November 2026, scored 9.8 out of 10, that lets an attacker run code over a network with no sign-in and no action from the user. Update Office LTSC 2021 and 2024 builds below the fixed versions."
date: 2026-11-25T11:55:00Z
section: "patch-notes"
tags: ["microsoft", "office", "visio", "security-update"]
points:
  - "Microsoft published a fix on 24 November 2026 for a critical flaw in Visio, scored 9.8 out of 10."
  - "An attacker can reach it over a network, with no sign-in and no action from the user."
  - "Office LTSC 2021 and 2024 below the fixed builds, and Microsoft 365 Apps, need the update."
cves:
  - id: "CVE-2026-112732"
    affects: "Microsoft Office Visio"
    cvss: 9.8
affects:
  - name: "Microsoft Office Visio"
image:
  file: "visio-logo.png"
  alt: "The Microsoft Visio logo, a blue square with a white V and diagram shapes"
  caption: "Image: Wikimedia Commons"
sources:
  - url: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-112732"
    title: "Microsoft Office Visio Remote Code Execution Vulnerability"
    publisher: "Microsoft Security Response Center"
  - url: "https://www.cve.org/CVERecord?id=CVE-2026-112732"
    title: "CVE-2026-112732"
    publisher: "CVE Program"
  - url: "https://www.tenable.com/plugins/nessus/380227"
    title: "Security Updates for Microsoft Visio Products C2R (November 2026)"
    publisher: "Tenable"
related: ["security"]
---

Microsoft has fixed a critical flaw in Visio, the diagramming app in Office, that could let an attacker run their own code on a computer over a network. The flaw, published on 24 November 2026, carries a severity score of 9.8 out of 10, and it needs no sign-in and no action from the person at the keyboard. Anyone with Visio through Microsoft 365 Apps or the LTSC editions of Office should install the update.

![The Microsoft Visio logo, a blue square with a white V and diagram shapes](visio-logo.png "Image: Wikimedia Commons")

## What happened

Microsoft published its advisory for CVE-2026-112732 on 24 November 2026, and the public CVE record followed the same day. The flaw is a double-free memory error, listed as CWE-415, in Visio: the app releases the same piece of memory twice, and an attacker who can reach it over a network can turn that mistake into running code of their choosing.

The severity score reflects how little the attacker needs: network access, low complexity, no account, and no click from the user. Three Office products are affected: Microsoft 365 Apps for Enterprise, Office LTSC 2021, and Office LTSC 2024. The fixed builds are 16.0.14334.21048 for LTSC 2021 and 16.0.17932.21140 for LTSC 2024, with the current Microsoft 365 Apps release carrying the fix.

No attacks using the flaw have been reported, and it does not appear on CISA's list of flaws known to be used in attacks. Tenable's scan data for the November Visio updates lists the same flaw among the fixes to apply.

## What this means for you

Visio is the app many workplaces use to draw network diagrams, floor plans and organisation charts, so it sits on a lot of office computers even when people rarely open it themselves. The flaw needs nothing from the user, which is why its score sits near the top of the scale. That does not mean every computer is about to be attacked: no exploitation has been reported, and the fix is already out.

The risk sits with machines that stay unpatched, where the flaw remains open to anyone who can reach the app over the network. If Visio came with your Office install, updating Office closes it. There is nothing else to switch off or set.

## What to do

Visio runs on Windows, so these steps are for a Windows computer:

1. Open any Office app, such as Word.
2. Select File, then Account.
3. Under Product Information, choose Update Options, then Update Now.
4. Wait for the update to finish, then restart the app if asked.
5. Check the version on the same Account page, under About. The build number should be at or above the fixed build for your edition: 16.0.14334.21048 for Office LTSC 2021, or 16.0.17932.21140 for Office LTSC 2024. Microsoft 365 Apps should show a November 2026 build or later.

![Four steps to update Office and check the build number](update-steps.png "Update Office, then check the build number.")

If updates are managed by your workplace, the fix may arrive through your IT team instead. Check with them if Update Now is greyed out, and do not put off the restart the update asks for.
