---
title: "Anthropic says an AI model found an 18-year-old flaw in server firmware"
summary: "Anthropic said on 30 November that an AI model found CVE-2026-97631, a 9.5-rated flaw in EDK II server firmware dating to April 2008. The October patch will take months to reach real machines."
date: 2026-12-01T09:00:00Z
section: patch-notes
tags: [firmware, edk-ii, anthropic, pxe, servers]
layout: feature
accent: red
kicker: "AI security research"
points:
  - "An AI research model spotted a flaw in EDK II network-boot code that had survived 18 years of audits and fuzzing."
  - "A crafted ICMP error sent while a server boots over the network can run code before the operating system loads."
  - "The reference-code fix landed on 15 October, but firmware updates must pass through chip, BIOS and server makers first."
  - "Until a firmware update arrives for a given machine, isolating provisioning networks and switching off network boot are the practical defences."
cves:
  - id: CVE-2026-97631
    affects: "TianoCore EDK II, in server firmware"
affects:
  - name: "TianoCore EDK II"
  - name: "Dell"
  - name: "Supermicro"
  - name: "AMI"
  - name: "Insyde"
image:
  file: "server-firmware-illustration.jpg"
  alt: "Three-panel illustration of a stone bridge arcade, a bandage over a crack, and line drawings of bridge towers"
  caption: "Image: Anthropic"
sources:
  - url: "https://www.anthropic.com/research/server-firmware-vulnerability"
    title: "Finding and fixing an 18-year-old vulnerability in server firmware"
    publisher: "Anthropic"
  - url: "https://github.com/tianocore/edk2/security/advisories/GHSA-99cj-7hg9-mp4m"
    title: "GHSA-99cj-7hg9-mp4m"
    publisher: "TianoCore"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-97631"
    title: "CVE-2026-97631 Detail"
    publisher: "NIST National Vulnerability Database"
---

An AI system has found a serious flaw in the firmware that starts most of the world's servers — a flaw that sat unnoticed in the code for 18 years. Anthropic described the find on 30 November, in a research post explaining how one of its internal models picked through the networking code of EDK II, the open-source project behind much server firmware, and spotted a bug that human reviewers, audits and automated testing had all missed.

The flaw, tracked as CVE-2026-97631, lives in the driver that lets a server boot from the network instead of a local disk. TianoCore, the project behind EDK II, rates it 9.5 out of 10 under CVSS 4.0. The record for the CVE was published in the National Vulnerability Database on 22 October 2026.

```stats
wide: true
caption: "Figures from Anthropic and TianoCore"
items:
  - value: "9.5"
    label: "CVSS 4.0 rating"
    note: "Rated by TianoCore; NVD has not scored it yet"
    tone: red
  - value: "18 years"
    label: "Flaw went unnoticed"
    note: "Faulty code dates to April 2008"
  - value: "504 bytes"
    label: "Size of the field"
    note: "The copy loop writes past its end"
  - value: "Months"
    label: "For fixes to arrive"
    note: "Firmware must pass through several vendors"
```

## How the flaw works

Many servers are set to boot from the network, a setup known as PXE. When such a machine powers on, its firmware asks the network for an address, downloads a small boot program, and runs it. Data centres rely on this constantly to install, rebuild and recover machines, and network boot often sits first in the boot order — so the vulnerable code runs on every power-on.

An attacker who can reach the machine during that short boot window needs only one specially crafted ICMP error message. The driver is supposed to copy each incoming ICMP error into a fixed 504-byte field, fragment by fragment. Two mistakes in that copy loop break the boundary: once the running total passes 504 bytes, the loop copies too many bytes, and after each fragment the destination pointer jumps too far. Either mistake on its own can write past the end of the field, corrupting firmware memory and running the attacker's code.

That code runs before the operating system loads — and before Secure Boot gets a chance to block untrusted software. Anthropic reproduced the flaw on reference firmware in a lab and confirmed code execution with a test harness.

```gallery
columns: 1
wide: true
caption: "Anthropic's diagrams of the attack surface"
items:
  - file: "attack-surface-diagram.png"
    alt: "Diagram showing three attacker positions that can send a single ICMP error during a network boot, and the boot stages exposed"
    caption: "Who can reach the flaw, and when"
```

## Who is actually at risk

The window of exposure is brief — seconds to a few minutes per boot, from the moment the firmware gets its address until the boot program stops using the network. The most plausible attacker already controls another machine on the same network segment, such as a compromised server waiting to be rebuilt, and can learn the target's address and timing by watching the DHCP exchange. If the provisioning network is not isolated, a host elsewhere on the network can reach the flaw too, though it must find the address and timing another way. Virtual machines that boot over the network with OVMF, the EDK II firmware for virtual machines, are exposed to anything that can reach their virtual network.

Machines that boot only from a local disk are not affected. And even where the flaw can be reached, turning the crash into reliable code execution takes work tailored to the target's firmware build — hanging the boot is far easier than running code.

## Two teams found it at once

Anthropic's team found the flaw in early September, using an unreleased internal research model, then built a patch and shared it with EDK II's maintainers. Google had found the same flaw independently, with one of its own models, at around the same time. The two teams joined forces rather than filing competing reports.

Anthropic makes two points about that coincidence. First, a bug that survived 18 years, four rounds of maintainer revisions, dedicated audits and fuzzing shows what AI-assisted review can now catch in old code. Second, the same tools are available to attackers: if two research teams found this flaw in parallel, others could too, and an exploit may be ready long before the fix reaches deployed machines.

```timeline
title: "From April 2008 to the disclosure"
items:
  - date: "April 2008"
    title: "Faulty code enters EDK II"
    body: "The copy loop with two counting mistakes is committed to the PXE driver."
  - date: "Early September 2026"
    title: "Anthropic's model finds the flaw"
    body: "An internal research model flags the copy loop; the team reproduces it in a lab and drafts a patch. Google finds the same flaw independently."
  - date: "15 October 2026"
    title: "Fix merged into EDK II"
    body: "TianoCore merges a refined version of the patch into the reference code."
  - date: "22 October 2026"
    title: "Advisory and CVE record published"
    body: "TianoCore publishes its advisory and the CVE record appears in NVD."
  - date: "30 November 2026"
    title: "Anthropic discloses the story"
    body: "Anthropic publishes the research post, warning that patched firmware will take months to reach real machines."
```

## Why the patch will take months

Fixing the reference code was the quick part. The corrected loop simply limits each copy to the space left in the field and moves the pointer by only the bytes actually copied. Getting that fix onto real machines is slow because UEFI firmware is built in layers: TianoCore publishes the reference code, silicon vendors wrap it into platform packages, independent BIOS vendors build products on top, and device makers then produce a separate image for every model and BIOS version. Related projects inherit the same files, including Microsoft's Project Mu, OVMF and the Arm and DPU forks.

Anthropic says it is coordinating with TianoCore and vendors including AMI, Insyde, AMD, Intel, Dell and Supermicro, and expects the process to take months, based on how long similar firmware flaws have taken to patch in the past.

```gallery
columns: 1
wide: true
caption: "Anthropic's diagram of the firmware supply chain"
items:
  - file: "firmware-supply-chain.png"
    alt: "Flow diagram showing the fix travelling from TianoCore EDK II through silicon vendors, BIOS vendors and device makers to thousands of firmware builds"
    caption: "Each layer must merge, test and pass the fix on"
```

## What to do now

Most operators cannot patch firmware themselves, so Anthropic's advice until a vendor update appears is to shrink the exposure. Isolate the networks used to set up machines, so nothing outside provisioning can reach a booting server. Switch off network boot on machines that do not need it. And watch for firmware updates from the server maker for each model in the fleet — Dell, Supermicro and the BIOS vendors AMI and Insyde among them — then qualify and schedule them, since a faulty firmware update can leave a machine unable to start.

For ordinary computer users, the risk is narrow: a laptop or desktop that boots from its own drive never runs the vulnerable code. The wider lesson is about the pace of discovery itself. AI review cut the time to find, validate and fix this flaw to hours or days, Anthropic says — but the months-long journey from reference code to a machine in a rack has not sped up at all.

Read the full technical account in [Anthropic's research post](https://www.anthropic.com/research/server-firmware-vulnerability), the [TianoCore advisory](https://github.com/tianocore/edk2/security/advisories/GHSA-99cj-7hg9-mp4m), and the [NVD record for CVE-2026-97631](https://nvd.nist.gov/vuln/detail/CVE-2026-97631).
