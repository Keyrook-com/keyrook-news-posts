---
title: "VMware fixes 23 flaws including three rated 9.8 — patch vCenter and ESX now"
summary: "Broadcom's VMSA-2026-0011, issued 24 November 2026, fixes 23 flaws in VMware ESX, vCenter and more, including three rated 9.8 out of 10. No exploitation of these flaws has been reported. Patch vCenter and ESX now."
date: "2026-11-25T01:30:00Z"
updated: "2026-11-26T12:11:09Z"
section: "patch-notes"
tags: ["vmware", "vcenter", "esx", "broadcom", "patch", "virtualization"]
cves:
  - { id: "CVE-2026-123890", affects: "VMware vCenter", cvss: 9.8 }
  - { id: "CVE-2026-123903", affects: "VMware vCenter", cvss: 9.8 }
  - { id: "CVE-2026-123904", affects: "VMware vCenter", cvss: 7.5 }
  - { id: "CVE-2026-123905", affects: "VMware vCenter", cvss: 7.5 }
  - { id: "CVE-2026-123906", affects: "VMware vCenter", cvss: 7.5 }
  - { id: "CVE-2026-123907", affects: "VMware vCenter", cvss: 7.5 }
  - { id: "CVE-2026-123908", affects: "VMware vCenter", cvss: 6.7 }
  - { id: "CVE-2026-123909", affects: "VMware vCenter", cvss: 5.2 }
  - { id: "CVE-2026-123910", affects: "VMware ESX", cvss: 9.8 }
  - { id: "CVE-2026-123911", affects: "VMware ESX", cvss: 9.8 }
  - { id: "CVE-2026-123912", affects: "VMware ESX, Workstation and Fusion", cvss: 9.3 }
  - { id: "CVE-2026-123913", affects: "VMware ESX", cvss: 8.2 }
  - { id: "CVE-2026-123914", affects: "VMware ESX", cvss: 6.7 }
  - { id: "CVE-2026-123915", affects: "VMware ESX", cvss: 6.3 }
  - { id: "CVE-2026-123916", affects: "VMware ESX, Workstation and Fusion", cvss: 5.5 }
  - { id: "CVE-2026-123918", affects: "VMware Tools", cvss: 5.5 }
  - { id: "CVE-2026-123919", affects: "VMware Avi Load Balancer", cvss: 6.7 }
  - { id: "CVE-2026-123920", affects: "VMware Avi Load Balancer", cvss: 6.7 }
  - { id: "CVE-2026-123921", affects: "VMware Avi Load Balancer", cvss: 6.6 }
  - { id: "CVE-2026-123926", affects: "VMware Avi Load Balancer", cvss: 6.5 }
points:
  - "Broadcom's advisory VMSA-2026-0011, issued 24 November 2026, fixes 23 flaws across ESX, vCenter, Workstation, Fusion, Tools and Avi Load Balancer."
  - "Three flaws are rated 9.8 out of 10: a vCenter authentication bypass and two ESX flaws."
  - "Broadcom reports no exploitation of any of these 23 flaws, and all were privately reported."
  - "ESX 9.0 is patched for the critical flaws, but two moderate flaws on ESX 9.0 still await a patch."
  - "The 23 flaws now have CVE numbers, published in the National Vulnerability Database on 26 November 2026."
affects:
  - { name: "VMware", logo: "vmware" }
image:
  file: "main.png"
  alt: "Diagram of the VMware VMSA-2026-0011 update: 23 flaws, three rated 9.8, no exploitation reported"
  caption: "23 flaws fixed, three rated 9.8 out of 10. Patch vCenter and ESX now."
sources:
  - title: "VMSA-2026-0011"
    publisher: "Broadcom"
    url: "https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626"
  - title: "VMware Update Fixes 23 Flaws, Incl. ESX RCE CVE-2026-123910"
    publisher: "SecurityOnline"
    url: "https://securityonline.info/vmware-update-vmsa-2026-0011/"
---

Broadcom has published advisory VMSA-2026-0011, dated 24 November 2026, fixing 23 flaws across VMware ESX, vCenter, Workstation, Fusion, Tools and Avi Load Balancer. Four are rated Critical, five High, eleven Medium and three Low, with severity scores from 3.4 to 9.8 out of 10. Three of them score 9.8 — the highest possible short of a perfect 10 — and one of those lets an attacker bypass authentication on vCenter without logging in. All 23 were privately reported, and Broadcom reports no exploitation of any of them. If you run VMware in your organisation, patch vCenter and ESX now.

Each flaw now has its CVE number, published in the National Vulnerability Database on 26 November 2026. In vCenter: CVE-2026-123903, the authentication bypass rated 9.8; CVE-2026-123904, the arbitrary file write rated 7.5; CVE-2026-123905, CVE-2026-123906 and CVE-2026-123907, the directory-service denial-of-service flaws rated 7.5; CVE-2026-123908, the local privilege escalation rated 6.7; and CVE-2026-123909, the distributed-switch policy flaw rated 5.2. In ESX: CVE-2026-123910, the heap out-of-bounds write rated 9.8, and CVE-2026-123911, the use-after-free flaw rated 9.8; CVE-2026-123912, the USB controller out-of-bounds write rated 9.3; CVE-2026-123913, the VMkernel stack overflow rated 8.2; CVE-2026-123914, the configuration-store bypass rated 6.7; CVE-2026-123915, the signature-verification bypass rated 6.3; and CVE-2026-123916, the guest RPC denial-of-service flaw rated 5.5. VMware Tools has CVE-2026-123918, the VGAuth denial-of-service flaw rated 5.5. The Avi Load Balancer flaws are CVE-2026-123919, insecure deserialization rated 6.7; CVE-2026-123920, local privilege escalation rated 6.7; CVE-2026-123921, command injection rated 6.6; and CVE-2026-123926, information disclosure rated 6.5 — plus four more low-severity flaws, three information disclosures and a directory traversal, rated 3.4 to 4.9.

```chart
type: bar
title: "Highest-rated flaws in VMSA-2026-0011, CVSS score"
unit: "CVSS score"
source: "https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626"
labels: ["vCenter auth", "ESX heap write", "ESX UAF", "USB XHCI", "VMkernel", "vCenter file"]
series:
  - name: "CVSS score"
    values: [9.8, 9.8, 9.8, 9.3, 8.2, 7.5]
```

## What happened

The most serious flaw is an authentication bypass in the VMware Directory Service (vmdir) used by vCenter. Broadcom says a malicious actor with network access to vCenter may exploit it to bypass authentication and gain unauthorised access — in plain terms, reach vCenter without valid credentials. It was reported independently by three teams: mochazz of Qianxin sglab, Qi Qin of depthfirst, and the VulTeam of XGTP at ThreatBook.

The other two 9.8 flaws are in ESX, both in the input/output filter service. The first is a heap out-of-bounds write: Broadcom says a malicious actor with network access to ESX may execute code on the host. It was reported by CrowdStrike researchers Dylan Barker, Marco Ortisi, Patrick Bennett and James Spencer. The second is a use-after-free flaw in the same service, with the same impact — code execution on the host — reported by NiNi of DEVCORE through Trend ZDI.

Other flaws worth knowing about: an out-of-bounds write in the XHCI USB controller scores 9.3 on Workstation and Fusion and 8.4 on ESX. A VM administrator could use it to run code as the VMX process; on ESX that stays contained in the VMX sandbox, but on Workstation and Fusion it can reach the host. A stack buffer overflow in the ESX VMkernel scores 8.2 and can allow privilege escalation from the VMX process. An arbitrary file write in vCenter scores 7.5, as do three denial-of-service flaws in vCenter's directory service. The remaining flaws include a vCenter local privilege escalation (6.7), an ESX configuration-store bypass (6.7), an ESX signature-verification bypass that could allow persistence across reboots (6.3), and eight Avi Load Balancer flaws (3.4 to 6.7).

The fixed versions are: vCenter 9.1.2 for the 9.1 line, 9.0.2.0300 for 9.0, 8.0 U3m for 8.0, and 5.2.5 for Cloud Foundation 5.x, with KB463501 for Telco Cloud. For ESX: ESXi 9.1.2, ESXi 9.0.2.0200 and ESXi 8.0 U3m. Workstation and Fusion 25H2 move to 26H1u1; VMware Tools moves to 13.1.10.0 or 12.5.6.0; Avi Load Balancer moves to 32.1.4, 31.2.3 or 30.2.7. Version 7.0 is in extended support only — contact Broadcom Support. There are no workarounds, except KB463535 for the two ESX 8.0 input/output-filter flaws.

One correction matters here. ESX 9.0 is patched for the critical flaws: the ESXi 9.0.2.0200 build fixes the critical ESX flaws in this advisory. Only two moderate flaws on ESX 9.0 are still waiting for a patch — the configuration-store bypass (6.7) and the signature-verification bypass (6.3) are listed as "Patch Pending" on ESX 9.0.x, with no workaround. So 9.0 ESX is patched for the critical flaws, but two moderate flaws still await a patch.

Do not confuse this advisory with the earlier one. CVE-2026-123890 is a different vCenter Directory Service authentication bypass, also rated 9.8, patched on 19 November 2026 in VMSA-2026-0009. Google Threat Intelligence and Mandiant attribute its zero-day exploitation since early September 2026 to the suspected China-nexus group ARMORY CASTLE, formerly UNC5221, using a tool called BONESAW, and CISA added it to its Known Exploited Vulnerabilities catalog on 20 November 2026. Broadcom's FAQ states that the new authentication bypass is a new and distinct issue, with no reported exploitation. Patching for CVE-2026-123890 is not enough: vCenter 9.1 needs 9.1.2, not 9.1.1.0200, and vCenter 9.0 needs 9.0.2.0300, not 9.0.2.0200. Only vCenter 8.0 U3m already covers both flaws.

![VMware VMSA-2026-0011: patch now](main.png "VMSA-2026-0011 fixes 23 flaws, three rated 9.8, with no exploitation reported.")

## What this means for you

This is enterprise software, so the advice splits in two. If you are an ordinary reader rather than an administrator, there is nothing for you to install yourself — check with your IT team that your organisation's vCenter and ESX hosts are patched, and report anything odd about the systems you use.

If you administer VMware, the priority is the vCenter authentication bypass. vCenter is the control plane for a virtualised estate: an attacker who can reach it over the network and bypass authentication does not need a password to get in. The two ESX 9.8 flaws are next: both allow code execution on the host from the network, through the input/output filter service. The good news is that none of these 23 flaws has been reported as exploited, so patching now is still ahead of the attackers — but the earlier, similar vCenter flaw was exploited as a zero-day for weeks before it was patched, which is why waiting is a bad idea.

## What to do

1. Patch vCenter to 9.1.2, 9.0.2.0300 or 8.0 U3m, depending on your line. If you patched for CVE-2026-123890 last week, patch again — 9.1.1.0200 and 9.0.2.0200 do not fix the new authentication bypass.
2. Patch ESX to ESXi 9.1.2, ESXi 9.0.2.0200 or ESXi 8.0 U3m. On ESX 8.0, KB463535 is a workaround for the two input/output-filter flaws if you cannot patch immediately.
3. Update Workstation and Fusion 25H2 to 26H1u1, VMware Tools to 13.1.10.0 or 12.5.6.0, and Avi Load Balancer to 32.1.4, 31.2.3 or 30.2.7.
4. On ESX 9.0, plan for the two flaws still awaiting a patch — the configuration-store bypass and the signature-verification bypass — and limit network access to those hosts until Broadcom ships the fix.
5. If you are still on version 7.0, which is in extended support only, contact Broadcom Support about your patch options.

![A spoken summary of what to do](summary.mp3)
