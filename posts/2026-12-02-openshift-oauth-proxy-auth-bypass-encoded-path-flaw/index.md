---
title: "OpenShift oauth-proxy: encoded paths slip past the login check"
summary: "A 7.4 flaw in OpenShift's oauth-proxy lets unauthenticated attackers reach protected pages with percent-encoded paths. Red Hat disclosed it on 1 December 2026; no fix yet."
date: 2026-12-02T06:00:00Z
section: patch-notes
tags: [openshift, red-hat, oauth-proxy, patch]
layout: brief
accent: yellow
kicker: "Workaround"
points:
  - "The proxy checks login exemptions against the decoded path but forwards the encoded one upstream."
  - "A crafted request with percent-encoded path traversal can reach protected pages without logging in."
  - "Tighten skip-auth rules to exact paths until the Red Hat fix lands."
cves:
  - id: CVE-2026-140330
    affects: "oauth-proxy in Red Hat OpenShift Container Platform 4 and 5"
    cvss: 7.4
affects:
  - { name: "Red Hat OpenShift", logo: "redhatopenshift" }
image:
  file: "diagram.png"
  alt: "oauth-proxy flaw CVE-2026-140330 at 7.4, with the workaround"
  caption: "Encoded paths slip past the login check."
sources:
  - url: "https://access.redhat.com/security/cve/CVE-2026-140330"
    title: "CVE-2026-140330"
    publisher: "Red Hat"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-140330"
    title: "CVE-2026-140330 Detail"
    publisher: "NVD"
---

A flaw in the oauth-proxy that guards services on Red Hat OpenShift lets an unauthenticated attacker reach protected pages without logging in. The bug, CVE-2026-140330, scores 7.4. Red Hat disclosed it on 1 December 2026, and no fixed build has landed yet.

The mismatch is between two views of the same request. The proxy decides whether a path is exempt from login by looking at the decoded path, but it forwards the raw, still-encoded path to the service behind it. A crafted request carrying percent-encoded path traversal can therefore pass the exemption check and then, once the upstream server resolves the traversal, land on a restricted endpoint with no login at all.

The fix, until Red Hat ships one, is configuration. Remove or tighten `-skip-auth-regex` and `-bypass-auth-for` rules: require exact-path matching, such as `^/metrics$`, instead of prefix patterns that an encoded traversal can slide under. Where that is not practical, put an extra normalisation layer in front of the proxy that rejects percent-encoded traversal sequences outright. Then apply the Red Hat fix when the errata arrives.

[Red Hat's CVE page](https://access.redhat.com/security/cve/CVE-2026-140330) carries the full description and the list of affected releases.
