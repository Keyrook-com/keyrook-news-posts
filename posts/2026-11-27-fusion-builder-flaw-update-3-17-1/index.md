---
title: "Fusion Builder flaw lets logged-in users attack WordPress sites — update to 3.17.1"
summary: "Patchstack disclosed a PHP object injection flaw in Fusion Builder on 26 November 2026, scored 8.8 out of 10. Every version before 3.17.1 is affected, and a public proof of concept appeared the same day. Update to 3.17.1 or later."
date: "2026-11-27T12:04:00Z"
section: "patch-notes"
tags: ["wordpress", "avada", "fusion-builder"]
points:
  - "A flaw in Fusion Builder, the page builder bundled with Avada, lets a logged-in user with low privileges attack the site."
  - "Patchstack scored it 8.8 out of 10, and a public proof of concept appeared on 26 November."
  - "Update Fusion Builder to 3.17.1 or later — it arrives with the Avada theme update."
cves:
  - id: "CVE-2026-133525"
    affects: "Fusion Builder, in Avada for WordPress"
    cvss: 8.8
affects:
  - name: "Fusion Builder"
  - name: "WordPress"
    logo: "wordpress"
sources:
  - url: "https://patchstack.com/database/wordpress/plugin/fusion-builder/vulnerability/wordpress-fusion-builder-plugin-3-17-1-php-object-injection-vulnerability"
    title: "PHP Object Injection in WordPress Fusion Builder Plugin"
    publisher: "Patchstack"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-133525"
    title: "CVE-2026-133525 Detail"
    publisher: "NIST National Vulnerability Database"
image:
  file: "avada-builder.png"
  alt: "The Fusion Builder editor inside Avada, with its element options panel open"
  caption: "Image: Avada"
---

Fusion Builder, the page builder that ships with the Avada WordPress theme, has a serious flaw that lets a logged-in user with only low-level access attack the site behind it. Patchstack disclosed the flaw, tracked as CVE-2026-133525, on 26 November 2026, and a public proof of concept appeared the same day. The fix is version 3.17.1, and every earlier version is affected.

![The Fusion Builder editor inside Avada, with its element options panel open](avada-builder.png "The Fusion Builder editor inside Avada. Image: Avada")

## What happened

Fusion Builder takes data sent by a logged-in user and turns it back into a PHP object without checking it first — a deserialization flaw, listed as CWE-502. An attacker with a low-privilege account, such as a member, customer or contributor login, can send a crafted request that makes the server run actions it was never meant to run. In the worst case that means taking over the site: changing content, stealing data or planting malicious code.

Patchstack, which disclosed the flaw on 26 November, scored it 8.8 out of 10. The United States National Vulnerability Database published its record the same day, and a public proof of concept — working example code — appeared on GitHub hours later. The researcher credited with the find is nh4tvd, through the Patchstack bug bounty programme.

## What this means for you

If your site runs Avada, it almost certainly runs Fusion Builder. The builder is bundled with the theme, so many site owners never installed it separately and may not think of it as a plugin to update.

The flaw needs a login, so a site with no accounts beyond its administrators is a harder target. But any site that lets people register — members, customers, forum users, contributors — hands an attacker the low-privilege account the flaw needs. With a public proof of concept now circulating, the window between disclosure and exploitation is short: this is the kind of flaw that gets swept up into mass-exploit campaigns, which probe thousands of sites at a time regardless of size.

## What to do

![Four steps to update Fusion Builder to 3.17.1](steps.png "Check your version, update Avada, confirm 3.17.1, review logins.")

1. Check which version you run. In the WordPress admin, open Plugins and look for Fusion Builder. Anything below 3.17.1 is affected.
2. Update Avada. Fusion Builder is bundled with the theme, so the fix arrives with the Avada theme update — install the latest Avada release, which brings Fusion Builder 3.17.1 or later.
3. Confirm the new version. After updating, check the plugin version again and make sure it reads 3.17.1 or higher.
4. Review logins and recent activity. If your site lets members or customers log in, look over recent account activity and any new accounts you do not recognise. If you find anything odd, change the affected passwords and ask your host or developer for help.

If you cannot update right away, ask your hosting provider or web developer for help in the meantime — but do not leave it. The fix is out, the flaw is public, and the update is the only thing that closes it.
