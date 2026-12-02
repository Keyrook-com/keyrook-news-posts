---
title: "FreeIPA: a predictable all-zero hash lets attackers log in as any user"
summary: "FreeIPA writes a predictable all-zero NT hash when hash generation is off, letting anyone log in as any user without a password. CVE-2026-108122 scores 9.8 and has no fix yet."
date: 2026-12-02T06:00:00Z
section: patch-notes
tags: [freeipa, red-hat, identity, patch]
layout: standard
accent: red
kicker: "No patch yet"
points:
  - "Turning off NT hash generation makes FreeIPA store an all-zero hash that never changes."
  - "An attacker who knows any valid username can then log in as that user with no password."
  - "Re-enable NT hash generation and force password resets; no fixed package exists yet."
cves:
  - id: CVE-2026-108122
    affects: "FreeIPA on Red Hat Enterprise Linux 8, 9 and 10"
    cvss: 9.8
affects:
  - { name: "FreeIPA" }
  - { name: "Red Hat Enterprise Linux", logo: "redhat" }
image:
  file: "diagram.png"
  alt: "FreeIPA flaw CVE-2026-108122 at 9.8, with the mitigation steps"
  caption: "A predictable hash value turns into a login for any account."
sources:
  - url: "https://access.redhat.com/security/cve/CVE-2026-108122"
    title: "CVE-2026-108122"
    publisher: "Red Hat"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-108122"
    title: "CVE-2026-108122 Detail"
    publisher: "NVD"
---

A flaw in FreeIPA, disclosed by Red Hat on 30 November 2026, lets a remote attacker log in as any user without knowing a password. The bug, CVE-2026-108122, scores 9.8. It affects FreeIPA identity servers on Red Hat Enterprise Linux 8, 9 and 10 that are joined to an Active Directory trust. There is no fixed package yet, so the defence is a configuration change plus password resets.

## How a disabled setting becomes a skeleton key

FreeIPA can store an NT hash for each account so that Samba can answer NTLM logins. Administrators who switch that generation off expect the stored hash to simply stay empty. Instead, on the next password change FreeIPA writes a predictable all-zero value into the `ipaNTHash` attribute. The Samba password database backend then accepts that value without checking whether it is real.

The result is a classic pass-the-hash attack with no hash to steal. An attacker who knows any valid username — and usernames are rarely secret — can present the all-zero hash and be accepted as that user. On a server configured for Active Directory trust, that can mean impersonating privileged accounts and reaching or changing cross-forest trust settings.

## What to do now

Red Hat lists every supported release as affected and has published a mitigation rather than a patch. Administrators who turned NT hash generation off on a server with an Active Directory trust should turn it back on:

```shell
ipa config-mod --setattr='ipaconfigstring=AllowNThash'
```

Turning the setting back on is not enough on its own. Hashes that were already zeroed stay zeroed, so force a password reset for every affected account after re-enabling it — only a fresh password change writes a real hash. As a second layer, restrict network access to the server's SMB and RPC ports, 139 and 445, to only the hosts that genuinely need Active Directory trust connectivity, and keep that restriction until a fixed FreeIPA build arrives.

```callout
tone: red
title: "Do both steps"
body: |
  Re-enabling hash generation without resetting passwords leaves the all-zero values in place. Reset passwords **after** the setting is back on, and watch for Red Hat's errata for a permanent fix.
```

If your FreeIPA servers never had NT hash generation switched off, or have no Active Directory trust, this flaw does not apply to you. The dangerous combination is the trust plus the disabled setting — check both before deciding you are safe.

[Red Hat's CVE page](https://access.redhat.com/security/cve/CVE-2026-108122) carries the full details and the mitigation steps.
