---
title: "Sneeit Framework flaw lets anyone run code on WordPress sites — update to 8.8"
summary: "Sneeit Framework 8.7 and older lets any visitor run code on a WordPress site. Wordfence rates the flaw, disclosed 26 November 2026, at 9.8 out of 10. Update to version 8.8."
date: 2026-11-27T03:00:00Z
section: patch-notes
tags: [wordpress, plugins, vulnerabilities]
points:
  - "Sneeit Framework 8.7 and older lets a visitor with no login run code on the site."
  - "Wordfence rates the flaw 9.8 out of 10, the highest severity band."
  - "Version 8.8 closes the flaw, and site owners should also check for admin accounts they do not recognise."
cves:
  - id: CVE-2026-106125
    affects: "Sneeit Framework, in WordPress"
  - id: CVE-2025-6389
    affects: "Sneeit Framework, in WordPress"
affects:
  - { name: WordPress, logo: wordpress }
sources:
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-106125
    title: "CVE-2026-106125 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://www.wordfence.com/threat-intel/vulnerabilities/id/9654f07e-e595-46d4-b093-5d2ab4389806?source=cve
    title: "Sneeit Framework <= 8.7 - Unauthenticated Remote Code Execution via sneeit_compact_menu_mega_content_callback"
    publisher: "Wordfence"
  - url: https://stackflag.com/vulnerabilities/cve-2026-106125-sneeit-framework
    title: "CVE-2026-106125: Sneeit Framework lets anyone run code remotely"
    publisher: "StackFlag"
  - url: https://thehackernews.com/2025/12/sneeit-wordpress-rce-exploited-in-wild.html
    title: "Sneeit WordPress RCE Exploited in the Wild While ICTBroadcast Bug Fuels Frost Botnet Attacks"
    publisher: "The Hacker News"
image:
  file: "attack-flow.png"
  alt: "Diagram of how the Sneeit flaw lets a visitor run code, and the fix in version 8.8"
  caption: "How the flaw works, and the fix in version 8.8."
related: [security]
---

A flaw in the Sneeit Framework plugin for WordPress lets anyone on the internet run code on a site that has it installed, without logging in. Wordfence, the security firm that reported the flaw, rates it 9.8 out of 10. The fix is version 8.8, and the public record for the flaw, CVE-2026-106125, appeared in the National Vulnerability Database on 27 November 2026.

![Diagram of how the Sneeit flaw lets a visitor run code, and the fix in version 8.8](attack-flow.png "How the flaw works, and the fix in version 8.8.")

## What happened

Wordfence published details of the flaw on 26 November 2026. It sits in the plugin's compact menu feature, which builds drop-down menus for a theme. That feature answers requests from visitors who are not logged in at all. A request can name a function to run and supply the data to run it with, and the plugin carries it out without asking who sent it.

There is no login step, no check that the sender is allowed to do anything on the site, no one-time token, and no list of functions that may be called. The only check is whether the named function exists. An attacker can therefore pick a built-in WordPress function that suits them — for example, the function that creates a user account — and walk away with an administrator account on the site. From there, they can change pages, add code, and redirect visitors.

Every version up to and including 8.7 is affected. Version 8.8 closes the hole: in the vendor's own code for 8.8, the menu function comes from the theme's own settings instead of from the visitor's request, so there is nothing left for an outsider to choose.

No attacks using this exact flaw have been reported so far, and no public proof-of-concept code is known. That is the position now, not a promise — the flaw needs nothing more than a web request, so it is easy to try.

## What this means for you

If a site runs a theme built on Sneeit Framework, the plugin version is what matters. Wordfence counts about 1,700 sites with the plugin installed directly, but the framework ships inside premium themes, so many site owners will have it without ever choosing it themselves. Anyone running such a theme should check.

This is also the second time the same mistake has turned up in this plugin. A near-identical flaw in its article pagination, tracked as CVE-2025-6389, was fixed in version 8.4 in August 2025. Attackers started using it on the day Wordfence disclosed it in November 2025, and Wordfence blocked more than 131,000 attempts against it. The lesson from that round is to update before the flaw becomes a target, not after.

## What to do

1. Update Sneeit Framework to version 8.8. In the WordPress dashboard, open Plugins, find Sneeit Framework, and check its version. If the number is 8.7 or lower, update it. The plugin is bundled with themes, so if no update shows under Plugins, update the theme itself or ask the theme seller for the version with the fixed framework.
2. Look for admin accounts nobody recognises. In the dashboard, open Users, then All Users, and check every account with the Administrator role. If an account is there that nobody on the team created, delete it at once.
3. If a strange admin account turns up, treat the site as already taken over. Restore from a backup made before the account appeared, change the passwords of every remaining administrator, and have the site scanned for added files before putting it back into service.
