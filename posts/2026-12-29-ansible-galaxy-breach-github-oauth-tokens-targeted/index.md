---
title: "Ansible Galaxy breach targeted GitHub sign-in tokens: revoke its access"
summary: "Ansible Galaxy confirmed a security incident on 28 December 2026 and stayed offline. Attack code uploaded on 7 December queried users' GitHub OAuth tokens."
date: 2026-12-29T12:52:00Z
section: breach-watch
tags: [data-breach, api-keys, passwords]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "The Ansible Community confirmed on 28 December 2026 that Galaxy suffered a security incident and remains offline."
  - "Containment included taking the site offline on 26 December, rotating credentials and ending every Galaxy session."
  - "StepSecurity traced 14 attacker uploads on 7 December that ran code inside Galaxy's import worker."
  - "The final upload queried the database for users' GitHub OAuth tokens and the admin password hash."
  - "No evidence yet shows tokens were taken or used, or that any of 1,026 checked collection versions was tampered with."
affects:
  - name: "Ansible Galaxy"
image:
  file: "ansible-galaxy-attack-flow.png"
  alt: "Diagram of how an uploaded collection ran code in the Galaxy import worker and read worker credentials"
  caption: "Image: StepSecurity"
sources:
  - url: https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041
    title: "Galaxy.ansible.com currently down"
    publisher: "Ansible Community Forum"
  - url: https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure
    title: "Ansible Galaxy Compromise: What We Verified Across 1,026 Collection Versions, and How to Check Your Exposure"
    publisher: "StepSecurity"
  - url: https://thehackernews.com/2026/12/hackers-breached-ansible-galaxy-and.html
    title: "Hackers Breached Ansible Galaxy and Planted Code Targeting Users' GitHub OAuth Tokens"
    publisher: "The Hacker News"
related: [security]
---

Ansible Galaxy, the public registry where teams publish and download shared Ansible automation code, confirmed a security incident on 28 December 2026 and remained offline. The Ansible Community said containment included taking the site down, rotating credentials and invalidating every Galaxy session while forensic work continued. The registry had already been offline since 26 December, first described as maintenance.

What makes this incident unusual is the target list. An investigation by StepSecurity, built from copies of the attacker's own uploads kept by a public mirror, shows code designed to run on Galaxy's servers and read the credentials Galaxy itself holds, ending with a database query for the GitHub OAuth tokens of Galaxy users.

```timeline
title: "How the Galaxy incident unfolded"
items:
  - date: "7 Dec 2026"
    title: "Fourteen uploads in eleven minutes"
    body: "Between 09:11 and 09:22 UTC, one namespace uploaded test collections whose code ran inside the import worker."
  - date: "26 Dec 2026"
    title: "Galaxy taken offline"
    body: "The compromise was reported to Red Hat and the registry went down at 16:25 UTC, first called maintenance."
  - date: "27 Dec 2026"
    title: "Documentation step switched off"
    body: "Red Hat committed a change disabling the importer setting that ran the documentation tool on uploads."
  - date: "28 Dec 2026"
    title: "Security incident confirmed"
    body: "At 14:20 UTC the Ansible Community confirmed the incident, credential rotation and session invalidation."
    tone: red
```

## How an upload ran code on Galaxy's servers

StepSecurity's analysis, which Red Hat has not yet confirmed as the root cause, points at the import worker that processes new collections. To build documentation pages, the worker ran a documentation tool that imports a collection's Python files, so code placed at the top level of those files executed inside the worker, with access to the credentials Galaxy uses for its database, storage and cluster.

The fourteen uploads show a methodical sweep over about eleven minutes on 7 December. Early versions read environment variables, cloud key files, Galaxy settings and cluster service tokens, and asked cloud metadata services for temporary credentials. Later ones listed cluster namespaces, pods and secrets. The final upload connected to Galaxy's database with the worker's own credentials and selected three things: GitHub OAuth tokens belonging to users, the administrator account's password hash, and a count of linked GitHub accounts.

Results left through Galaxy itself. Each payload printed its findings into the import error log and then failed deliberately, so the uploader simply read the log Galaxy shows back. StepSecurity found no external server and no command-and-control address in the recovered code, which means there is no network indicator for defenders to block.

Two limits deserve emphasis. Nothing published so far establishes that any GitHub token was actually taken out or used, and the permissions Galaxy requested at GitHub sign-in have not been published, so the reach of a stolen token is unknown. The Ansible notice also does not say whether the standing GitHub authorisations users granted were revoked, which is why the advice below puts that step in users' own hands.

## Were downloaded collections tampered with?

That is the question every team that pulled code from Galaxy between 7 and 26 December needs answered, because storage credentials could in principle have been used to replace a published archive. StepSecurity recovered 1,026 collection versions published in that window from public mirrors and checked all of them: 374 matched their maintainers' git release tags file for file, and the other 652 were compared against their previous versions with every change reviewed. It found no malicious change to any collection a user would install, and no new dependency on an unknown namespace among roughly 700 dependency and metadata changes.

That is reassurance with edges. The review covers what public mirrors preserved; archives served only to particular downloaders would not appear, nine replacement archives could not be recovered, and some legacy role metadata could not be checked. StepSecurity calls its result explicitly not an all-clear, and whether any collection was modified remains unestablished until Red Hat publishes its findings. Installing a collection did not run the attack code, which executed only on Galaxy's servers.

## What Galaxy users should do now

```steps
title: "Revoke, rotate, and inventory"
items:
  - title: "Revoke Galaxy's GitHub access"
    body: "Anyone who ever signed in to Galaxy with GitHub should remove the Ansible Galaxy app under GitHub Settings, then Applications, then Authorized OAuth Apps, even if nothing was downloaded this month."
  - title: "Rotate publishing tokens"
    body: "Replace any Galaxy API token used to publish collections and update every system that stores it."
  - title: "Map December downloads"
    body: "List everything machines and CI pipelines fetched from Galaxy since 7 December, including re-downloads of pinned versions, and keep caches and mirrors intact as evidence."
  - title: "Do not re-download on return"
    body: "Keep using copies already held. Wait until Red Hat publishes which versions, if any, were affected before fetching fresh archives from Galaxy."
  - title: "Self-hosted registries: disable the importer step"
    body: "Operators of galaxy_ng or Private Automation Hub should switch off the documentation setting in the importer, review imports since 7 December, and rotate worker credentials."
```

Galaxy is a reminder that a package registry is a credential store as well as a download shelf: it holds sign-in tokens for its users, publishing tokens for its maintainers, and cloud keys for itself, all reachable from one worker that runs untrusted uploads. Until Red Hat publishes a root cause and an affected-version list, the safe posture is narrow and concrete: revoke the GitHub grant, rotate publishing tokens, and treat December downloads as inventory to be verified against maintainers' own tags rather than against Galaxy.
