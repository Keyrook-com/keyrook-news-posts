---
title: "Update Adobe Campaign Classic now: seven flaws score 9.9 out of 10"
summary: "Adobe fixed 12 flaws in Campaign Classic on 24 November 2026, seven scoring 9.9 out of 10. A low-privileged account can run code on the mail server. Update 7.4.4 to build 9404 or 7.4.5 to build 9421."
date: 2026-11-25T06:20:00Z
section: patch-notes
tags: [adobe, email, vulnerability, update]
points:
  - "Seven code-injection flaws in Campaign Classic score 9.9 out of 10 and let a low-privileged account run code on the server."
  - "Five more flaws can raise a low-privileged account to higher access, slip past a security check, or plant scripts in web pages."
  - "Update to Campaign Classic 7.4.4 build 9404 or 7.4.5 build 9421. Adobe reports no attacks in the wild yet."
cves:
  - { id: CVE-2026-123342, affects: "Adobe Campaign Classic", cvss: 9.9 }
  - { id: CVE-2026-123722, affects: "Adobe Campaign Classic", cvss: 9.9 }
  - { id: CVE-2026-123723, affects: "Adobe Campaign Classic", cvss: 9.9 }
  - { id: CVE-2026-123986, affects: "Adobe Campaign Classic", cvss: 9.9 }
  - { id: CVE-2026-123987, affects: "Adobe Campaign Classic", cvss: 9.9 }
  - { id: CVE-2026-125675, affects: "Adobe Campaign Classic", cvss: 9.9 }
  - { id: CVE-2026-125676, affects: "Adobe Campaign Classic", cvss: 9.9 }
  - { id: CVE-2026-123721, affects: "Adobe Campaign Classic", cvss: 9.6 }
  - { id: CVE-2026-125717, affects: "Adobe Campaign Classic", cvss: 9.6 }
  - { id: CVE-2026-125716, affects: "Adobe Campaign Classic", cvss: 9.3 }
  - { id: CVE-2026-125718, affects: "Adobe Campaign Classic", cvss: 9.1 }
  - { id: CVE-2026-125723, affects: "Adobe Campaign Classic", cvss: 9.0 }
affects:
  - { name: "Adobe Campaign Classic" }
image:
  file: "adobe-campaign-main.jpg"
  alt: "The Adobe logo on a red background"
  caption: "Image: Adobe"
sources:
  - { title: "Security update available for Adobe Campaign Classic | APSB26-194", publisher: "Adobe", url: "https://www.adobe.com/trust/security/products/campaign/apsb26-194.html" }
  - { title: "Adobe Patches Critical CVSS 9.9 RCE in AEM and Campaign Classic", publisher: "SecurityOnline.info", url: "https://securityonline.info/adobe-security-updates-aem-campaign-rce/" }
---

Adobe Campaign Classic is the software many companies use to send marketing email to millions of customers at once. On 24 November 2026, Adobe published a security update for it that fixes 12 flaws, and seven of them score 9.9 out of 10. The worst of them let an account with only low-level access run its own code on the server that sends the mail. Anyone running Campaign Classic on their own servers should update now.

![The Adobe logo on a red background](adobe-campaign-main.jpg "The Adobe logo.")

"Image: Adobe"

## What happened

Adobe published the fix as bulletin APSB26-194 on 24 November 2026, a Priority 2 update for Campaign Classic on Windows and Linux. It applies to the version companies install and run on their own machines, rather than the hosted service.

The seven flaws scoring 9.9 are all the same kind of weakness: improper control of code generation, known as code injection. They are CVE-2026-123342, CVE-2026-123722, CVE-2026-123723, CVE-2026-123986, CVE-2026-123987, CVE-2026-125675 and CVE-2026-125676. Each one can be reached over the network by an account with low-level privileges, needs no click from a victim, and lets the attacker run code with the same access the Campaign service itself has — with the scope changed, so the code reaches further than the account itself should.

```chart
type: bar
title: Campaign Classic flaws by CVSS score
unit: flaws
source: https://www.adobe.com/trust/security/products/campaign/apsb26-194.html
labels: ["9.9", "9.6", "9.3", "9.1", "9.0"]
series:
  - name: Flaws at each score
    values: [7, 2, 1, 1, 1]
```

The other five flaws are less severe but still rated critical. CVE-2026-125717, a SQL injection flaw scoring 9.6, and CVE-2026-123721, an incorrect authorisation flaw scoring 9.6, can both lift a low-privileged account to higher access. CVE-2026-125716, a reflected cross-site scripting flaw scoring 9.3, and CVE-2026-125723, a stored cross-site scripting flaw scoring 9.0, can plant scripts in pages that other users then open. CVE-2026-125718, a second SQL injection flaw scoring 9.1, can get around a security feature. The CVE records for all twelve flaws were published on 24 November.

One researcher, named edra in Adobe's acknowledgements, reported seven of the twelve flaws, including six of the seven flaws scoring 9.9. Versions 7.4.4 up to build 9403 and 7.4.5 up to build 9420 are affected. The fixed versions are 7.4.4 build 9404 and 7.4.5 build 9421. Adobe says it knows of no attacks using these flaws so far.

Adobe published a second security update the same day, for Experience Manager. That is a separate product with its own bulletin, and its flaws are not covered here.

## What this means for you

Campaign Classic sits at the centre of a company's marketing email: it holds customer contact lists, the content of campaigns, and the credentials that send mail at scale. Code running on that server can read that data, send mail in the company's name, and use the server as a foothold into the rest of the network.

The bar for the attack is low. The attacker only needs an account with limited access — a staff login, a contractor's login, or one taken over through a weak password. No victim has to click a link or open a file, and the attack arrives over the network. That combination is why seven of the flaws score 9.9.

If your company uses Campaign Classic through Adobe's hosted service rather than running it on its own servers, this update is Adobe's to install — but it is still worth asking the team that manages it whether the fix is in. If the server is yours, the update is yours to install.

## What to do

1. **Check the version.** In the Campaign Classic client, look for version 7.4.4 or 7.4.5 and the build number. Builds 9403 and below on 7.4.4, and 9420 and below on 7.4.5, need the update.
2. **Install the fixed build.** Update to 7.4.4 build 9404 or 7.4.5 build 9421, following [Adobe's bulletin](https://www.adobe.com/trust/security/products/campaign/apsb26-194.html). Test the update on a staging server first if you have one, then roll it out.
3. **Limit low-privileged logins until the update is in.** Review who holds a Campaign login and remove accounts that are no longer needed.
4. **Watch the logs.** Look for unusual activity on the Campaign server, especially commands or logins from accounts with limited access.
5. **Check for unexpected changes.** After updating, review user accounts and permissions for changes nobody on the team recognises.

![Four steps to update Adobe Campaign Classic](steps.png "Update in four steps.")

![A spoken summary of what to do](summary.mp3)
