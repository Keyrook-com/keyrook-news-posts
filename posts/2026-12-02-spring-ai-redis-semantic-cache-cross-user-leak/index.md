---
title: "Spring AI cache flaw can serve one user's answers to another"
summary: "Spring disclosed a critical 9.1 flaw on 2 December 2026: a shared Redis semantic cache in Spring AI could hand one user's chatbot answers to another user. Version 2.0.3 fixes it; older lines get enterprise-only releases."
date: 2026-12-02T09:03:00Z
updated: "2026-12-03T07:13:26Z"
section: patch-notes
tags: [spring-ai, redis, chatbots, vulnerabilities]
layout: standard
accent: red
kicker: "Critical flaw"
points:
  - "A shared semantic cache separated users only by the model's instructions, not by who was asking."
  - "One user's cached answer could be served to another user — and an attacker could poison the cache."
  - "Upgrade to the fixed release for your line, and do not share one cache advisor across users until then."
cves:
  - id: CVE-2026-59417
    affects: "Spring AI"
    cvss: 9.1
  - id: CVE-2026-59308
    affects: "Spring AI"
    cvss: 4.2
affects:
  - name: "Spring AI"
    logo: spring
image:
  file: "shared-cache-leak.png"
  alt: "Two people on opposite sides of a glowing shared cache container, with chat bubbles flowing in and one user's reply flowing out toward the other person"
  caption: "One shared cache pool served every user of the app, with nothing separating their answers."
sources:
  - url: "https://spring.io/security/cve-2026-59417/"
    title: "Cross-User Information Disclosure and Cache Poisoning in Spring AI Redis Semantic Cache"
    publisher: "Spring"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-59417"
    title: "CVE-2026-59417 Detail"
    publisher: "National Vulnerability Database"
---

A chatbot that remembers answers is only helpful if it remembers whose answers they are. Spring disclosed a critical flaw on 2 December 2026 in which a shared cache in Spring AI forgot exactly that — and one user's answers could be handed to somebody else.

```stats
wide: true
caption: "Figures from Spring's advisory and the NVD entry for CVE-2026-59417"
items:
  - value: "9.1"
    label: "CVSS score"
    note: "Critical, network reachable, no login needed"
    tone: red
  - value: "3"
    label: "Release lines affected"
    note: "From 1.0 through 2.0.2"
    tone: yellow
  - value: "Never"
    label: "Cache entries expire"
    note: "Entries written through the advisor do not expire"
    tone: red
```

## One cache pool for every user

The flaw sits in `spring-ai-redis-semantic-cache`, the add-on that stores chatbot replies in Redis so a similar question can be answered from the cache instead of calling the model again. Apps wire it up through a `SemanticCacheAdvisor`, and when that advisor is shared by more than one end user, the isolation breaks down.

Cached replies were separated only by a hash of the model's instructions — the text that tells the chatbot how to behave. Nothing in the cache key said which user, session or tenant the reply belonged to, so every user of the app drew from a single shared pool. When one user asked a question and the answer — possibly containing that user's own data — was cached, another user asking a similar question could be served that same cached reply.

The same shared pool opens a second door. An attacker can prime a cache entry with content they control, and that content is then served to later users who ask similar questions. And the entries do not go away on their own: cached entries written through the advisor never expire, so a poisoned or leaking entry stays live until somebody clears it.

Spring notes that this is a leftover gap from an earlier fix. CVE-2026-59308, scored 4.2, addressed isolation by the model's instructions only — it never added the user, session or tenant dimension that would have kept one person's answers away from another's.

## Which versions are affected, and what fixes them

```compare
wide: true
columns:
  - title: "Affected"
    tone: red
    icon: warning
    items:
      - "2.0.0 – 2.0.2"
      - "1.1.0 – 1.1.9"
      - "1.0.0 – 1.0.10"
  - title: "Fixed release"
    tone: green
    icon: shield-check
    items:
      - "2.0.3, open source — available now"
      - "2.0.2.1, enterprise support only"
      - "1.1.10, enterprise support only"
      - "1.0.11, enterprise support only"
```

Version 2.0.3 is the one open-source release with the fix, and it is already published on Maven Central. The other fixed releases — 2.0.2.1, 1.1.10 and 1.0.11 — are for enterprise support customers only.

The fixed versions add a mandatory `SemanticCacheScopeResolver`, which decides the scope in which cached replies may be shared. Applications must define one that derives the scope from a trusted source, such as the authenticated principal — never from a value the end user can choose. If upgrading is not possible right away, Spring's advice is direct: do not use `SemanticCacheAdvisor` in any application that serves more than one end user or tenant.

The flaw was reported by Sai Sreewathsa Kovalluri and Kannan K of Innspark Solutions, and independently by Daehyun Kang.

## What to do now

```steps
title: "Close the gap"
items:
  - title: "Check whether your app uses the Redis semantic cache"
    body: "Look for spring-ai-redis-semantic-cache and a SemanticCacheAdvisor that more than one end user can reach."
  - title: "Upgrade to the fixed release for your line"
    body: "Move to 2.0.3, or to 2.0.2.1, 1.1.10 or 1.0.11 if you have enterprise support."
  - title: "Define a scope resolver from a trusted source"
    body: "After upgrading, add a SemanticCacheScopeResolver that derives the scope from the authenticated principal, not from anything the end user supplies."
  - title: "Do not share one advisor across users until patched"
    body: "If you cannot upgrade yet, stop using SemanticCacheAdvisor in any app that serves more than one user or tenant."
```

Spring's advisory is the [primary source for the affected and fixed versions](https://spring.io/security/cve-2026-59417/), and the [NVD entry for CVE-2026-59417](https://nvd.nist.gov/vuln/detail/CVE-2026-59417) carries the 9.1 score and the weakness details.
