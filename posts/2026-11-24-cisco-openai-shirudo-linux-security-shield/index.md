---
title: "Cisco and OpenAI launch Shirudo, a shield for Linux servers"
summary: "Cisco and OpenAI launched Shirudo on 23 November 2026, an open-source runtime that lets AI agents write temporary shields to block an exploit on a running Linux system — no restart, no waiting for a patch."
date: "2026-11-24T09:45:00Z"
section: "tech"
tags: ["linux", "ai", "security", "open-source"]
points:
  - "Shirudo lets AI agents write temporary shields that block an exploit on a running Linux system"
  - "Shields are signed and TPM-verified, and retire when the real patch lands"
  - "A Codex-made shield blocked a Java4Shell attack on running Elasticsearch in a controlled test"
  - "Pre-release: it needs a kernel with the signed-loader ABI and a TPM 2.0"
affects:
  - name: "Shirudo"
image:
  file: "guardian-agent.webp"
  alt: "Diagram of how Shirudo's guardian agent observes and acts on a Linux system"
  caption: "How Shirudo's guardian agent watches a Linux system and blocks attacks. Image: OpenAI"
sources:
  - title: "Introducing Shirudo"
    publisher: "OpenAI"
    url: "https://openai.com/index/introducing-shirudo/"
  - title: "Cisco and OpenAI Launch Shirudo, a New Project to Safeguard Agentic AI"
    publisher: "Cisco"
    url: "https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2026/m11/cisco-and-openai-launch-shirudo-a-new-project-to-safeguard-agentic-ai.html"
---

Cisco and OpenAI have launched Shirudo, an open-source runtime that protects Linux systems while teams test and roll out a patch. Instead of waiting for a fix, an AI agent can write a temporary "shield" that blocks the vulnerable code path on a running system — no restart needed.

## What happened

The two companies announced Shirudo on Monday 23 November 2026. The name is Japanese for "shield".

It addresses a gap that keeps growing: flaws are now exploited before they are even publicly disclosed, while patches take days, weeks or months to reach most systems. Cisco and OpenAI say the "mean time to exploitation has become negative" — attackers move faster than patches do.

Shirudo works through eBPF, small programs that run inside the Linux kernel. An AI agent — or a person — writes a shield: a small piece of code that checks input or blocks one specific code path. Shields are cryptographically signed and verified before loading, and the Linux eBPF verifier checks them against its safety rules. A Trusted Platform Module, or TPM, keeps a verifiable record of shields being loaded or removed. An operator must approve a shield before it is deployed, and the service keeps running while it is. Shields travel as signed .bee packages through a standard container registry, and when the real patch lands, the shield retires.

The team tested the idea with OpenAI's Codex. Codex generated a shield that added an input check to Java's Base64 decoder and attached it to a running Elasticsearch service. When the team tried to exploit the Java4Shell flaw against it, the shield rejected the malicious input and blocked the attack while Elasticsearch kept running. OpenAI calls it a controlled test — the vendors' own demo, not an independent test.

Shirudo has its roots in Tetragon, the eBPF-based security platform that Isovalent open-sourced in 2022. Isovalent is now part of Cisco, and Shirudo is a rewrite of Tetragon designed for agents. It is licensed under BSD 2-Clause, with its BPF programs dual-licensed under BSD and GPL, and the code is public on GitHub.

There are clear limits. Shirudo is pre-release: production use needs a Linux kernel with the signed-loader ABI and Shirudo's kernel patches, plus a TPM 2.0. It is Linux-only, and it is not ready for production systems yet.

## What this means for you

If you run Linux servers — as a developer, a security researcher or an infrastructure operator — Shirudo is a tool to watch. It could close the gap between a flaw being disclosed and a patch reaching your systems. It is not something you can install on a phone or a home laptop, and it is not ready for production yet.

If you are an ordinary user, nothing changes for you directly. But the idea matters: the same technique could one day protect the servers behind the services you use, faster than patches do today.

A shield is temporary cover, not a fix. It does not remove the need to patch, and it does not protect Windows or macOS.

## What to do

1. If you run Linux servers, read the Shirudo documentation and try the virtual-machine quickstart — do not put it on production systems yet.
2. Keep patching as before. A shield buys time; it does not replace the patch.
3. If you write or review AI-agent code, note that a shield must be approved by a person before it is deployed — keep that human check in place.
4. Watch for tested shields to be published alongside vulnerability disclosures, which is the project's stated goal.

![Four steps for Shirudo](steps.png)

![A spoken summary of what to do](summary.mp3)
