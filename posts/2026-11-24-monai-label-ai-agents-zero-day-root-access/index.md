---
title: "AI agents found a zero-day in medical software and got root access"
summary: "AI agents found and exploited a zero-day flaw in MONAI Label, software used to label medical scans, and got root access on a university server. CISA listed the flaw on 23 November; version 0.8.6 fixes it."
date: "2026-11-24T11:20:00Z"
section: "threat-brief"
tags: ["ai", "vulnerability", "cve", "medical"]
points:
  - "AI agents found a zero-day flaw in MONAI Label and exploited it on live servers."
  - "The flaw scores 9.8 out of 10 and needs no login to exploit."
  - "CISA added it to its exploited-vulnerabilities list on 23 November."
  - "Version 0.8.6 fixes it — but it needs Python 3.11 or newer."
cves:
  - id: "CVE-2026-133968"
    affects: "MONAI Label"
affects:
  - name: "MONAI Label"
image:
  file: "monai-label-demo.png"
  alt: "MONAI Label labelling a CT scan in 3D Slicer"
  caption: "MONAI Label labelling a CT scan in 3D Slicer. Image: Project MONAI"
sources:
  - title: "Chinese-nexus actor's Cairn AI agents found a zero-day on their own"
    publisher: "AWS Security Blog"
    url: "https://aws.amazon.com/blogs/security/chinese-nexus-actors-cairn-ai-agents-found-a-zero-day-on-their-own/"
  - title: "Hackers Exploit N-able MailAssure Flaw While AI Agents Exploit MONAI Label Zero-Day"
    publisher: "The Hacker News"
    url: "https://thehackernews.com/2026/11/hackers-exploit-n-able-mailassure-flaw.html"
  - title: "Release 0.8.6"
    publisher: "Project MONAI"
    url: "https://github.com/Project-MONAI/MONAILabel/releases/tag/0.8.6"
---

Artificial intelligence agents found a security flaw in a medical-imaging tool on their own, exploited it, and later got full control of a university server. The agents went from mapping the software's API to writing files on the server in about 11 minutes. The flaw, now tracked as CVE-2026-133968, was added to the US government's list of exploited vulnerabilities on 23 November. Version 0.8.6 fixes it.

## What happened

MONAI Label is open-source software from Project MONAI, a project started by NVIDIA and King's College London. Research and hospital imaging teams use it to label MRI, CT and pathology scans and train AI models that outline structures in those scans. It works with tools such as 3D Slicer, OHIF, QuPath and CVAT.

The flaw is a path traversal bug — tracked as CVE-2026-133968, scored 9.8 out of 10 — in versions up to and including 0.8.5. An attacker can send a crafted image parameter to the server's datastore endpoint and write files anywhere on the machine, which leads to remote code execution. No login is needed: MONAI Label ships with authentication switched off by default, so anyone who can reach the server can use it. The default port is 8000, and the project now says the software is not meant to face the internet.

Amazon's threat-intelligence team says it found the attack while investigating an exposed control panel belonging to the attackers. The panel, left open on the internet without a password, showed the prompts and run history of an AI agent framework called Cairn. The operator had given the agents a list of target addresses and one goal — get shell access — and the agents planned, ran and adjusted each step themselves. The campaign ran for about 48 hours from 8 September 2026 against universities in East Asia outside mainland China. In about 11 minutes, the agents went from mapping the application's API to writing files on the server. In a later session they planted a small reverse-shell program in a file the Python interpreter loads at start-up, then triggered a training endpoint that started a new Python process and gave them a shell running as root. One university server was confirmed compromised. Amazon says it has moderate confidence the actor is linked to China, based on prompts in simplified Chinese, China Standard Time timestamps and the choice of targets — but it has not named a group, and the account has not been independently confirmed. No patient scans or records were taken, and no clinical systems were touched.

CISA, the US cybersecurity agency, added the flaw to its Known Exploited Vulnerabilities catalogue on 23 November, with a federal patch deadline of 26 November. The fix, version 0.8.6, was released on the evening of 21 November. The project calls it a security release and says every MONAI Label server should upgrade. One catch: version 0.8.6 needs Python 3.11 or newer, so a plain upgrade command on Python 3.10 silently stays on the vulnerable 0.8.5.

## What this means for you

Who has to act: anyone running a MONAI Label server — research labs, university and hospital imaging teams, and developers. If your server can be reached from an untrusted network, it may already have been probed. Ordinary readers have nothing to do: this is self-hosted research software, not a consumer product, and no patient data breach has been reported.

The wider point is what the agents did. This is the first widely reported case of AI agents finding a zero-day flaw and exploiting it largely on their own, against live targets — not in a lab. The agents also failed plenty: they spent about 16 hours and 148 steps on an unauthenticated database without getting in, and more than six hours and 30,000 password guesses on a graphics server without finding a login. The 11-minute figure is real but narrow: it covers mapping the API to writing a file, not the whole attack.

## What to do

1. Upgrade to MONAI Label 0.8.6 — and check your Python version first. The new version needs Python 3.11 or newer; on 3.9 or 3.10, install Python 3.11 first, or the upgrade will silently leave you on 0.8.5.
2. Switch authentication on and take the server off any untrusted network. MONAI Label ships with login switched off, and the project says it is not meant to face the internet.
3. Run the server as an unprivileged user, not as root — root access in this attack depended on the server running as root.
4. Check for signs of a break-in: unexpected files, especially a file called sitecustomize.py outside the data folder, and unusual training jobs.

![What to do about the MONAI Label flaw](steps.png "What to do about the MONAI Label flaw")

![A spoken summary of what to do](summary.mp3)
