---
title: "Microsoft fixed three critical flaws — two scored 9.9, none was exploited"
summary: "Microsoft fixed three critical flaws — in Copilot, SharePoint and Azure Portal, two scoring 9.9 — before the records were published on 23 November. None was exploited, and cloud users need do nothing."
date: "2026-11-24T11:28:00Z"
section: "patch-notes"
tags: ["microsoft", "copilot", "sharepoint", "azure"]
points:
  - "Three critical flaws in Copilot, SharePoint and Azure Portal were fixed before publication."
  - "Two of the three score 9.9 out of 10; the third scores 9.6."
  - "None of the three was exploited or publicly known before the fix."
  - "Cloud users need do nothing; only on-prem SharePoint Server admins must patch."
cves:
  - id: "CVE-2026-50691"
    affects: "Microsoft 365 Copilot"
  - id: "CVE-2026-70193"
    affects: "Microsoft SharePoint"
  - id: "CVE-2026-70305"
    affects: "Azure Portal"
affects:
  - name: "Microsoft"
image:
  file: "main.png"
  alt: "Diagram of the three Microsoft flaws, their scores and what to do about each"
  caption: "Three critical flaws, already fixed."
sources:
  - title: "CVE-2026-50691 – Microsoft 365 Copilot Elevation of Privilege Vulnerability"
    publisher: "Microsoft"
    url: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-50691"
  - title: "CVE-2026-70193 – Microsoft Office SharePoint Remote Code Execution Vulnerability"
    publisher: "Microsoft"
    url: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-70193"
  - title: "CVE-2026-70305 – Azure Portal Spoofing Vulnerability"
    publisher: "Microsoft"
    url: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-70305"
  - title: "Microsoft 365 Copilot Vulnerability Allow Attacker to Elevate Privileges Over a Network"
    publisher: "Cyber Security News"
    url: "https://cybersecuritynews.com/microsoft-365-copilot-flaw/"
---

Microsoft fixed three critical flaws — two of them scoring 9.9 out of 10 — in its Copilot assistant, SharePoint and Azure Portal before the flaw records were published on 23 November. None of the three was exploited, none was publicly known before the fix, and users of the cloud services need do nothing. The only people with work to do are administrators running SharePoint Server themselves.

## What happened

Microsoft published records for three flaws on 19 November; the US National Vulnerability Database published them on 23 November, which is why they surfaced as news this week. All three carry Microsoft's own severity scores, which the database has not yet validated.

```chart
type: bar
title: Severity of the three flaws, CVSS score out of 10
unit: CVSS score
source: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-50691
labels: [Copilot, SharePoint, Azure Portal]
series:
  - name: CVSS score
    values: [9.9, 9.9, 9.6]
```

The most eye-catching is in Microsoft 365 Copilot, the company's flagship AI assistant: CVE-2026-50691, an authorisation flaw scored 9.9 out of 10. A low-privileged user who is already signed in could have used it to gain higher privileges across the service. Microsoft says it has already fixed it and there is nothing for users to do.

The second 9.9 is in SharePoint: CVE-2026-70193, a path traversal flaw that could let a signed-in, low-privileged user run code on the server. It affects SharePoint Online and SharePoint Server Subscription Edition. The cloud service is already fixed; server administrators should apply the November SharePoint Server update, KB5002945.

The third is in the Azure Portal: CVE-2026-70305, a cross-site scripting flaw scored 9.6. Unlike the other two, it needs no login at all — but it does need a victim to open a crafted link, which then lets the attacker impersonate a page. Microsoft has already fixed it, and portal users need do nothing.

Microsoft says none of the three was exploited, none was publicly disclosed before the fix, and there is no public exploit code. None of them is on CISA's list of exploited vulnerabilities.

## What this means for you

For almost everyone, nothing. If you use Copilot, SharePoint Online or the Azure Portal, Microsoft fixed all three on its side — there is no update to install and no setting to change. The scores sound alarming, and a 9.9 in Copilot, Microsoft's flagship AI assistant, is genuinely notable. But a high score on a flaw that was already fixed before anyone outside Microsoft knew about it is a very different thing from an emergency patch rush.

The one exception is SharePoint Server Subscription Edition, the version companies run on their own servers. If that is yours, the November update is the fix.

SharePoint flaws deserve attention even when they are fixed quietly: the ToolShell attacks showed what happens when a SharePoint flaw is exploited in the wild. These three were not.

## What to do

1. If you use Copilot, SharePoint Online or the Azure Portal, do nothing — Microsoft has already fixed all three on its side.
2. If you run SharePoint Server Subscription Edition on your own servers, apply the November security update, KB5002945.
3. Do not click links in unexpected messages claiming to be from Microsoft or Azure — the Azure Portal flaw needed a victim to open a crafted link, and that trick works even after the fix.
4. Treat any message offering a fix or a patch for these flaws with suspicion. Microsoft fixed them service-side; there is nothing to download for the cloud services.

![What to do about the Microsoft flaws](steps.png "What to do about the Microsoft flaws")

![A spoken summary of what to do](summary.mp3)
