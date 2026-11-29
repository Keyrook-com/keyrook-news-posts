---
title: "Adobe Experience Manager has two flaws scoring 9.9 — update to 2026.11.29643 now"
summary: "Adobe fixed two code-injection flaws in Experience Manager on 24 November 2026, both scoring 9.9 out of 10. A low-privileged account is enough to run code, so update Cloud Service to 2026.11.29643 or apply the GRANITE-76751 hotfix."
date: "2026-11-25T03:21:00Z"
updated: "2026-11-25T03:23:00Z"
section: "patch-notes"
tags: ["adobe", "experience-manager", "aem", "cve-2026-132877", "cve-2026-123266", "code-injection", "update", "security-patch"]
points:
  - "Two code-injection flaws in Adobe Experience Manager, CVE-2026-132877 and CVE-2026-123266, both score 9.9 out of 10."
  - "A low-privileged account is enough to exploit them, and no click from a victim is needed."
  - "Cloud Service users move to 2026.11.29643; AEM 6.5 and 6.5 LTS take the GRANITE-76751 cumulative hotfix."
cves:
  - { id: "CVE-2026-132877", affects: "Adobe Experience Manager", cvss: 9.9 }
  - { id: "CVE-2026-123266", affects: "Adobe Experience Manager", cvss: 9.9 }
affects:
  - { name: "Adobe Experience Manager" }
image:
  file: "adobe-aem-banner.jpg"
  alt: "The Adobe logo on a red background"
  caption: "Image: Adobe"
sources:
  - { title: "Security update available for Adobe Experience Manager | APSB26-104", publisher: "Adobe", url: "https://www.adobe.com/trust/security/products/experience-manager/apsb26-104.html" }
  - { title: "Adobe Patches Critical CVSS 9.9 RCE in AEM and Campaign", publisher: "SecurityOnline", url: "https://securityonline.info/adobe-security-updates-aem-campaign-rce/" }
---

Adobe has fixed two flaws in Experience Manager that score 9.9 out of 10, the highest rating short of a perfect 10. The update, bulletin APSB26-104, went out on 24 November 2026. Either flaw lets an attacker with a low-privileged account run their own code on the server, and neither needs a victim to click anything. If your organisation runs Experience Manager, this update should go in now, not at the next maintenance window.

![The Adobe logo on a red background](adobe-aem-banner.jpg "Image: Adobe")

## What happened

The two flaws are CVE-2026-132877 and CVE-2026-123266. Both are the same kind of weakness, known as code injection: the application builds a piece of code from input it should not trust, and an attacker can shape that input so the server runs commands of their choosing. The code runs with the rights of the account the application is using at the time, and because the flaw changes the scope of the attack, it can reach beyond the part of the system where it starts.

What makes the pair serious is how little they ask of an attacker. The scores come from a network attack with low complexity, low privileges and no user interaction: a signed-in user with only basic rights is enough. The bulletin covers every supported form of the product. Cloud Service at 2026.10.29251 and earlier moves to 2026.11.29643. AEM 6.5 at Service Pack 26 and earlier takes the cumulative hotfix for GRANITE-76751 for its service pack, and the same hotfix exists for Service Packs 24 and 25. AEM 6.5 LTS at Service Pack 3 and earlier takes the GRANITE-76751 hotfix for its service pack, with versions for Service Packs 1 and 2 as well. The same bulletin also fixes a long list of lower-rated flaws, most of them cross-site scripting issues, and a third critical flaw of a different kind.

Adobe says it is not aware of any exploits in the wild for any of the issues in this update. That is the good news. The bad news is that the two 9.9 flaws are now public, with their details in the bulletin, so the window between patch and attack is usually short.

![Which update each version of Experience Manager needs](adobe-aem-update-steps.png "Two flaws score 9.9 out of 10. No exploits known.")

## What this means for you

Experience Manager runs websites, and many sites give author accounts to a large number of people: marketers, editors, outside agencies. A flaw that only needs a low-privileged account means any one of those accounts is a way in if its password is guessed, phished or shared. Once code runs on the server, the attacker can read what the site can read, change what it publishes, and use the server as a foothold into the rest of the network.

Cloud Service customers are in the better position: Adobe runs the platform, and the fix is a version upgrade. Teams running AEM 6.5 or 6.5 LTS on their own servers carry the work themselves, and the hotfix has to match the service pack already installed, so checking the version first matters.

## What to do

1. **Find your version.** In Cloud Service, check the release in the admin console. On AEM 6.5 or 6.5 LTS, check the service pack in the product information screen.
2. **Cloud Service: move to 2026.11.29643.** Follow Adobe's release notes for the update and confirm the new version is running.
3. **AEM 6.5: install the GRANITE-76751 cumulative hotfix for your service pack.** Service Pack 26, 25 and 24 each have their own download on Adobe's bulletin page.
4. **AEM 6.5 LTS: install the GRANITE-76751 cumulative hotfix for your service pack.** Service Pack 3, 2 and 1 each have their own download.
5. **Test before the live site.** Apply the hotfix on a staging copy first, check that authoring and publishing still work, and then roll it out.
6. **Check the version again after the update.** Confirm Cloud Service reads 2026.11.29643, or that the hotfix appears in the installed packages on 6.5 and 6.5 LTS.

![A spoken summary of what to do](summary.mp3)
