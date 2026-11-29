---
title: "Palo Alto patches Fragnesia flaw used to root firewalls — update PAN-OS now"
summary: "Palo Alto Networks released PAN-OS fixes on 25 November 2026 for the Fragnesia kernel flaw, CVE-2026-46300, after attackers chained it with the PHP2Shell bugs to take root on 25 servers. Update now and keep management off the internet."
date: 2026-11-26T06:00:00Z
section: patch-notes
tags: [pan-os, palo-alto-networks, firewalls, patch]
points:
  - "Attackers chained the PHP2Shell bugs with the Fragnesia kernel flaw to gain root on PAN-OS firewalls."
  - "25 servers were hit in the campaign, including two at a US government-affiliated organisation."
  - "Fixed PAN-OS builds are out for releases 10.2, 11.1, 11.2, 12.1 and 12.2."
  - "Firewalls already patched for PHP2Shell are protected, but Palo Alto still advises upgrading."
cves:
  - id: CVE-2026-46300
    affects: "PAN-OS, in the Linux kernel"
    cvss: 7.8
  - id: CVE-2026-109618
    affects: "PAN-OS, in PHP"
    cvss: 9.8
  - id: CVE-2026-109619
    affects: "PAN-OS, in PHP"
    cvss: 8.1
affects:
  - { name: "Palo Alto Networks PAN-OS", logo: "paloaltonetworks" }
image:
  file: "firewall.jpg"
  alt: "A Palo Alto Networks PA-5440 firewall"
  caption: "Image: Palo Alto Networks"
sources:
  - url: "https://security.paloaltonetworks.com/PAN-SA-2026-0015"
    title: "PAN-SA-2026-0015 Security Bulletin: OSS CVEs Fixed in PAN-OS"
    publisher: "Palo Alto Networks"
  - url: "https://www.bleepingcomputer.com/news/security/palo-alto-networks-warns-of-fragnesia-flaw-exploited-in-pan-os-attacks/"
    title: "Palo Alto Networks warns of Fragnesia flaw exploited in PAN-OS attacks"
    publisher: "BleepingComputer"
  - url: "https://www.securityweek.com/palo-alto-networks-patches-fragnesia-flaw-used-to-root-firewalls/"
    title: "Palo Alto Networks Patches Fragnesia Flaw Used to Root Firewalls"
    publisher: "SecurityWeek"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-46300"
    title: "CVE-2026-46300 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-109618"
    title: "CVE-2026-109618 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-109619"
    title: "CVE-2026-109619 Detail"
    publisher: "NIST National Vulnerability Database"
related: [security]
---

Palo Alto Networks has released PAN-OS updates that close a Linux kernel flaw attackers were already using to take full control of its firewalls. The flaw, known as Fragnesia and tracked as CVE-2026-46300, lets a low-privileged local user climb to root. On its own it needs a foothold first, and attackers got one by chaining it with two PHP flaws, CVE-2026-109618 and CVE-2026-109619, known together as PHP2Shell, against firewalls whose management interface was reachable from the internet.

![A Palo Alto Networks PA-5440 firewall](firewall.jpg "A Palo Alto Networks PA-5440 firewall")

> "Image: Palo Alto Networks"

## What happened

Fragnesia was first disclosed in May 2026 as a privilege-escalation bug in the Linux kernel's XFRM ESP-in-TCP subsystem, which handles encrypted traffic carried over TCP. A local attacker with low privileges could use it to overwrite sensitive system files and gain root.

In late October, cybersecurity firm Dream warned that a Chinese-speaking threat actor had used the chain in an AI-assisted campaign: the PHP2Shell flaws gave the attackers remote code execution with no login, and a Fragnesia exploit then turned that into root access and planted webshells. The campaign compromised 25 servers — 24 firewalls and one internal firewall management server — including two servers belonging to a US government-affiliated organisation. CISA warned on 28 October that both flaws were being chained in attacks to deploy PHP webshells and run commands as root.

Palo Alto Networks confirmed on 29 October that the attacks had hit PAN-OS firewalls with management interfaces exposed to the internet, and by 30 October it had released PHP2Shell patches across all supported PAN-OS versions, closing the known way in.

On 25 November, the company published advisory PAN-SA-2026-0015 with fixes for Fragnesia itself, covering PAN-OS 10.2, 11.1, 11.2, 12.1 and 12.2:

> "Exploitation of CVE-2026-46300 has been observed targeting the Palo Alto Networks management interface exposed to the internet."

```chart
type: bar
title: Fixed PAN-OS builds by release
unit: builds
source: https://security.paloaltonetworks.com/PAN-SA-2026-0015
labels: [10.2, 11.1, 11.2, 12.1, 12.2]
series:
  - name: Fixed builds
    values: [5, 6, 5, 3, 1]
```

## What this means for you

The danger here depends on how the firewall is set up. Every attack Palo Alto Networks observed targeted a firewall whose management interface was exposed to the internet, a setup its own guidance advises against. If management access is limited to trusted internal addresses, the risk is far lower.

If the firewall already runs a build fixed for PHP2Shell, Palo Alto Networks says it is protected from this chain: the only known way to exploit Fragnesia against PAN-OS is to first get in through PHP2Shell. Even so, the company advises upgrading to a build that also fixes Fragnesia at the next maintenance window, so the kernel flaw is closed outright.

If the management interface was ever reachable from the internet, the campaign dates matter: the attacks ran in late October, weeks before the Fragnesia fix arrived, so a firewall patched only now may still carry traces of an earlier break-in.

## What to do

1. Check the PAN-OS version on the firewall and upgrade to a fixed build: 10.2.7-h41, 10.2.10-h45, 10.2.13-h29, 10.2.16-h14 or 10.2.18-h15; 11.1.4-h40, 11.1.6-h42, 11.1.7-h14, 11.1.10-h38, 11.1.13-h18 or 11.1.16-h6; 11.2.4-h25, 11.2.7-h25, 11.2.10-h19, 11.2.13-h6 or 11.2.16-h3; 12.1.4-h15, 12.1.7-h15 or 12.1.10-h6; or 12.2.4-h3. Later builds in each release line also carry the fix.
2. Make sure the management interface is not reachable from the internet. In PAN-OS, open Device, then Setup, then Management, and look at the permitted IP addresses for management access: the list should hold only trusted internal addresses, never the whole internet.
3. Where remote management is needed, reach it through a VPN instead of exposing the interface directly.
4. If the interface was exposed at any point, check for signs of a break-in before moving on: unknown administrator accounts, unfamiliar files or scheduled jobs on the firewall, and traffic to addresses nobody recognises. Anything odd is worth escalating to Palo Alto Networks support or an incident-response team.

The fixed builds are listed in [Palo Alto Networks advisory PAN-SA-2026-0015](https://security.paloaltonetworks.com/PAN-SA-2026-0015).
