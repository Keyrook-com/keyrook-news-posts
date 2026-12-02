---
title: "INFONET confirms infoCMS breach exposed 96,663 records across 11 customers"
summary: "INFONET said on 1 December that attackers exploited a web flaw in its infoCMS service, with data leaving the environments of 11 customer organisations and 96,663 records possibly affected."
date: 2026-12-02T00:30:00Z
section: breach-watch
tags: [breach, japan, cms, data-breach, infonet, privacy]
layout: standard
accent: red
kicker: "Breach confirmed"
cover: true
pointsTitle: "In short"
points:
  - "Attackers exploited a flaw in a web application to break into INFONET's infoCMS service."
  - "Data left the environments of 11 customer organisations; 96,663 records may be affected."
  - "That figure counts records per organisation, not unique people."
  - "Affected sites are returning as static read-only pages, with forms and logins switched off."
affects:
  - name: "infoCMS"
image:
  file: "infonet-website.jpg"
  alt: "INFONET staff in a meeting, from the company's homepage banner reading 'Think Users'"
  caption: "Image: INFONET"
sources:
  - url: "https://www.e-infonet.jp/news/detail.html?itemid=1071&dispmid=594"
    title: "【第4報】当社運用サーバーへの不正アクセスに関する調査結果および対応状況（個人データへの影響について）"
    publisher: "INFONET"
  - url: "https://www.release.tdnet.info/inbs/140120261130588907.pdf"
    title: "当社子会社が運用するinfoCMSへの不正アクセスに関するお知らせ（第3報）"
    publisher: "INFONET Group"
  - url: "https://undercodenews.com/infonet-confirms-cyberattack-on-japans-infocms-platform-exposing-nearly-97000-potentially-affected-records-across-11-customer-organizations-video/"
    title: "INFONET Confirms Cyberattack on Japan's infoCMS Platform, Exposing Nearly 97,000 Potentially Affected Records Across 11 Customer Organizations"
    publisher: "Undercode News"
---

Japanese web services company INFONET has confirmed that attackers broke into its infoCMS content management service through a flaw in a web application, and that data left the environments of 11 customer organisations. The company published its [fourth update](https://www.e-infonet.jp/news/detail.html?itemid=1071&dispmid=594) on the incident on 1 December, closing an investigation that began after a customer asked it to look into a suspected flaw on 19 November.

```stats
caption: "Figures from INFONET's 1 December update and its parent company's 30 November filing"
items:
  - value: "96,663"
    label: "Records possibly affected"
    note: "Counted per organisation, not per person"
    tone: red
  - value: "11"
    label: "Customer organisations"
    note: "Companies and other groups"
    tone: neutral
  - value: "21 Nov"
    label: "Sites taken offline"
    note: "Shared servers stopped around 20:00"
    tone: neutral
  - value: "1 Dec"
    label: "Cause confirmed"
    note: "A web application flaw, exploited from outside"
    tone: blue
```

## What happened

INFONET runs infoCMS, a content management system that hosts websites for customer organisations on shared servers. The trouble surfaced on 19 November, when a customer asked the company to investigate a suspected weakness. INFONET confirmed unauthorised access, and on 21 November it stopped the shared servers and took the customer sites on them offline.

Early reports left open whether any data had left the systems. That changed on 26 November, when the company said records pointed to data leaving some environments. By 30 November, when its parent company filed the [third notice](https://www.release.tdnet.info/inbs/140120261130588907.pdf), it had finished examining the logs, files and database records it could recover, and put numbers on the damage. The 1 December update then named the cause: the attack came through a flaw in a web application, exploited from outside. INFONET has not said which flaw, which part of the system it sat in, or who the attackers were.

## What data was involved

The records that may have left the systems differ from site to site, because each customer stored different information in the service. Across the affected environments, the categories include names and contact details, member registration information, entries submitted through contact forms, and account and login details.

One detail deserves attention. In some environments, records indicated that CMS administrator account details, including password fields, had been reached from outside. That does not prove every password was taken or used, but anyone who used the same password on an infoCMS admin account and anywhere else should treat the reused copy as compromised.

The 96,663 figure also needs care. INFONET removed duplicates inside each organisation's count, then added the 11 totals together. A person registered on more than one affected site can therefore appear in the total more than once, so the number is not a count of 96,663 different people.

```timeline
title: "How the incident unfolded"
items:
  - date: "19 Nov 2026"
    title: "Investigation begins"
    body: "A customer asks INFONET to look into a suspected flaw, and unauthorised access is confirmed."
  - date: "21 Nov 2026"
    title: "Sites taken offline"
    body: "Shared servers are stopped around 20:00, and the customer websites on them go dark."
  - date: "24 Nov 2026"
    title: "Police report filed"
    body: "INFONET reports the incident to the Tokyo Metropolitan Police."
  - date: "25 Nov 2026"
    title: "Regulator notified"
    body: "A preliminary report goes to Japan's Personal Information Protection Commission."
  - date: "26 Nov 2026"
    title: "Data leaving confirmed"
    body: "Records show data leaving some environments, turning a suspected intrusion into a confirmed exposure."
  - date: "30 Nov 2026"
    title: "Scale published"
    body: "The parent company reports 11 affected organisations and 96,663 possibly affected records."
  - date: "1 Dec 2026"
    title: "Cause named"
    body: "INFONET says the attack exploited a web application flaw, and starts restoring sites as static pages."
```

## What INFONET has done

The company isolated the servers where unauthorised access was found, cut their network connections, and stopped the rogue files and programs running on them. It says it has blocked further entry by attackers and changed the login credentials that may have leaked. The affected servers are being kept as they are while evidence is preserved, and will be deleted once that work finishes.

For the websites themselves, INFONET is rebuilding each one as a static HTML page, with the content management functions stripped out. The aim is to have the affected sites back in that read-only form in early December. Contact forms and member logins will not work on those interim pages, and INFONET says it will arrange alternatives with each customer where needed.

The company reported the incident to the Tokyo Metropolitan Police on 24 November and sent a preliminary report to Japan's Personal Information Protection Commission on 25 November. It says no secondary harm, such as fraud using the exposed data, has been confirmed so far, and that it keeps watching for it.

## What to do if you use one of these sites

The 11 organisations have not been named in public, so most visitors will learn whether a site they use is affected from the organisation that runs it. INFONET says it is contacting each affected customer directly with the scope of what was found.

```callout
tone: yellow
title: "If you registered or contacted one of the affected sites"
icon: warning
body: |
  Treat any message claiming to come from the site or from INFONET with suspicion, and reach the organisation through a channel you already trust rather than through a link in the message. If you used the same password there as anywhere else, change it everywhere else too, starting with email and banking.
```

```steps
title: "Three checks for visitors and customers"
items:
  - title: "Change reused passwords"
    body: "If an account on an affected site shared a password with another service, change the password on that other service now, and turn on two-factor authentication where it is offered."
  - title: "Expect phishing attempts"
    body: "Names, contact details and past form entries give criminals the raw material for convincing targeted messages. Be wary of unexpected mail or texts that quote details only the site would know."
  - title: "Wait for the site's own notice"
    body: "Each affected organisation decides who to notify and how. Watch for its own announcement through its usual channels, rather than relying on social media posts about the incident."
```

A shared platform means a single flaw can put many organisations' visitors at risk at once. The static interim pages limit further damage, but they are a stopgap: the underlying flaw still needs a permanent fix before the full service returns.
