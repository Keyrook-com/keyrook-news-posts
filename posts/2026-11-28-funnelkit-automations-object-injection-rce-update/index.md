---
title: "FunnelKit Automations flaw lets attackers run code on WooCommerce sites — update now"
summary: "Patchstack disclosed a 9.8-rated flaw in FunnelKit Automations on 24 November 2026. Versions up to 3.9.0.1 let attackers run code on a WooCommerce site without logging in; update to 3.9.0.2."
date: "2026-11-28T00:15:00Z"
section: "patch-notes"
tags: ["wordpress", "woocommerce", "plugins"]
points:
  - "A flaw in FunnelKit Automations lets an attacker run code on a site without an account."
  - "Versions up to and including 3.9.0.1 are affected; 3.9.0.2 closes the hole."
  - "Update the plugin now, or switch it off until you can."
cves:
  - id: CVE-2026-131767
    affects: "FunnelKit Automations, WordPress plugin for WooCommerce"
    cvss: 9.8
affects:
  - name: "FunnelKit Automations"
sources:
  - url: "https://patchstack.com/database/wordpress/plugin/wp-marketing-automations/vulnerability/wordpress-funnelkit-automations-plugin-3-9-0-1-php-object-injection-vulnerability?_s_id=cve"
    title: "WordPress FunnelKit Automations Plugin <= 3.9.0.1 - PHP Object Injection Vulnerability"
    publisher: "Patchstack"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-131767"
    title: "CVE-2026-131767 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: "https://wordpress.org/plugins/wp-marketing-automations/"
    title: "FunnelKit Automations – Email Marketing Automation and CRM for WordPress & WooCommerce"
    publisher: "WordPress.org"
image:
  file: "funnelkit-automations-banner.png"
  alt: "FunnelKit Automations banner showing an abandoned-cart automation workflow"
  caption: "Image: FunnelKit"
related: ["security"]
---

A flaw in FunnelKit Automations, a WordPress plugin that runs marketing automation for WooCommerce shops, lets an attacker run code on a site without logging in. Patchstack disclosed the flaw on 24 November 2026, and the US National Vulnerability Database published the record for it, CVE-2026-131767, two days later, rating it 9.8 out of 10. The plugin's maker has fixed it in version 3.9.0.2, and anyone running the plugin should update now.

![FunnelKit Automations banner showing an abandoned-cart automation workflow](funnelkit-automations-banner.png "FunnelKit Automations banner. Image: FunnelKit")

## What happened

The plugin takes data sent to the site and turns it back into PHP objects without checking it first, a weakness known as deserialization of untrusted data. An attacker can send a crafted request carrying a malicious object, and the site runs the code inside it. No account on the site is needed, and no click from a shop owner or a customer is needed either.

The flaw, tracked as CVE-2026-131767, affects every version of FunnelKit Automations up to and including 3.9.0.1. It was reported by security researcher Khaled Abdelli. Version 3.9.0.2 closes the hole, and the plugin page on WordPress.org now lists 3.9.0.2 as the current version.

## What this means for you

If you run a WooCommerce shop with FunnelKit Automations switched on, your site is open to this attack until you update. An attacker who can run code on your site can read or change orders and customer details, add admin accounts, redirect checkout pages, or use the site to attack visitors. Because no login is required, the flaw can be probed automatically, at scale, by anyone who finds a shop running an old version.

If you only shop on a WooCommerce site, rather than running one, there is nothing for you to do. The risk sits with the shop, not with the customer, though a compromised shop can still put its customers' details at risk.

## What to do

1. In the WordPress admin area, open Dashboard, then Updates, and update FunnelKit Automations to 3.9.0.2 or later. The plugin page on [WordPress.org](https://wordpress.org/plugins/wp-marketing-automations/) lists 3.9.0.2 as the current version.
2. If you cannot update right away, deactivate the plugin until you can. A switched-off plugin cannot be reached by the attack.
3. After updating, check the site for signs of tampering: new admin accounts you did not create, pages or prices that changed on their own, and checkout pages that send shoppers elsewhere.
4. If anything looks wrong, restore the site from a backup made before 24 November 2026, change the passwords of every admin account, and ask your host to check the server for files that should not be there.
