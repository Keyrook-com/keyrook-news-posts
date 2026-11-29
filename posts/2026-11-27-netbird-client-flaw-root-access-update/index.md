---
title: "NetBird client flaw could give a local user root access — update to 0.76.0"
summary: "NVD published the record for a NetBird client flaw on 26 November 2026: versions 0.5.0 to 0.75.1 let any local user hijack the VPN peer and open a root shell. Version 0.76.0 closes the hole."
date: 2026-11-27T12:00:00Z
section: patch-notes
tags: [vpn, netbird, linux, macos, windows]
points:
  - "NetBird client versions 0.5.0 to 0.75.1 let any local user control the VPN daemon."
  - "A low-privilege account could hijack the peer and open a root shell."
  - "Version 0.76.0 or later closes the hole — update, and check shared machines first."
cves:
  - id: CVE-2026-115576
    affects: "NetBird client, versions 0.5.0 to 0.75.1"
    cvss: 8.8
affects:
  - name: "NetBird"
image:
  file: "netbird.png"
  alt: "NetBird diagram showing two peers linked by a WireGuard tunnel, with management, signal, STUN and relay services above them"
  caption: "Image: NetBird"
sources:
  - url: "https://github.com/netbirdio/netbird/security/advisories/GHSA-qcpp-8vwj-hhwr"
    title: "Local Privilege Escalation via Unauthenticated IPC Socket"
    publisher: "GitHub Security Advisory"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-115576"
    title: "CVE-2026-115576 Detail"
    publisher: "NIST National Vulnerability Database"
  - url: "https://github.com/netbirdio/netbird/releases/tag/v0.76.0"
    title: "Release v0.76.0"
    publisher: "NetBird"
related: [security]
---

NetBird's zero-trust VPN client carried a local privilege flaw for more than four years, and the public record for it landed on 26 November 2026. NVD published CVE-2026-115576 with a score of 8.8 out of 10: any user logged in to the same machine could take over the NetBird daemon and end up with a root shell. The fix is version 0.76.0, released in July — so anyone still running an older client should update now.

![NetBird diagram showing two peers linked by a WireGuard tunnel, with management, signal, STUN and relay services above them](netbird.png "NetBird's services link peers over a WireGuard tunnel.")

"Image: NetBird"

## What happened

The NetBird client runs a background daemon with high privileges, and that daemon listens for control commands from programs on the same machine. Until version 0.76.0 it never asked who was calling. On Linux, macOS and FreeBSD the channel is a Unix socket at `/var/run/netbird.sock`, open to every local user. On Windows it is a loopback TCP listener on port 41731 that carries no caller identity at all.

That meant any low-privilege account on the machine could issue every daemon command. The advisory lists what follows from that: reading VPN settings such as the management server address, WireGuard port, peer addresses and SSH settings; rewriting the daemon's root-owned configuration to switch on SSH root login, switch off SSH authentication and switch off the firewall; dropping the VPN connection; unregistering the peer from its owner's account; and re-registering the peer under an attacker's account with a setup key. The last step opens a root shell through the client's built-in SSH server, which starts with no login check once the tampered settings are in place.

Every client release from 0.5.0, in March 2022, through 0.75.1 is affected. A security researcher reported the flaw to NetBird, and the fix landed in version 0.76.0. The daemon now works out each local caller's identity from the kernel and demands root — or an administrator on Windows — before it will switch on the SSH server, allow SSH root login, switch off SSH authentication, change the management server or unregister a peer. On Windows the loopback listener is gone, replaced by a named pipe. Ordinary actions such as reading the daemon's status or disconnecting still work for any local user.

```chart
type: bar
title: "CVE-2026-115576 scores"
unit: points
source: "https://nvd.nist.gov/vuln/detail/CVE-2026-115576"
labels: ["Base score", "Impact", "Exploitability"]
series:
  - name: "CVSS 3.1"
    values: [8.8, 6.0, 2.0]
```

## What this means for you

The key limit is that an attacker needs an account on the machine first. This is not a flaw anyone can reach over the internet: the socket and the loopback listener only answer programs already running locally. On a laptop or desktop that only you use, the risk is low — there is nobody else logged in to abuse it. The risk is real on shared machines: a multi-user server, a family computer with several accounts, a lab machine, or any computer where untrusted users can log in. There, the lowest-privilege account could become root.

The VPN tunnel itself was not broken — the WireGuard encryption between peers held. The hole sat beside it, in the local control channel the daemon trusted without checking. NetBird's advisory does not report attacks using this flaw.

## What to do

1. Check the version on every machine that runs NetBird. In a terminal, run `netbird version`, or open the client and look at the version it shows.
2. If the version is below 0.76.0, update to 0.76.0 or later — the current release is 0.83.2 — from [NetBird's releases page](https://github.com/netbirdio/netbird/releases).
3. On a shared machine, install the update before other users log in again. Afterwards, open the client and confirm the peer is still registered to your own account.
4. If you run scripts that switch on SSH access or change the management server from an unprivileged session, run them with `sudo`, or from an elevated prompt on Windows. Version 0.76.0 now requires root or administrator for those settings, while switching them off works as before.
