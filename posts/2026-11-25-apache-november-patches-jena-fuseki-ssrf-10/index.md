---
title: "Apache patches 33 flaws, including a perfect-10.0 bug — but most readers can relax"
summary: "Apache's November roundup fixes 33 flaws across nine projects, led by a perfect-10.0 request-forgery bug in Jena Fuseki. Most are server software most readers never touch — but if you run these servers, patch now."
date: "2026-11-25T01:30:00Z"
updated: "2026-11-25T01:35:00Z"
section: "patch-notes"
tags: ["apache", "jena", "fuseki", "solr", "allura", "ssrf", "cve-2026-86155", "security-patch"]
points:
  - "33 flaws were fixed across nine Apache projects in November 2026, with two rated Critical."
  - "The worst is CVE-2026-86155 in Jena Fuseki, scored a perfect 10.0 out of 10."
  - "These are server tools, not consumer software — most readers are not directly affected."
cves:
  - { id: "CVE-2026-86155", affects: "Apache Jena Fuseki", cvss: 10.0 }
  - { id: "CVE-2026-86312", affects: "Apache Solr", cvss: 8.8 }
  - { id: "CVE-2026-124324", affects: "Apache Jena Fuseki" }
  - { id: "CVE-2026-135660", affects: "Apache Allura" }
affects:
  - { name: "Apache", logo: "apache" }
image:
  file: "main.png"
  alt: "Diagram of the Apache November patches and the headline Jena Fuseki flaw"
  caption: "Apache's November patches, led by a perfect-10.0 flaw in Jena Fuseki."
sources:
  - { title: "CVE-2026-86155: Apache Jena Fuseki: SHACL validation can cause SSRF in SHACL SPARQL targets", publisher: "oss-security", url: "https://www.openwall.com/lists/oss-security/2026/11/23/32" }
  - { title: "Apache Security Updates CVE-2026-86155", publisher: "SecurityOnline", url: "https://securityonline.info/apache-security-updates-cve-2026-86155/" }
  - { title: "CVE-2026-86312: Apache Solr: Ping health-check endpoint could trigger unintended functionality", publisher: "oss-security", url: "https://www.openwall.com/lists/oss-security/2026/11/23/9" }
---

Apache's November roundup is a big one: 33 flaws fixed across nine of its projects, including two rated Critical and a headline bug scored a perfect 10 out of 10. Before anyone panics, the honest note first: these are server and admin tools, not software most people run on their own computers. If you do run them, though, the patches are out now, and the worst flaw needs no login at all.

## What happened

The roundup counts 33 flaws in total — 2 Critical, 9 High, 5 Medium and 17 without a severity rating. No confirmed exploitation has been reported for any of them. There is no single Apache page listing all 33; the tally comes from the roundup of the month's advisories.

```chart
type: bar
title: Apache November flaws by severity
unit: flaws
source: https://securityonline.info/apache-security-updates-cve-2026-86155/
labels: ["Critical", "High", "Medium", "Unrated"]
series:
  - name: Flaws
    values: [2, 9, 5, 17]
```

The headline is CVE-2026-86155, in Apache Jena Fuseki, scored 10.0 out of 10. Fuseki is a server for SPARQL and RDF graph data. The flaw is a server-side request forgery in its SHACL validation: a crafted shapes graph carrying a SPARQL SERVICE target makes the server send requests to internal or other endpoints it should never reach. No login is needed. It was found by MopMonk-AI and Immanuel Tikhonov, and it affects Fuseki through 6.2.0. The fix is 6.3.0.

The same server has a second critical flaw, CVE-2026-124324. Here, the SERVICE feature bypasses the controls that are meant to keep admin functions reachable only from the local machine. Apache rates it critical, but its CVE record carries no numeric score. It also affects Fuseki through 6.2.0 and is fixed in 6.3.0.

Apache Allura, a platform for hosting software projects, has CVE-2026-135660: script tags in tickets were not stripped out, so a ticket could carry code that runs in another user's browser. Apache rates it critical, again with no numeric score. Allura before 1.23.0 is affected; 1.23.0 fixes it.

Apache Solr, the search server, has CVE-2026-86312, scored 8.8 and rated High. Its ping health-check endpoint could trigger actions that should need higher privileges. The "health" permission behind it is a low-level one, and in the sample security configuration shipped with Solr — and in the default setup — it can be used without logging in. It affects Solr-core 9.0.0 before 9.11.0 and 10.0.0 before 10.1.0; the fixes are 9.11.0 and 10.1.0. The Solr advisory itself was published on 22 November, just before the rest of the roundup, and is included here because it is part of the same November batch.

Other serious flaws in the roundup include a 9.1 bug in Arrow Rust's handling of parquet files, a 7.7 flaw in Jena's SPARQL handling, memory bugs in mod_perl rated 7.5, and a 6.5 Solr flaw where its Zookeeper setup could disclose the security configuration, including password hashes.

The full fix list: Jena and Fuseki 6.3.0, Allura 1.23.0, Solr 9.11.0 or 10.1.0, mod_perl 2.0.14, Texera 1.3.0-incubating, IoTDB 2.0.12, StormCrawler 4.0.0, Pinot 1.6.0, and Arrow Rust 57.3.3, 58.4.2, 59.3.3 or 60.2.0.

![The Apache feather logo](apache-security-updates.webp "Image: SecurityOnline")

## What this means for you

Let us be plain about who this touches. Jena Fuseki is a niche graph-data server, Allura is a forge platform for software projects, and Solr is a search server. These are tools run by developers, IT teams and hosting providers — not apps on a phone or a laptop. Most readers are not directly affected by any of this, and there is nothing for them to install.

For the people who do run these servers, the picture is different. The Fuseki flaw is the sharpest: a perfect score, no login needed, and a server that can be made to reach internal systems. The Solr flaw is also easy to reach, since the ping endpoint is a health check that operators often leave open. Neither has been seen exploited, but both are now public, and the fixes are available.

## What to do

1. **If you run Jena Fuseki, upgrade to 6.3.0.** That closes both the 10.0 request-forgery flaw and the admin-control bypass. Check that your Fuseki is not reachable from the internet unless it has to be.
2. **If you run Apache Solr, upgrade to 9.11.0 or 10.1.0.** If you cannot patch right away, require a trusted role for the /admin/ping endpoint and keep Solr off untrusted networks.
3. **If you run Allura, upgrade to 1.23.0.** That closes the ticket cross-site scripting flaw.
4. **If you run the other projects, take the listed fix.** That is mod_perl 2.0.14, Texera 1.3.0-incubating, IoTDB 2.0.12, StormCrawler 4.0.0, Pinot 1.6.0, or Arrow Rust 57.3.3, 58.4.2, 59.3.3 or 60.2.0.
5. **If you are not sure whether any of this applies to you, ask your IT team or hosting provider.** They can tell you whether these servers run in your setup and whether the patches are in.

![A spoken summary of what to do](summary.mp3)
