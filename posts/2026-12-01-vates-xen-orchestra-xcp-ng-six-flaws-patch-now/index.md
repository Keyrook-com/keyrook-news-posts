---
title: "Vates patches six Xen Orchestra and XCP-ng flaws — update now"
summary: "Vates fixed six flaws in Xen Orchestra and XCP-ng on 30 November, including guest-to-root code execution and a hypervisor escape. Xen Orchestra 6.11.0 and an XCP-ng 8.3 update close them."
date: "2026-12-01T11:30:00Z"
section: "patch-notes"
tags: ["xen-orchestra", "xcp-ng", "virtualization", "vates"]
layout: "feature"
accent: "red"
kicker: "Patch Now"
toc: true
points:
  - "Two of the six flaws are rated Critical: unauthenticated root code execution on the Xen Orchestra Appliance, and a guest escape on XCP-ng hosts."
  - "Xen Orchestra and XOA move to 6.11.0; XCP-ng 8.3 needs a new Xen package and a reboot."
  - "No live exploitation has been confirmed for this batch, and no public exploit code has been reported."
affects:
  - name: "Xen Orchestra"
  - name: "XCP-ng"
image:
  file: "vates-xen-orchestra-xcp-ng.webp"
  alt: "Xen Orchestra and XCP-ng virtualization illustration"
  caption: "Image: SecurityOnline"
sources:
  - url: "https://docs.vates.tech/security-advisories/"
    title: "Security Advisories"
    publisher: "Vates"
  - url: "https://docs.vates.tech/security-advisories/advisories/2026/vates-sa-2026-071/"
    title: "VSA-2026-071: Unauthenticated Updater Package Installation as Root"
    publisher: "Vates"
  - url: "https://docs.vates.tech/security-advisories/advisories/2026/vates-sa-2026-073/"
    title: "VSA-2026-073: x86: Incorrect ordering of page-freeing and p2m flush"
    publisher: "Vates"
  - url: "https://docs.vates.tech/security-advisories/advisories/2026/vates-sa-2026-070/"
    title: "VSA-2026-070: xoa SSH password exposed in cleartext through XenStore"
    publisher: "Vates"
---

Vates published six security advisories on 30 November 2026 covering Xen Orchestra, the Xen Orchestra Appliance (XOA), and XCP-ng. Two are rated Critical, three Important, and one Moderate. The worst of them hands an attacker root code execution on the management appliance, and another lets a guest virtual machine break the boundaries of its own memory on the host.

This is a different batch from the Xen Orchestra authentication bypass reported on 26 November, which was already being exploited and drew a CISA warning. Nothing in this new batch has been confirmed as exploited, and no public exploit code has been reported — but the fixes are out, and virtualization admins should not leave the window open.

## The six flaws

```cards
columns: 3
wide: true
items:
  - title: "VSA-2026-071 — Critical"
    tone: "red"
    body: "xo-server forwards unauthenticated WebSocket calls on /api/updater to xoa-updater, so an attacker who can reach the endpoint and controls a reachable HTTP server can install an arbitrary npm package and get code execution as root on XOA."
  - title: "VSA-2026-073 — Critical"
    tone: "red"
    body: "A Xen hypervisor flaw, tracked as XSA-535, lets a guest keep access to memory it no longer owns through stale TLB entries. The result can be a host crash, a data leak, or full privilege escalation on XCP-ng 8.3."
  - title: "VSA-2026-074 — Important"
    tone: "yellow"
    body: "The JSON-RPC session.signIn call accepts a null password, which turns into a blank LDAP bind and lets an attacker sign in without credentials."
  - title: "VSA-2026-075 — Important"
    tone: "yellow"
    body: "Session cookies carry no sameSite attribute and no CSRF tokens, leaving sessions open to cross-site request forgery."
  - title: "VSA-2026-070 — Important"
    tone: "yellow"
    body: "The XOA SSH password leaks in plaintext through XenStore, the web interface, JSON-RPC calls, and logs."
  - title: "VSA-2026-072 — Moderate"
    tone: "neutral"
    body: "A spoofed X-Forwarded-For header of 127.0.0.1 unlocks private updater calls that should only be reachable locally."
```

The root execution flaw is the one to picture clearly. Xen Orchestra's server passes updater requests straight through to the appliance updater without checking who is asking. Anyone able to reach that WebSocket endpoint can point the updater at a package on a server they control, and the package then runs as root on the appliance that manages the whole virtualization pool. From there, managed hosts and virtual machines are within reach.

The hypervisor flaw is just as serious in a different way. When Xen frees a page of memory, a guest can hold on to it through entries the processor's translation cache has not yet dropped. That stale access can crash the host, expose data belonging to other guests, or open the way to full control of the host. It affects XCP-ng 8.3 on both Intel and AMD hardware.

## What to do

```steps
title: "Patch Xen Orchestra and XCP-ng"
items:
  - title: "Update Xen Orchestra and XOA to 6.11.0"
    body: "Version 6.11.0 ships xoa-updater 0.53.0 and closes VSA-2026-070, 071, and 072. The LDAP and cookie fixes in VSA-2026-074 and 075 also reached 6.10.2, but 6.11.0 covers the whole batch."
  - title: "Update XCP-ng 8.3 hosts and reboot"
    body: "Install xen-4.17.7-7.2.xcpng8.3 on XCP-ng 8.3 hosts, then reboot. There is no workaround for the hypervisor flaw or the cookie flaw, so the update is the fix."
  - title: "Rotate the exposed XOA SSH password"
    body: "Because VSA-2026-070 leaked the appliance SSH password in plaintext, change it after patching, and review anywhere else it may have been recorded, including logs."
  - title: "Keep Xen Orchestra off the open internet"
    body: "Put the management interface on a dedicated management network. The updater flaw needs network reachability to the endpoint, so limiting who can reach it shrinks the exposure while updates roll out."
```

Admins running source installs should follow the same versions: Xen Orchestra 6.11.0 with xoa-updater 0.53.0, and xo-server-auth-ldap 0.10.14 for the LDAP fix. Vates rates the batch as two Critical, three Important, and one Moderate — a broad sweep, but a single update round closes all six.

```faq
items:
  - summary: "Is this the same flaw CISA warned about on 25 November?"
    body: "No. That was an earlier Xen Orchestra authentication bypass, already covered separately. This batch of six advisories was published on 30 November and covers different flaws."
  - summary: "Has anyone used these flaws in an attack?"
    body: "Vates and the Xen Project confirm no live attacks for this batch at the time of writing, and no public exploit code has been reported."
  - summary: "Why are no CVE numbers listed here?"
    body: "The CVE identifiers linked to the hypervisor flaw have not been published in the public CVE records yet, so they are left out until those records appear."
```
