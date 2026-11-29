---
title: "Upsell Funnel Builder flaw lets anyone inject scripts into WooCommerce checkout pages — update to 3.1.8"
summary: "Wordfence disclosed on 27 November an unauthenticated stored cross-site scripting flaw (CVE-2026-136995, scored 7.2) in Upsell Funnel Builder for WooCommerce. Update to 3.1.8."
date: 2026-11-28T15:00:00Z
section: patch-notes
tags: [wordpress, woocommerce, xss, patch]
layout: standard
accent: blue
kicker: "Update now"
points:
  - "Upsell Funnel Builder for WooCommerce up to 3.1.7 lets unauthenticated attackers store scripts in order-bump form fields."
  - "The flaw is CVE-2026-136995, scored 7.2, and the injected script runs whenever anyone opens the affected page."
  - "Version 3.1.8, released 26 November, fixes the flaw and cleans stored values."
  - "Update now, then check stored order-bump data for injected scripts."
cves:
  - id: CVE-2026-136995
    affects: "Upsell Funnel Builder for WooCommerce"
    cvss: 7.2
affects:
  - name: "WooCommerce"
    logo: "woocommerce"
image:
  file: "upsell-funnel-builder-settings.png"
  alt: "The Upsell Funnel Builder settings page in the WordPress admin"
  caption: "Image: WordPress.org"
sources:
  - url: https://www.wordfence.com/threat-intel/vulnerabilities/wordpress-plugins/upsell-order-bump-offer-for-woocommerce/upsell-funnel-builder-for-woocommerce-317-unauthenticated-stored-cross-site-scripting-via-form-data-parameter
    title: "Upsell Funnel Builder for WooCommerce <= 3.1.7 - Unauthenticated Stored Cross-Site Scripting via 'form_data' Parameter"
    publisher: "Wordfence"
  - url: https://www.cve.org/CVERecord?id=CVE-2026-136995
    title: "CVE-2026-136995"
    publisher: "CVE.org"
  - url: https://wordpress.org/plugins/upsell-order-bump-offer-for-woocommerce/
    title: "Upsell Funnel Builder for WooCommerce – Create Upsells, Cross-Sells, Order Bumps, Frequently Bought, and Popups."
    publisher: "WordPress.org"
---

A flaw in a WooCommerce upsell plugin lets any visitor plant a script in a store's checkout pages — no account, no login, no purchase needed. Wordfence disclosed the flaw, CVE-2026-136995, on 27 November, and the fix is already out: version 3.1.8 of Upsell Funnel Builder for WooCommerce, released 26 November. If the plugin runs on a store, update it now, then check the stored order-bump data for anything that should not be there.

```stats
wide: true
caption: "Figures from Wordfence, CVE.org and WordPress.org"
items:
  - value: "7.2"
    label: "CVSS score"
    note: "High severity"
    tone: red
  - value: "2,000+"
    label: "Active installs"
    note: "WordPress.org count"
    tone: blue
  - value: "3.1.7"
    label: "Affected versions"
    note: "All versions up to and including 3.1.7"
    tone: yellow
  - value: "3.1.8"
    label: "Fixed version"
    note: "Released 26 November 2026"
    tone: green
```

## How the flaw works

Upsell Funnel Builder, made by WP Swings, adds post-purchase upsells, order bumps, cross-sells and popups to a WooCommerce store. Its order-bump feature lets shoppers fill in custom form fields at checkout. The plugin did not clean that input properly, and did not escape it properly when the page was shown again — so a script submitted through the `form_data` field was saved and then ran in the browser of anyone who opened the affected page.

What makes this one worse than a typical cross-site scripting bug is that the door was open to everyone. The security token guarding the vulnerable endpoint is sent out to any visitor who loads a cart, checkout or shortcode page, so an attacker needs no account at all. And because the script is stored rather than reflected, it keeps firing: every shopper — and every admin — who opens the injected page runs it. With the scope changed, a script running in an admin's session can act with that admin's privileges.

## What version 3.1.8 changes

The 3.1.8 changelog lists the matching fixes alongside new features: order-bump custom form fields are sanitised and old stored values are cleaned; output is escaped in upsell shortcodes, the timer and Elementor widgets; upsell offer pages, shortcodes and accept/reject requests are now checked against the order, funnel, offer and token; and admin actions and bump delete/clone links now require both a token and the right capability.

The flaw was reported by researcher Mohamed Amgad Khater. The CVE record, assigned by Wordfence, was published on 27 November, and the NVD record followed the same day with a 7.2 score.

## What to do now

```steps
title: "What to do now"
items:
  - title: "Update to 3.1.8"
    body: "In the WordPress admin, update Upsell Funnel Builder for WooCommerce to version 3.1.8 or newer. Do not rely on the new features in 3.1.8 to protect an older install — the fix is in the update itself."
  - title: "Check stored order-bump data"
    body: "Look over the custom form values saved by order bumps for script tags or JavaScript. Version 3.1.8 cleans old stored values, but check the pages themselves too — a script already stored will have run for anyone who opened them."
  - title: "Look for unexpected admin activity"
    body: "A stored script that ran in an admin session could have made changes. Check for new admin users, changed settings or unfamiliar orders, and review recent activity in the WordPress admin."
  - title: "Clear caches after updating"
    body: "If the store uses a page cache or a content delivery network, clear it after the update so no cached copy of an injected page keeps serving the old script."
```

The plugin has around 2,000 active installs — a modest audience, but every one of those stores takes payments through the same checkout pages the flaw touches. An unauthenticated flaw in a payment-adjacent page is worth the few minutes an update takes.
