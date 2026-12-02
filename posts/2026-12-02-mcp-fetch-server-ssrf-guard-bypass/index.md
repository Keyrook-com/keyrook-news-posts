---
title: "AI fetch tool's SSRF guard missed hex IPv6 addresses — update to 1.2.0"
summary: "mcp-fetch-server 1.2.0 closes a critical SSRF bypass that let attacker-chosen web addresses reach internal services and cloud metadata. The fix shipped 25 November; the CVE record was published 2 December."
date: 2026-12-02T09:08:00Z
section: patch-notes
tags: [mcp, ai-agents, ssrf, npm]
layout: standard
accent: red
kicker: "Update available"
pointsTitle: "In short"
points:
  - "mcp-fetch-server 1.1.0 through 1.1.2 let attacker-chosen addresses slip past its SSRF guard."
  - "Version 1.2.0 fixes the flaw; it shipped on 25 November, a week before the CVE record appeared."
  - "Anyone running an MCP server that fetches web pages should update and check for similar exposure."
cves:
  - id: CVE-2026-141591
    affects: "mcp-fetch-server"
    cvss: 9.2
affects:
  - name: "mcp-fetch-server"
image:
  file: "mcp-fetch-ssrf-bypass-diagram.png"
  alt: "Diagram showing a crafted web address slipping past the fetch tool's SSRF guard to reach internal services"
  caption: "A crafted address slips past the guard and reaches internal services."
sources:
  - url: https://github.com/zcaceres/fetch-mcp/security/advisories/GHSA-rmj9-628v-jcc7
    title: "SSRF guard bypass via IPv4-mapped IPv6 hex normalization and incomplete private-ip checks"
    publisher: "GitHub Security Advisory"
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-141591
    title: "CVE-2026-141591 Detail"
    publisher: "National Vulnerability Database"
  - url: https://github.com/zcaceres/fetch-mcp/releases/tag/v1.2.0
    title: "Release v1.2.0"
    publisher: "GitHub"
related: [security]
---

The fix came first and the CVE record came second. Version 1.2.0 of mcp-fetch-server, released on 25 November, closes a critical server-side request forgery bypass — and the public record for it, CVE-2026-141591, was only published on 2 December. If the server was updated last week, it is already safe. If not, the update is overdue.

mcp-fetch-server is a small tool that gives AI assistants a way to fetch web pages: it powers the fetch tools of the Model Context Protocol, the open standard that lets AI agents call outside tools. The flaw sits in the two functions meant to stop it fetching private addresses, `validateUrl` and `validateResolvedIp`.

```compare
wide: true
columns:
  - title: "Affected"
    tone: red
    icon: warning
    items:
      - "mcp-fetch-server 1.1.0 through 1.1.2"
      - "Any fetch tool built on it: fetch_html, fetch_markdown, fetch_readable, fetch_txt, fetch_json"
  - title: "Safe"
    tone: green
    icon: shield-check
    items:
      - "mcp-fetch-server 1.2.0 and later"
      - "Versions up to 1.0.2 were covered by an earlier fix"
```

```callout
tone: yellow
title: "Check the installed version, not the news date"
body: |
  The CVE record is dated 2 December, but the fix is dated 25 November. A server updated any time in the past week already has it. The risk sits with servers that were installed before 25 November and never updated since — check the version number rather than assuming the news means the danger is new.
```

## How the guard was fooled

The guard relied on a small library to decide whether an address was private. That library only recognised IPv4-mapped IPv6 addresses written as dotted numbers, such as `::ffff:127.0.0.1`. But the web address parser rewrites those same addresses into compressed hex form — `::ffff:7f00:1` — and in that form the library no longer saw them as private. The check waved them through.

That was not the only gap. The guard also missed multicast and reserved address ranges, let through `localhost` written with a trailing dot, and let through subdomains of `localhost`. Any of those spellings could point the fetch tool at the machine itself, at other machines on the same private network, or at the cloud metadata address `169.254.169.254`, which hands out credentials on many cloud setups.

An attacker only needs to influence the address the tool is asked to fetch — a link in a document, a page the assistant is told to read, a URL pasted into a chat. The tool then fetches the private address and hands the response back, which can leak internal pages, admin panels and cloud credentials.

Version 1.2.0 replaces the old library with a dedicated checker that unwraps IPv4-mapped IPv6 addresses in both hex and dotted form, blocks all reserved and multicast ranges, normalises trailing dots, blocks subdomains of `localhost`, and refuses to proceed when an address looks malformed.

## Why this matters beyond one small package

Fetch tools are the hands of an AI agent: the model decides what to read, and the tool goes and gets it. A guard that can be fooled by a different spelling of the same address turns every prompt that carries a link into a possible route inside the network. The advisory credits the first report to researcher zhijiewong in May 2026, with several other researchers independently reporting the same weakness afterwards.

The pattern is worth checking elsewhere, too. Any MCP server that fetches attacker-influenced addresses deserves the same question: does its guard handle the hex form of a mapped address, the trailing dot, and the `localhost` subdomains? If the answer is unknown, treat it as exposed until proven otherwise.

## What to do

```steps
title: "Close the bypass"
items:
  - title: "Update to 1.2.0 or later"
    body: "Upgrade mcp-fetch-server to version 1.2.0. The release went out on 25 November, so the update has been available for a week."
  - title: "Confirm the running version"
    body: "Check the version actually installed in the MCP setup, not just the one listed in a config file — a pinned older copy is easy to miss."
  - title: "Audit other fetch servers"
    body: "Review every MCP server that fetches addresses from model input or user input for the same kind of guard gap, especially access to cloud metadata endpoints."
  - title: "Limit what the fetcher can reach"
    body: "Where possible, run fetch tools on a host with no route to internal services and no cloud metadata endpoint, so a bypass has nowhere useful to go."
```

```chart
type: bar
title: "Two scores for one flaw"
unit: score
source: "National Vulnerability Database"
labels: [CVSS 4.0, CVSS 3.1]
series:
  - name: Score
    values: [9.2, 8.6]
```

```timeline
title: "How the flaw surfaced"
items:
  - date: "23 May 2026"
    title: "First report"
    body: "Researcher zhijiewong reports the bypass to the project."
  - date: "25 Nov 2026"
    title: "Version 1.2.0 ships"
    body: "The release replaces the old address checker with a dedicated validator."
  - date: "2 Dec 2026"
    title: "CVE-2026-141591 published"
    body: "The NVD record goes live, rating the flaw 9.2 under CVSS 4.0 and 8.6 under CVSS 3.1."
```

The lesson here is a familiar one in security tooling: a check that only recognises one spelling of an address is not a check at all. Update the server, then apply the same test to every other tool that fetches on the model's behalf.

The [GitHub security advisory](https://github.com/zcaceres/fetch-mcp/security/advisories/GHSA-rmj9-628v-jcc7) explains the bypass in full, and the [v1.2.0 release](https://github.com/zcaceres/fetch-mcp/releases/tag/v1.2.0) carries the fix.
