---
title: "Update Next.js now: 16.5.2 fixes eight security flaws"
summary: "Next.js released 16.5.2 and 15.5.31 on 15 December 2026 to fix eight flaws, five rated high, including one that can leak platform credentials."
date: 2026-12-16T13:06:00Z
updated: 2026-12-16T13:15:50Z
section: patch-notes
tags: [vulnerabilities, patch, api-keys]
layout: standard
accent: blue
kicker: "Patch Notes"
toc: true
points:
  - "Next.js 16.5.2 and 15.5.31, released 15 December, fix eight advisories: five high and three medium."
  - "One high flaw can send platform credential headers to an attacker-controlled origin through redirect chains."
  - "Three high flaws let unauthenticated requests exhaust memory on some self-hosted sites and kill the process."
  - "No attacks have been reported, and the advisories carry no CVE numbers yet, so scanners may not flag them."
affects:
  - name: "Next.js"
    logo: nextdotjs
sources:
  - url: https://nextjs.org/blog/december-2026-security-release
    title: "December 2026 Security Release"
    publisher: "Next.js"
related: [security]
---

The Next.js team released **16.5.2** and **15.5.31** on **15 December 2026**, fixing eight security advisories in the December security release. Five are rated high and three medium. Every advisory lists Next.js 16.0.0 to 16.5.1 as affected, with the 15 line affected up to 15.5.29, although the lower bound differs by flaw.

No exploitation has been reported. The reason to move quickly anyway is the mix: two of the high flaws can expose secrets, and three can take a self-hosted site down with unauthenticated requests. The advisories have GitHub advisory identifiers but no CVE numbers yet, so a scanner that waits for a CVE record may stay quiet while the vulnerable version keeps running.

```stats
wide: true
caption: "The December 2026 Next.js security release"
items:
  - value: "8"
    label: "Advisories fixed"
    note: "Five high, three medium"
    tone: red
  - value: "16.5.2"
    label: "Fixed 16 release"
    note: "Active LTS line"
    tone: green
  - value: "15.5.31"
    label: "Fixed 15 release"
    note: "Maintenance LTS line"
    tone: blue
  - value: "0"
    label: "CVE numbers assigned"
    note: "GitHub advisory identifiers only"
    tone: yellow
```

## The two flaws that leak secrets

The sharpest issue is a Server Action redirect chain that can disclose platform credentials. In an affected app, a Server Action redirects to a route in the same application, and that route redirects again to an origin an attacker controls. Platform credential headers can follow that chain to the outside server. The advisory reaches back to Next.js 13.0.0, well beyond the supported lines, and lists no workaround: the upgrade is the fix.

The second secret leak needs a specific misconfiguration. If a self-hosted app sets a custom build output directory that overlaps a folder served as static files, such as a public folder, private build artifacts can be downloaded without authentication. Those artifacts can include the Server Action encryption key. The default build directory is not affected, which makes this easy to check: search the project configuration for a custom output directory and confirm it sits outside every served folder.

## The three flaws that crash servers

Three high advisories end the same way, with the server process running out of memory and being killed.

```cards
columns: 3
wide: true
items:
  - title: "Streaming routes"
    icon: warning
    tone: red
    body: "Automatic handling of HEAD requests to a streaming route handler can make a self-hosted server accumulate memory until it is killed."
  - title: "Crafted TIFF image"
    icon: image
    tone: yellow
    body: "A crafted TIFF sent to the image optimiser can crash it on affected self-hosted apps."
  - title: "Extreme PNG shape"
    icon: image
    tone: yellow
    body: "A PNG with an extreme aspect ratio can exhaust the image optimiser memory through a single request."
```

Self-hosted sites that optimise images from hosts where an attacker can place image files are the most exposed. A container restart policy may bring the process back, but repeated requests can keep knocking it down, so a restart is not a substitute for the patch.

## The medium flaws, and a policy change

The three medium advisories cover cross-site scripting through prefetching a cross-origin link target, an authorisation bypass in middleware through a repeated query parameter, and Turbopack font fetching trusting compromised certificate authorities.

That middle item comes with a change in how future flaws will be handled. The release post says the team will no longer classify proxy, or middleware, bypasses as vulnerabilities, and will fix them as ordinary bugs through regular releases, on the grounds that the proxy layer is not an authorisation boundary. The practical reading for teams is direct: authorisation checks belong in the route, handler or data layer that serves the request, not only in middleware, because a bypass there may no longer arrive with a security advisory attached.

## Upgrade today

```steps
title: "From vulnerable to patched"
items:
  - title: "Check the version you actually run"
    body: "Confirm the installed Next.js version in the lockfile and in production, including sub-packages in a monorepo, not only the version range in the manifest."
  - title: "Upgrade on your line"
    body: "Install version 16.5.2 of the next package on the 16 line, or version 15.5.31 if staying on 15. There is no patched 16.4 release, so older 16 installs move to 16.5.2."
  - title: "Rebuild and redeploy"
    body: "A version bump in the repository does nothing until the app is rebuilt and the new build serves traffic. Confirm the deployed build reports the fixed version."
  - title: "Rotate secrets if the leak conditions applied"
    body: "If Server Action redirects could reach an outside origin, or a custom build directory was web-readable, treat platform credentials and the Server Action encryption key as exposed and rotate them."
  - title: "Move authorisation out of middleware alone"
    body: "Check that protected routes enforce authorisation themselves, in line with the new proxy policy, rather than relying on middleware to stop every request."
```

Teams still on Next.js 13 or 14 have no patch on their line, and at least one advisory reaches back to 13.0.0. For those apps the choice is not which patch to take, but how quickly the move to a supported line can be made.
