---
title: "Update FFmpeg to 9.1: twelve flaws fixed, two scored 9.2"
summary: "Twelve FFmpeg memory flaws were published in the NVD on 24 November 2026, two scored 9.2. Every version before 9.1 is affected; update to FFmpeg 9.1, released 20 November, and restart services that load it."
date: "2026-11-25T06:33:17Z"
section: "patch-notes"
tags: ["ffmpeg", "media", "video"]
points:
  - "The NVD published twelve FFmpeg memory-corruption flaws on 24 November 2026."
  - "Two flaws are scored 9.2, and three can be reached over a network."
  - "FFmpeg 9.1, released 20 November, closes all twelve."
  - "Update to 9.1 and restart every service that loads the library."
cves:
  - id: "CVE-2026-135706"
    affects: "FFmpeg before 9.1"
  - id: "CVE-2026-135709"
    affects: "FFmpeg before 9.1"
  - id: "CVE-2026-135722"
    affects: "FFmpeg before 9.1"
  - id: "CVE-2026-135723"
    affects: "FFmpeg before 9.1"
  - id: "CVE-2026-135725"
    affects: "FFmpeg before 9.1"
  - id: "CVE-2026-135734"
    affects: "FFmpeg before 9.1"
  - id: "CVE-2026-135736"
    affects: "FFmpeg before 9.1"
  - id: "CVE-2026-135737"
    affects: "FFmpeg before 9.1"
  - id: "CVE-2026-135738"
    affects: "FFmpeg before 9.1"
  - id: "CVE-2026-135740"
    affects: "FFmpeg before 9.1"
  - id: "CVE-2026-135742"
    affects: "FFmpeg before 9.1"
  - id: "CVE-2026-135743"
    affects: "FFmpeg before 9.1"
affects:
  - name: "FFmpeg"
    logo: "ffmpeg"
image:
  file: "main.png"
  alt: "A diagram showing FFmpeg before 9.1 with twelve memory flaws, and an arrow to FFmpeg 9.1 with a shield"
  caption: "FFmpeg before 9.1 carries twelve memory flaws; 9.1 closes them."
sources:
  - url: "https://www.rescana.com/post/ffmpeg-twelve-vulnerabilities-up-to-cvss-9-2-update-to-ffmpeg-9-1-now"
    title: "FFmpeg Twelve Vulnerabilities up to CVSS 9.2: Update to FFmpeg 9.1 Now"
    publisher: "Rescana"
  - url: "https://garrettstimpson.ca/posts/2026/11/24/ffmpeg-deband-cve-2026-135736-zmq/"
    title: "FFmpeg CVE-2026-135736: Deband Heap Corruption and ZMQ"
    publisher: "Garrett Stimpson"
  - url: "https://ffmpeg.org/download.html"
    title: "Download FFmpeg"
    publisher: "FFmpeg"
---

FFmpeg, the video and audio toolkit that sits inside countless players, editors, transcoders and appliances, has a dozen memory flaws to patch. The vulnerability database published all twelve records on 24 November, and the fix is the 9.1 release that came out four days earlier. Anyone running an older copy should move to 9.1 and restart the services that use it.

![A diagram showing FFmpeg before 9.1 with twelve memory flaws, and an arrow to FFmpeg 9.1 with a shield](main.png "FFmpeg before 9.1 carries twelve memory flaws; 9.1 closes them.")

## What happened

The NVD published the twelve records on 24 November 2026, and VulnCheck, the authority that assigned the IDs, scored them. All twelve are memory-corruption flaws in FFmpeg before 9.1: heap and stack overflows, reads and writes past the end of a buffer, and a double free, spread across file readers, file writers and video filters.

Two of the twelve stand out. CVE-2026-135736, in the deband filter, and CVE-2026-135743, in the dynaudnorm filter, are both scored 9.2 on the CVSS 4.0 scale, and both carry a network attack vector. A third, CVE-2026-135742 in the zmq filter, scores 8.7, also over the network. The other nine score between 7.3 and 8.5 with local vectors: they are reached when FFmpeg opens a crafted media file, or, for one of them, when it talks to a hostile streaming server.

The deband flaw shows how a small change of state turns into heap corruption. The filter can be told, while it is running, to switch on an option called coupling. Coupling treats the colour planes of a frame together, using the full width and height of the brightness plane. That is safe only when every plane is full size. But a frame in the common 4:2:0 layout gives each colour plane half the width and half the height, and the filter had already settled on that layout before the command arrived. Switching coupling on afterwards makes it read and write past the smaller colour planes. The fix, which landed on 14 November, refuses that switch when the frame uses subsampled colour. FFmpeg 9.1, released 20 November, carries it.

The network angle matters because of how the command can arrive. FFmpeg has a filter that takes commands over a ZeroMQ socket, and by default that socket listens on every network interface, on port 5555, with no password or check of its own. That path only exists where a setup both builds FFmpeg with ZeroMQ support and puts the filter in its processing chain, but where it does, a runtime command can come in from the network rather than from a file. A separate record covers that open-by-default socket itself, and updating to 9.1 does not change it, so the socket still needs to be tied down after the update.

The project's own download page lists 9.1, nicknamed Gauss, as released on 20 November and the latest stable release. Its security page and the 9.1 release notes do not list these twelve IDs; the records come from the numbering authority and the NVD. The NVD had not published scores of its own when the records were checked, so the scores in this post are VulnCheck's.

No exploitation has been reported, and none of the twelve appears in CISA's catalogue of flaws used in attacks.

| Flaw | Where | CVSS 4.0 |
| --- | --- | --- |
| CVE-2026-135706 | ModPlug demuxer | 7.3 |
| CVE-2026-135709 | Ogg writer | 7.3 |
| CVE-2026-135722 | WAV muxer | 8.5 |
| CVE-2026-135723 | IMF parser | 7.3 |
| CVE-2026-135725 | RTMP writer | 8.5 |
| CVE-2026-135734 | Deflicker filter | 8.5 |
| CVE-2026-135736 | Deband filter | 9.2 |
| CVE-2026-135737 | Tmidequalizer filter | 8.5 |
| CVE-2026-135738 | Signalstats filter | 8.5 |
| CVE-2026-135740 | Readeia608 filter | 8.5 |
| CVE-2026-135742 | ZMQ filter | 8.7 |
| CVE-2026-135743 | Dynaudnorm filter | 9.2 |

```chart
type: bar
title: "Network flaws by CVSS 4.0 score"
unit: "score"
source: "https://www.rescana.com/post/ffmpeg-twelve-vulnerabilities-up-to-cvss-9-2-update-to-ffmpeg-9-1-now"
labels: ["135736", "135742", "135743"]
series:
  - name: "CVSS 4.0 score"
    values: [9.2, 8.7, 9.2]
```

## What this means for you

Most readers never run FFmpeg by hand, yet it is often there anyway: inside video editors, media servers, conferencing tools, set-top boxes and the containers that transcode video behind a streaming service. A crafted video or audio file fed to an affected copy can crash the process, and the records for the two 9.2 flaws list possible code execution as the impact, though no working exploit has been shown in public. The three network flaws matter most for machines that transcode around the clock or take filter commands from outside.

None of this means a video on your phone is already dangerous. The flaws need a vulnerable build doing the processing, or a filter command reaching it. But the fix exists and the records are public, so updating is the sensible move rather than testing the odds.

## What to do

1. Check the version you have. Run this in a terminal:

```
ffmpeg -version
```

Anything before 9.1 is affected. Check `ffprobe` too, and the library packages on the same machine.

2. Update to FFmpeg 9.1 from [the FFmpeg download page](https://ffmpeg.org/download.html), or take a distribution or vendor build that carries the same fixes. Then restart every service that loads the library, because a running process keeps the old code in memory until it restarts.

3. Hunt for bundled copies. Look in container images, media servers, appliances and transcoding pipelines, and ask vendors which FFmpeg version they ship. Treat any product that bundles its own copy as in scope until the vendor confirms 9.1 or a backport.

4. If you use the zmq or azmq filters, bind their command sockets to a private interface only and keep them off untrusted networks. Do that even after updating to 9.1, since the update leaves the default socket as it is.

5. Until you can update, do not feed untrusted media to an affected build, including automated ingest and transcode pipelines.
