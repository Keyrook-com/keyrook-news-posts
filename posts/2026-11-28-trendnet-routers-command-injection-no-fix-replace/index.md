---
title: "Replace these TRENDnet routers: critical flaws have no fix"
summary: "Flaws scored up to 10 out of 10 were published on 27–28 November 2026 for TRENDnet routers from the early 2010s. No fix is coming, so owners should replace them."
date: 2026-11-28T00:15:00Z
updated: 2026-11-28T12:07:00Z
section: patch-notes
tags: [routers, trendnet, vulnerabilities]
points:
  - "A remote attacker needs no login to run commands on the router."
  - "Two more flaws in the same batch hit the TEW-751DR, one of them also scored 10 out of 10."
  - "Both models are long out of support, so no patch will ever arrive."
  - "Replace the router, and switch off UPnP and remote administration until then."
cves:
  - id: CVE-2026-138003
    affects: "TRENDnet TEW-751DR router"
    cvss: 9.0
  - id: CVE-2026-138004
    affects: "TRENDnet TEW-751DR and TEW-733GR routers"
    cvss: 10.0
  - id: CVE-2026-138005
    affects: "TRENDnet TEW-751DR router"
    cvss: 10.0
affects:
  - name: "TRENDnet"
image:
  file: "router.webp"
  alt: "A black TRENDnet TEW-733GR wireless router standing upright"
  caption: "Image: TRENDnet"
sources:
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138003
    title: "CVE-2026-138003 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138004
    title: "CVE-2026-138004 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-138005
    title: "CVE-2026-138005 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: https://vuldb.com/vuln/444939
    title: "CVE-2026-138004 TRENDnet TEW-751DR/TEW-733GR UPnP Igd Control Endpoint soap.cgi soapcgi_main os command injection"
    publisher: "VulDB"
  - url: https://vuldb.com/vuln/444940
    title: "CVE-2026-138005 TRENDnet TEW-751DR UPnP Event gena.php GENA_notify_init os command injection"
    publisher: "VulDB"
---

Two routers TRENDnet sold more than a decade ago carry flaws rated the highest possible severity, and there will never be a fix. The worst of them, published on 27 November 2026 and scored 10 out of 10, lets anyone on the internet run commands on the router without logging in. Two more flaws in the same batch have since been published for one of the models. The only safe move is to replace the router.

![A black TRENDnet TEW-733GR wireless router standing upright](router.webp "Image: TRENDnet")

## What happened

The National Vulnerability Database published CVE-2026-138004 on 27 November 2026 at 23:16 UTC. It affects the TRENDnet TEW-751DR and TEW-733GR, running firmware 1.03B01. The flaw sits in the routers' UPnP service: when a device on the network asks the router to open a port, the request goes through a small web handler at `/soap.cgi`. That handler takes a value called `service` from the request and feeds it straight into a command the router's operating system runs, without checking what it contains. An attacker who can reach the router sends a crafted request and the router runs whatever command is hidden inside it.

No username or password is needed, nothing has to be clicked, and the attack works over the network. That combination is what earns the flaw its 10 out of 10 score: network access, low complexity, no privileges required, no user interaction, and full impact on the confidentiality, integrity and availability of the router. The weakness is classed as CWE-77, a command injection flaw. Exploit code for it is already public, so the skill needed to use it is low.

Both routers reached the end of their support life years ago — they date from the early 2010s, and TRENDnet no longer maintains them. A patch was never going to come from the vendor, and now there is no one left to write one. That is the whole story in one line: top-severity flaws, public exploits, and devices nobody will fix.

## Two more flaws in the same batch

The TEW-751DR picked up two more flaws from the same researcher batch. CVE-2026-138005, published by the National Vulnerability Database on 28 November, is a second 10 out of 10: it sits in the router's UPnP Event Handler, in a file called gena.php, where a value called uri is fed into an operating-system command without being checked. No login is needed, and exploit code is public. CVE-2026-138003, published on 27 November and scored 9.0, is a stack-based buffer overflow in the router's UPnP/WFA component, reached through the SOAPAction argument. It is harder to use than the other two, but its exploit is public too. Both affect firmware 1.03B01, and neither will be fixed.

## What this means for you

The audience here is narrow, and it is worth being honest about that. Very few people still use a router from 2011 as their main home router. But these models do still turn up: as a spare in a cupboard, in a holiday home, in a small office, or handed down to someone who never thought to check its age. If that is your setup, the risk is total. Anyone who can reach the router from the internet can take it over — change its settings, watch the traffic passing through it, use it as a stepping stone to other devices on the network, or lock you out of your own connection.

To tell whether you are affected, look at the label on the bottom or back of the router for the model name TEW-751DR or TEW-733GR. If it matches, it is affected. Firmware 1.03B01 is the version named in the disclosure, and no newer firmware exists, so there is no version to upgrade to and no setting that makes the router safe for the long term.

## What to do

1. Replace the router with a model that still receives security updates. This is the fix. There is no patch to wait for, and none is coming, so a replacement is the only step that removes the risk.
2. Until the replacement arrives, take the router off the internet if you can. If it has to stay online, turn off UPnP in its settings and turn off remote administration, so the admin page cannot be reached from outside your home.
3. Change the admin password and the Wi-Fi password. Do this in case the router was already reached before you acted — a password an attacker may already know is not a password worth keeping.
4. Once the new router is in place, reset the old one to factory defaults before recycling it or passing it on, so no passwords or settings remain on it.
