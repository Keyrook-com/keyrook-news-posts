---
title: "TeamCity flaw lets attackers hijack build agents without logging in: update now"
summary: "JetBrains disclosed CVE-2026-136858 on 3 December 2026, a critical TeamCity flaw rated 9.1 that lets an attacker with no login pose as a build agent. Update to 2026.1.7, 2026.2.3 or 2026.3."
date: 2026-12-03T09:00:00Z
section: patch-notes
tags: [jetbrains, teamcity, vulnerabilities, devops]
layout: feature
accent: red
kicker: "Critical flaw"
points:
  - "JetBrains disclosed CVE-2026-136858 on 3 December 2026, rated 9.1, in TeamCity On-Premises."
  - "An attacker with no login who can reach the server can pose as an authorised build agent."
  - "A hijacked agent can intercept builds, read build secrets and publish tampered artifacts."
  - "Update to 2026.1.7, 2026.2.3 or 2026.3, or install the security patch plugin. TeamCity Cloud needs no action."
cves:
  - id: CVE-2026-136858
    affects: "JetBrains TeamCity"
    cvss: 9.1
affects:
  - name: "JetBrains TeamCity"
    logo: teamcity
image:
  file: "teamcity-cover.png"
  alt: "The TeamCity logo by JetBrains"
  caption: "Image: JetBrains"
sources:
  - url: https://blog.jetbrains.com/teamcity/2026/12/cve-2026-136858/
    title: "Critical Security Issue Affecting TeamCity On-Premises (CVE-2026-136858): Update to 2026.1.7, 2026.2.3, or 2026.3 Now"
    publisher: "JetBrains"
  - url: https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html
    title: "Critical JetBrains TeamCity Flaw Lets Attackers Hijack Build Agents Without Authentication"
    publisher: "The Hacker News"
---

JetBrains disclosed a critical flaw in TeamCity On-Premises on 3 December 2026 that lets an attacker take over an authorised build agent without logging in. The flaw, CVE-2026-136858, is rated 9.1, and it affects all TeamCity On-Premises versions. The fix is already out: update to 2026.1.7, 2026.2.3 or 2026.3, or install the security patch plugin JetBrains released alongside the advisory.

The weakness sits in agent registration. An unauthenticated attacker who can reach a TeamCity server over HTTP or HTTPS can impersonate an existing authorised build agent. A successful attack can displace the real agent and intercept the builds assigned to it.

## What a hijacked agent can do

Build agents are trusted workers: they receive build jobs, run them, and handle the secrets those jobs need. Posing as one puts an attacker inside that trust. JetBrains says an attacker could intercept builds, access build secrets, and tamper with build results and artifacts. The damage does not stop at the build server either — downstream builds that consume those artifacts could execute attacker-supplied code.

```callout
tone: red
title: "Treat suspect artifacts as untrusted"
icon: warning
body: |
  If a server may have been attacked, JetBrains advises treating artifacts
  from affected builds as untrusted until verified, and tracing where they
  were used or deployed. Rotate any credentials passed to builds that may
  have been intercepted.
```

There is no evidence of active exploitation at the time JetBrains published the advisory. Security researcher Jiawei Guo reported the flaw privately on 24 November 2026. The disclosure comes nearly four months after another critical TeamCity flaw, CVE-2026-63077, rated 9.8, was weaponised in real-world attacks — a reminder that TeamCity servers are watched closely by attackers.

## What to do now

```steps
title: "Fix it today"
items:
  - title: "Update the server"
    body: "Install 2026.1.7, 2026.2.3 or 2026.3, or use TeamCity's automatic update. TeamCity Cloud customers need no action — JetBrains already applied the fix there."
  - title: "Or install the patch plugin"
    body: "If an update is not possible yet, install the security patch plugin, available for TeamCity 2021.2 and later. It installs without restarting the server. On 2026.2.2 and later, turn on automatic security patch installation."
  - title: "Check the server log for takeover attempts"
    body: "Search teamcity-server.log for entries containing 'of the existing agent, but different authorization token'. A non-empty token may indicate a takeover attempt; entries with an empty token are expected and can be ignored."
  - title: "Lock down the agent endpoint"
    body: "Configure the reverse proxy to allow requests to /app/agents and its subpaths only from IP addresses where legitimate build agents originate, including cloud agent addresses and NAT gateways."
```

TeamCity servers also deserve the usual hardening: limit access to trusted networks, use a VPN or other network controls for anything outside them, and run the server and build agents on separate hosts. The flaw needs no account and no login — only a reachable server — so an internet-facing TeamCity that is still unpatched is the first thing to fix.
