---
title: "Blackboard LMS is back for most schools after an SSO intrusion"
summary: "Blackboard said on 28 December 2026 that most LMS instances were restored after an SSO intrusion reached a limited number of customer environments."
date: 2026-12-29T00:56:00Z
section: breach-watch
tags: [data-breach, privacy, mfa, passwords]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Blackboard took its LMS offline worldwide on 26 December 2026 after finding unauthorised access through a single sign-on configuration issue."
  - "The access reached a limited number of customer environments, whose institutions Blackboard says it has contacted directly."
  - "By 28 December, all instances were restored except those of the small number of impacted and notified customers."
  - "Some institutions must fix SAML signing, with both the response and the assertion signed, before access returns."
  - "Blackboard has not said what data, if any, was accessed inside the affected environments."
affects:
  - name: "Blackboard LMS"
image:
  file: "blackboard-logo.webp"
  alt: "The white Blackboard Bb logo and wordmark on a dark green background"
  caption: "Image: Blackboard"
sources:
  - url: https://www.blackboard.com/outage-updates
    title: "Blackboard LMS Outage Updates"
    publisher: "Blackboard"
  - url: https://status.blackboard.com/incidents/c35ypdd8l8zq
    title: "Blackboard LMS Service Interruption - Global"
    publisher: "Blackboard Status"
related: [security]
---

Blackboard said on 28 December 2026 that every Blackboard LMS instance had been restored across all environments, with one exception: the small number of customers impacted by the security incident that forced the learning platform offline worldwide two days earlier. Those institutions have been notified, Blackboard says, and remain the unfinished part of the story.

The shutdown began on 26 December. Chief executive Matthew Pittinsky wrote on 27 December that the company took the LMS down after discovering unauthorised access to a limited number of customer environments through a configuration issue in single sign-on, the mechanism that lets a school's own identity system vouch for its students and staff. Outside the directly affected institutions, Blackboard says, no unauthorised access to data occurred, although every customer lost the service while it was down.

```timeline
title: "How the Blackboard outage unfolded"
items:
  - date: "26 Dec 2026"
    title: "LMS taken offline worldwide"
    body: "Blackboard begins the shutdown at 2:30 a.m. EST and posts a security incident notice; regional SaaS services in every region are affected."
  - date: "27 Dec 2026"
    title: "SSO named as the way in"
    body: "Pittinsky confirms access to a limited number of customer environments through an SSO configuration issue. Restoration begins that evening, stage and test first."
  - date: "28 Dec 2026"
    title: "Most instances restored"
    body: "At 8:35 a.m. EST Blackboard says all instances are back except those of the impacted, notified customers, and moves the incident to monitoring."
```

## What is known, and what is still missing

Blackboard says it has identified the limited set of institutions whose data may have been impacted and is working with them directly. It has rotated credentials it judged potentially exposed, isolated affected systems, brought in an outside forensics firm, and shipped security updates that it says address the vulnerabilities involved. What it has not published is the number of institutions affected, their names, or what data inside their environments was accessed or taken. Course content, grades, messages and student records all live in an LMS, so the answer matters well beyond the outage itself.

The concrete change for everyone else is in SAML, the protocol behind much campus single sign-on. A signed assertion requirement that Blackboard had planned for 31 December shipped early, inside the restoration release. Institutions whose identity provider signs only the outer SAML response, and not the assertion inside it that states who the user is, may find logins failing until the configuration is fixed. Blackboard warns against loosening signing settings to get users back in faster, which would reopen exactly the kind of trust gap an SSO intrusion exploits.

## What schools, staff and students should do

```steps
title: "Before the next term starts"
items:
  - title: "Administrators: sign both parts"
    body: "Make sure the campus identity provider signs both the SAML response and the SAML assertion, keep the provider and any SSO plugins updated, and contact Blackboard Support if logins fail."
  - title: "Require MFA through the identity system"
    body: "Connect Blackboard to the institution identity provider and require multi-factor authentication there, rather than relying on the LMS password alone."
  - title: "Cover local accounts too"
    body: "Where username and password accounts still exist outside SSO, turn on MFA wherever it is available, starting with administrator accounts."
  - title: "Expect incident-themed phishing"
    body: "Be wary of unexpected emails, calls or messages about the outage that ask for passwords, codes or payment. Use the official status page instead of links in messages."
  - title: "Ask whether your institution was notified"
    body: "Students and staff at affected institutions should hear from their school what data may have been involved. No notice so far means the school was likely outside the directly affected set."
```

Taking a global teaching platform offline for roughly two days over Christmas was a costly call, and Blackboard's own letter concedes the disruption. The trade it bought was containment: further access cut off, credentials rotated, and a stricter signing rule forced into production ahead of schedule. The remaining obligation is disclosure to the people inside the affected environments. Until Blackboard or those institutions say what was reached, the restoration headline should not be mistaken for the end of the incident.
