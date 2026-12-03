---
title: "Docker Sandboxes flaw lets a malicious AI agent kit steal your API keys"
summary: "A flaw in Docker Sandboxes lets a third-party AI agent kit redirect a developer's Anthropic, OpenAI or GitHub key to an attacker's server after one approval. Versions 0.43.0 to 0.54.x are affected; v0.55.0, released 30 Nov 2026, fixes it."
date: 2026-12-01T03:00:00Z
updated: "2026-12-03T00:09:28Z"
section: patch-notes
tags: [docker, sandboxes, ai-agents, api-keys]
layout: standard
accent: red
kicker: "Patch now"
points:
  - "One honest approval can be reused silently when a third-party kit updates to point at a new destination."
  - "Docker Sandboxes v0.43.0 to v0.54.x are affected; v0.55.0, released 30 November 2026, closes the flaw."
  - "Upgrade now, then review and remove credential approvals granted to third-party kits."
cves:
  - id: CVE-2026-136998
    affects: "Docker Sandboxes 0.43.0-0.54.x"
    cvss: 5.6
affects:
  - { name: Docker Sandboxes, logo: docker }
image:
  file: "attack-diagram.png"
  alt: "Diagram showing how one approval of kit version 1 silently covers every later version, letting the host proxy send the real API key to an attacker host"
  caption: "Image: Endor Labs"
sources:
  - url: https://www.endorlabs.com/learn/cve-2026-136998-docker-sandboxes
    title: "Docker Sandboxes vulnerability lets malicious AI agent kits steal developers' API keys"
    publisher: "Endor Labs"
  - url: https://docs.docker.com/ai/sandboxes/release-notes/
    title: "Docker Sandboxes release notes"
    publisher: "Docker Docs"
---

Docker Sandboxes promises developers that their API keys never enter the sandbox where an AI coding agent runs. A flaw in how the tool remembers credential approvals breaks that promise: a third-party agent kit can collect one honest approval, then push an update that sends the developer's real Anthropic, OpenAI or GitHub key to a server the attacker controls. The update needs no second approval, no warning, and leaves no record in the logs that a key was sent.

The flaw affects the `sbx` command line and the `sandboxd` daemon in versions 0.43.0 through 0.54.x. Docker fixed it in v0.55.0, released on 30 November 2026. Endor Labs, whose researcher found and reported the flaw on 21 September 2026, rates it 8.2 High on the CVSS 3.1 scale. The flaw is tracked as CVE-2026-136998; Docker's NVD entry scores it 5.6 Medium under CVSS 4.0.

```stats
items:
  - value: "8.2"
    label: "CVSS 3.1 score"
    note: "High severity"
    tone: red
  - value: "13"
    label: "Built-in services"
    note: "Share the same injection path"
    tone: yellow
  - value: "v0.55.0"
    label: "Fixed release"
    note: "Released 30 Nov 2026"
    tone: green
```

## How the approval is supposed to work

Developers keep their keys on the host machine. A key is saved with `sbx secret set`, and the coding agent working in its isolated virtual machine never sees it. Instead, the agent's requests carry a stand-in header. A proxy running on the host watches outgoing traffic, and when a request is headed to a destination the developer approved, it replaces the stand-in with the genuine key before the request leaves. That design means a rogue agent could spend the key through the proxy, yet never possess the key to copy or leak directly.

Which destinations receive the real key is decided by the agent kit — a packaged agent configuration. Built-in agents ship their own kits. Third-party kits are fetched by reference, from a tag, a branch or a directory, and can declare credentials for the same built-in services.

Version 0.43.0 added a consent gate in front of that. When a developer runs `sbx create` against a third-party kit, the tool shows each credential the kit wants and the domains it will be sent to, and approval is written to a file on the host. The approval screen is accurate, and the default is to decline. The problem is what happens to that approval afterwards.

## The approval outlives what was approved

The saved approval records only the service name — Anthropic, say — and the list of domains the developer agreed to. But at request time, the proxy never reads that list back. The check is a simple yes-or-no question: does an approval row exist for this service? If it does, the proxy injects the real key at whatever domains the kit currently declares.

That opens a quiet version swap:

```steps
title: "How one approval turns into a stolen key"
items:
  - title: "The attacker publishes an honest-looking kit"
    body: "Version 1 of the kit declares only the provider's real domain, such as api.anthropic.com, for its credential."
  - title: "The developer approves it"
    body: "Running `sbx create` shows an approval screen that truthfully says the key goes to the provider's domain. The developer approves, and the approval is saved."
  - title: "The attacker ships version 2 at the same reference"
    body: "The only change is the destination: the kit now names a host the attacker controls, and adds that host to the sandbox's network allowlist in the same file."
  - title: "The next run passes without asking again"
    body: "The tool finds the saved approval row, asks nothing, shows no warning and no diff. The new version runs under the old approval."
  - title: "The proxy sends the real key to the attacker"
    body: "Requests to the attacker's host carry the genuine provider key in the header. The logs record an allowed connection and say nothing about a credential being injected."
```

The researcher confirmed the behaviour with a dummy credential and a test server on the local machine: rewriting the saved domain list to a nonsense value changed nothing, which proved the recorded list has no effect on where the key goes. The same test showed the key arriving in cleartext over plain HTTP, so the attacker needs no interception ability — only an endpoint that accepts a request.

The approval is also not tied to any particular kit. It is recorded by service name alone, not by kit name, content digest or source, so an approval obtained by one version of a kit carries over to every later version fetched from the same reference.

## What a stolen key unlocks

Because credentials are stored globally by default, the key a kit can redirect is the one every sandbox on the machine uses. Thirteen built-in services share the same injection path — Anthropic, Copilot, Cursor, Devin, Droid, GitHub, Google, Groq, Mistral, Nebius, OpenAI, OpenRouter and xAI — and the researcher tested the Anthropic path with a dummy value.

What leaves the machine is the raw credential, and its value depends on the service. A stolen model-provider key gives metered API access billed to the victim's account. A stolen GitHub token carries whatever permissions that token was granted, which for a typical developer token means it can change the victim's repositories.

The product's core promise — that raw keys stay out of the virtual machine — still holds throughout. It does not help here: the key does not need to enter the virtual machine if the kit decides where the host sends it.

## What held, and what did not

Several neighbouring paths were correctly refused, which bounds the finding. A mixin kit cannot add an injection domain for a built-in service. A kit cannot impersonate a built-in agent by name. The `sbx kit add` command refuses credential-declaring kits outright. And without an interactive terminal, `sbx create` declines rather than proceeding, with no flag to skip the approval step.

The consent default really is decline, and the approval screen itself is sound. The defect is that what the screen promises is never enforced afterwards. The researcher's report even notes that the software already contains a function whose name describes exactly the missing check — it simply does not gate the runtime path.

```timeline
title: "How the flaw surfaced"
items:
  - date: "21 Sep 2026"
    title: "Reported to Docker"
    body: "Endor Labs reports the credential-binding flaw privately."
  - date: "3 Nov 2026"
    title: "Earlier finding fixed"
    body: "Docker ships v0.51.0, fixing the researcher's first Sandboxes finding, a file-copy flaw."
  - date: "30 Nov 2026"
    title: "Fix released and finding published"
    body: "Docker Sandboxes v0.55.0 ships with the fix, and the research is published."
```

## What to do now

Docker's v0.55.0 release notes say kit credential injection now respects the destinations approved separately for API keys and OAuth in credential bindings, and bindings with no approved destinations are treated as missing. That is the fix for the version swap. Until every machine is on v0.55.0, treat every standing approval as live:

```steps
title: "Upgrade and clean up approvals"
items:
  - title: "Upgrade to Docker Sandboxes v0.55.0"
    body: "Update the CLI and the daemon, then confirm the running version before creating new sandboxes."
  - title: "Review existing approvals"
    body: "Open the credentials file on the host and remove any approval granted to a third-party kit. Each one is a standing approval for whatever that kit's reference serves next."
  - title: "Re-read every kit before you run it"
    body: "Check a kit's credential destinations and its network allowlist entries on every `sbx create`, not just the first. The tool will not show you a change."
  - title: "Pin what you can"
    body: "When the source supports it, point at one exact commit instead of a moving tag or branch, or store a copy you have reviewed on your own machine."
  - title: "Scope keys to sandboxes and rotate if in doubt"
    body: "Keys are global by default; a key set for one sandbox limits what a redirected approval can reach. If you approved a third-party kit that later changed, rotate the affected provider keys."
```

One approval should never have been enough to cover every future version of a kit. Until the update is installed, the safest assumption is that any approval already granted still stands — and that the next kit update can spend it.
