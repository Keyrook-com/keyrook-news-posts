---
title: "Fastify file uploads can hang on a 67 KB request — update @fastify/busboy to 3.2.7"
summary: "A single unauthenticated upload of about 67 KB can stall @fastify/busboy forever, leaving Fastify file uploads hanging. Version 3.2.7, released 2 December 2026, fixes it."
date: 2026-12-02T12:00:00Z
section: patch-notes
tags: [fastify, nodejs, patch]
layout: standard
accent: red
kicker: "Patch alert"
points:
  - "A single unauthenticated upload of about 67 KB can hang a Fastify file upload forever."
  - "@fastify/busboy 3.2.7, released 2 December 2026, fixes the flaw."
  - "As a stopgap, set Fastify's handlerTimeout so a hung handler is eventually killed."
cves:
  - id: CVE-2026-135275
    affects: "@fastify/busboy"
    cvss: 7.5
affects:
  - name: "@fastify/busboy"
image:
  file: "fastify-logo.png"
  alt: "Fastify logo on a dark background"
  caption: "Image: Fastify"
sources:
  - url: "https://github.com/fastify/busboy/security/advisories/GHSA-5mv5-vr5f-hmvr"
    title: "@fastify/busboy vulnerable to Denial of Service via a skipped last part that fills its stream buffer"
    publisher: "GitHub"
related: [security]
---

A single small file upload can freeze a Fastify server's upload handling for good. The flaw, CVE-2026-135275, sits in @fastify/busboy, the streaming parser that reads multipart form data for Fastify's file-upload plugin. Send one crafted upload of about 67 KB — no login needed — and the request never finishes, even after the sender disconnects. Version 3.2.7, released on 2 December 2026, fixes it.

```stats
items:
  - value: "67 KB"
    label: "One upload is enough"
    tone: red
  - value: "7.5"
    label: "CVSS score, High"
    tone: red
  - value: "3.2.7"
    label: "Fixed version"
    tone: green
  - value: "1.0.0–3.2.6"
    label: "Versions affected"
    tone: yellow
```

## How the stall happens

Multipart uploads arrive as a series of parts, and the parser skips some of them — a part with a broken or missing Content-Disposition header, for instance, or one that arrives after a configured limit on files, fields, or parts has been reached. Normally a skipped part is simply discarded. The flaw appears when the skipped part is the last one in the request and carries at least one full stream buffer of data: 65,536 bytes on Linux, 16,384 on Windows.

In that case the parser holds on to a write callback it never releases. The closing boundary of the request arrives in the same chunk, so the part's stream has already ended and is never read again. The parser then waits for an event that will never come: it emits neither a finish nor an error, and the upload request stays open indefinitely. Through @fastify/multipart 10.1.9, that means the Fastify handler for the upload never settles — not even when the client gives up and disconnects.

```callout
tone: red
title: "A quiet way to tie up a server"
body: |
  Nothing in this attack looks dramatic. There is no crash, no error log, and no large payload to spot. Each stalled upload simply holds a handler open, so repeated small uploads can quietly exhaust a server's capacity to take new ones.
```

## Who is affected

Any application that feeds untrusted multipart form data to @fastify/busboy is affected — directly, or through @fastify/multipart. Versions 1.0.0 through 3.2.6 of @fastify/busboy carry the flaw. This is a defect in the upload parser itself, not in Fastify's proxy or routing code, so it reaches any service that accepts file uploads through these libraries.

## What to do

```steps
title: "Close the flaw"
items:
  - title: "Upgrade @fastify/busboy to 3.2.7 or later"
    body: "That is the fix. If you use @fastify/multipart, move to a release that bundles the patched parser."
  - title: "Set handlerTimeout as a stopgap"
    body: "If you cannot upgrade right away, give Fastify a handler timeout so a hung upload handler is eventually killed and its resources released."
  - title: "Do not rely on request limits alone"
    body: "There is no complete application-level workaround, because the stall happens inside the parser. Size limits will not stop it — the trigger upload is only about 67 KB."
```

```js
const fastify = Fastify({
  handlerTimeout: 30000
})
```

The timeout above is only a safety net: it bounds the damage from a hung handler, it does not fix the parser. Upgrading to 3.2.7 is the repair. The full details are in the [security advisory](https://github.com/fastify/busboy/security/advisories/GHSA-5mv5-vr5f-hmvr).
