---
title: "Genetec Security Center has a critical sign-in flaw — update if you use an external identity provider"
summary: "Genetec fixed a critical flaw in Security Center on 23 November 2026, CVE-2026-124284, scoring 9.8 out of 10. It affects on-premises systems that sign users in through an external identity provider — update the Directory servers now."
date: "2026-11-25T03:21:00Z"
updated: "2026-11-25T03:23:00Z"
section: "patch-notes"
tags: ["genetec", "security-center", "cve-2026-124284", "authentication", "oidc", "saml", "update", "security-patch"]
points:
  - "CVE-2026-124284, scoring 9.8 out of 10, can let an attacker sign in to Genetec Security Center as another user."
  - "Only on-premises systems that authenticate through an external identity provider are affected; native sign-in and Active Directory are not."
  - "Update to 5.10.4.34, 5.11.3.32, 5.12.2.25, 5.13.3.11 or 5.14.1.4, and only the servers hosting the Directory role need the hotfix."
cves:
  - { id: "CVE-2026-124284", affects: "Genetec Security Center", cvss: 9.8 }
affects:
  - { name: "Genetec Security Center" }
image:
  file: "genetec-security-center-versions.png"
  alt: "The fixed versions of Genetec Security Center 5.10 to 5.14"
  caption: "The fixed version for each Security Center line, from Genetec's advisory of 23 November 2026."
sources:
  - { title: "Authentication vulnerability impacting Security Center 5.10+, SaaS, and AMS systems", publisher: "Everon", url: "https://www.everonsolutions.com/product-notices" }
  - { title: "Resolved vulnerabilities in Security Center 5.14.1.0", publisher: "Genetec", url: "https://techdocs.genetec.com/r/en-US/Security-Updates-for-Security-Center-5.14/Resolved-vulnerabilities-in-Security-Center-5.14.1.0" }
---

Genetec has fixed a critical flaw in Security Center, the software that runs cameras, doors and alarms in offices, shops, airports and factories. The flaw, CVE-2026-124284, scores 9.8 out of 10 and can let an attacker sign in as another user. The advisory went out on 23 November 2026. It only affects systems that sign users in through an outside identity provider, so the first thing to check is how your system handles sign-in.

## What happened

The flaw sits in the way Security Center handles sign-in through external identity providers. When a system uses OpenID Connect, SAML 2.0, or Microsoft's Active Directory Federation Services with WS-Trust or WS-Federation, an attacker with no account can, under specific conditions, get hold of sign-in credentials and enter the system with the rights of an affected user. Genetec describes the underlying weakness as credentials that are not protected well enough, and notes that a particular combination of conditions has to line up, which makes a successful attack less likely than the score alone suggests.

The flaw was reported through Genetec's bug bounty programme. There is no evidence it has been exploited.

Not every Security Center system is affected. The native sign-in built into Security Center is not affected, and neither are systems that authenticate against Active Directory directly. Only the external identity provider paths listed above open the flaw. Genetec's cloud systems — Security Center SaaS, Security Center SaaS Classic and AutoVu Managed Services — have already been patched, and cloud customers need to do nothing.

On-premises systems from version 5.10 to 5.14 are affected, and each line has its own fixed version:

![The fixed version for each Security Center line](genetec-security-center-versions.png "Only when signing in through an external identity provider.")

Only the servers that host the Directory role need the update. Other servers in the system, such as expansion servers and workstations, do not need it. The hotfix comes from the Genetec Portal, which needs a login.

## What this means for you

Security Center is not a consumer app. It matters to the people who run buildings and the people who work in them. A sign-in flaw in this software means an attacker could watch cameras, open doors or change settings while appearing to be a legitimate user. The saving grace is the narrow scope: the flaw only bites when sign-in goes through an outside identity provider, and many sites use Active Directory or the built-in sign-in instead, which are not affected.

The other thing worth knowing is the fix is small. One role, on a limited set of servers, with a hotfix matched to the version already installed. The work is in checking the version and the sign-in method first, because a system on the wrong method needs nothing at all.

## What to do

1. **Check your version and your sign-in method.** In Security Center, find the installed version and whether users sign in through an external identity provider using OpenID Connect, SAML 2.0 or ADFS.
2. **If you use native sign-in or Active Directory, nothing is needed.** Those paths are not affected. Cloud customers are already patched.
3. **Download the hotfix for your version from the Genetec Portal.** Version 5.10 takes 5.10.4.34, 5.11 takes 5.11.3.32, 5.12 takes 5.12.2.25, 5.13 takes 5.13.3.11, and 5.14 takes 5.14.1.4 or 5.14.2.0.
4. **Back up the Directory database and configuration files first.** A backup is the way back if the update goes wrong.
5. **Install the hotfix only on the servers hosting the Directory role.** Leave expansion servers and workstations alone.
6. **Test sign-in after the update.** Sign in through the external provider, check that cameras still record, and confirm the version reads the fixed number.
7. **If you cannot update yet, reduce the risk.** Limit software development kit access to the users who need it, set the shortest practical lifetime for identity tokens that your provider supports, and review account permissions so nobody holds more access than the job needs.

![The update in four steps](genetec-update-steps.png "Check the version, download the hotfix, back up, then install on Directory servers only.")

![A spoken summary of what to do](summary.mp3)
