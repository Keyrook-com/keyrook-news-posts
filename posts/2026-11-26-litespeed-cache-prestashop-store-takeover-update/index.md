---
title: "Update LiteSpeed Cache for PrestaShop now: a flaw can hand attackers your store"
summary: "LiteSpeed fixed a critical flaw (CVE-2026-129968, scored 9.3) in its Cache plugin for PrestaShop on 25 November 2026. Versions before 1.6.2 let anyone take over a store — update to 1.6.2 now."
date: 2026-11-26T11:55:00Z
section: patch-notes
tags: [prestashop, litespeed, plugins, ecommerce]
points:
  - "A flaw scored 9.3 out of 10 lets anyone reach a store without signing in."
  - "Update LiteSpeed Cache for PrestaShop to version 1.6.2."
  - "Check admin accounts and recent orders for signs of tampering."
cves:
  - id: CVE-2026-129968
    affects: "LiteSpeed Cache for PrestaShop"
    cvss: 9.3
affects:
  - name: "LiteSpeed Cache for PrestaShop"
sources:
  - url: https://cert.pl/en/posts/2026/11/CVE-2026-129968/
    title: "Vulnerability in LiteSpeed Cache Plugin for Prestashop software"
    publisher: "CERT Polska"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-129968
    title: "CVE-2026-129968 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://www.litespeedtech.com/products/cache-plugins/prestashop-acceleration/download
    title: "LiteSpeed Cache for PrestaShop"
    publisher: "LiteSpeed Technologies"
image:
  file: "litespeed-cache-management.png"
  alt: "The LiteSpeed Cache management screen in a PrestaShop back office"
  caption: "Image: LiteSpeed Technologies"
related: [security]
---

A free plugin that speeds up PrestaShop stores has a critical flaw, and the fix is already out. LiteSpeed Cache for PrestaShop keeps ready-made copies of shop pages so they load faster — but it also lets anyone on the internet send a crafted request that the store's server then treats as its own instructions. CERT Polska, Poland's national computer emergency team, disclosed the flaw on 25 November 2026 and scored it 9.3 out of 10. Every version before 1.6.2 is affected, and version 1.6.2 closes it.

![The LiteSpeed Cache management screen in a PrestaShop back office](litespeed-cache-management.png "Image: LiteSpeed Technologies")

## What happened

CERT Polska published its advisory on 25 November 2026 for CVE-2026-129968, a flaw in LiteSpeed Cache Plugin for PrestaShop. The plugin reads a value called "pd" from each incoming web request and uses it to pick a page template, but never checks that the value really names a template file — one ending in .tpl. A request carrying a value chosen by an attacker can therefore make the server run attacker content as if it were part of the shop itself.

No sign-in is needed. Anyone who can reach the store's web address can try it, and a successful attempt can end with the attacker running the store: changing prices, creating admin accounts, and reading customer and payment records. CERT Polska classes the weakness as template injection (CWE-1336). The flaw was reported to CERT Polska by Karol Susicki of DIVEZONE.PL, and LiteSpeed fixed it in version 1.6.2.

![How the flaw works, in four steps: a crafted request, an unchecked value, the server rendering attacker content, and full control of the store](how-the-flaw-works.png "A crafted request can end with full control of the store.")

## What this means for you

If you run a PrestaShop store with LiteSpeed Cache installed, your shop is exposed until you update. The flaw does not need a password, so it can be tried against any store that answers on the web. An attacker who gets in can alter what customers see and buy, add accounts with full admin rights, and reach the customer and payment data the shop holds.

Shoppers do not need to do anything themselves — but if you buy from a small PrestaShop store, this is a good week to watch your card statements for charges you do not recognise. Stores that do not use the LiteSpeed Cache plugin are not affected by this flaw.

## What to do

1. Update LiteSpeed Cache for PrestaShop to version 1.6.2 or later. In the PrestaShop back office, go to Modules, find LiteSpeed Cache, and install the update — or [download version 1.6.2 from LiteSpeed](https://www.litespeedtech.com/products/cache-plugins/prestashop-acceleration/download) and install it by hand. Check the module list afterwards to confirm the version number reads 1.6.2 or higher.
2. Look for accounts you do not recognise. In the back office, open Advanced Parameters, then Team, and check every employee profile. Remove any account you did not create, and change the passwords of the accounts that remain.
3. Review recent orders and payments for changes you did not make: altered prices, changed delivery addresses, refunds you did not approve, or orders for goods you do not sell.
4. If anything looks wrong, change all admin passwords, contact your payment provider, and tell affected customers what happened and what you are doing about it.
