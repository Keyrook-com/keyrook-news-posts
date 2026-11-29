---
title: "College Board confirms breach — passwords reset, financial-aid form offline days before deadlines"
summary: "College Board confirmed on 27 November that attackers used AI tools to exploit a signup-page flaw, viewed names and emails, and reset passwords — and its CSS Profile form is offline days before 1 December deadlines."
date: 2026-11-29T00:05:00Z
section: breach-watch
tags: [breach, college-board, sat, financial-aid]
layout: standard
accent: red
kicker: "Data breach"
points:
  - "Attackers used AI tools to find a flaw in the professional-account signup page, then reached the systems that create new College Board accounts and take CSS Profile financial-aid applications."
  - "They viewed names and email addresses for a subset of users and reset some passwords — College Board has not said how many accounts are affected."
  - "New account registration and the CSS Profile are temporarily offline; existing accounts still work with reduced functionality."
  - "A separate breach at a vendor that stores submitted financial-aid data is under investigation; what was taken there is not yet known."
affects:
  - name: "College Board"
image:
  file: "college-board-timeline.png"
  alt: "Timeline of the College Board breach: password changes on 26 November, confirmation on 27 November, services offline now, financial-aid deadlines on 1 December"
  caption: "Timeline of the breach, based on College Board's security update"
sources:
  - url: https://newsroom.collegeboard.org/securityupdate
    title: "Security Incident Updates"
    publisher: "College Board"
  - url: https://www.bleepingcomputer.com/news/security/college-board-confirms-data-breach-after-unauthorized-password-changes/
    title: "College Board confirms data breach after unauthorized password changes"
    publisher: "BleepingComputer"
  - url: https://www.reuters.com/world/us/cyberattack-sat-administrator-college-board-exposed-user-data-organization-says-2026-11-28/
    title: "Cyberattack on SAT administrator College Board exposed user data, organization says"
    publisher: "Reuters"
---

The College Board, the nonprofit behind the SAT and Advanced Placement exams, confirmed on Friday evening that attackers broke into the systems students use to create accounts and submit financial-aid applications. The timing could hardly be worse: with financial-aid deadlines as early as 1 December, the CSS Profile form those applications run through is offline, and no new accounts can be created at all.

```timeline
title: "How the breach unfolded"
items:
  - date: "26 Nov 2026"
    title: "Thanksgiving password changes"
    body: "Students report emails saying their College Board passwords were changed from a device in North Bergen, New Jersey. Some can no longer log in at all."
  - date: "27 Nov 2026"
    title: "College Board confirms the breach"
    body: "A security update says attackers used AI tools to reach the account-creation and CSS Profile systems, viewed names and emails for a subset of users, and triggered password resets."
  - date: "28 Nov 2026"
    title: "The signup flaw, named"
    body: "College Board tells BleepingComputer the attackers used AI-powered tools to find a vulnerability in the signup page for professional accounts. A separate breach at a vendor holding submitted financial-aid data is under investigation."
  - date: "1 Dec 2026"
    title: "Deadlines arrive"
    body: "Some colleges' financial-aid deadlines fall as early as 1 December. College Board says it is working on solutions and extensions."
  - date: "5 Dec 2026"
    title: "SAT test day"
    body: "The next SAT sitting. College Board will reset passwords for affected students and for the proctors administering the exam."
```

## What the attackers reached

The flaw was in the signup page for professional accounts. College Board told BleepingComputer that the attackers used AI-powered tools to discover the vulnerability there, then exploited it to reach the systems that create new accounts and accept CSS Profile applications. Once inside, they could view basic account information submitted during registration — names and email addresses — and initiate password resets for some users.

College Board says the breach affects only a small portion of its user base, and it has not disclosed a count. The investigation is still in its early stages, and the organisation is working with outside cybersecurity experts to establish the full scope. No threat actor has contacted College Board, and no group has claimed responsibility.

The first reports landed on Thanksgiving Day, when the organisation's customer support was closed — which left students and families with little way to regain access to locked accounts. Some students reported on Reddit that they could no longer log in with their original passwords or complete a manual password reset.

```compare
wide: true
columns:
  - title: "Reached"
    tone: red
    icon: warning
    items:
      - "Names and email addresses for a subset of users"
      - "Password resets triggered on some accounts"
      - "A vendor that stores submitted financial-aid data, breached at the same time — what was taken there is still unknown"
  - title: "Not reached"
    tone: green
    icon: shield-check
    items:
      - "The repository of test scores and exam questions — College Board says it was not accessed"
      - "Existing accounts, which still work with reduced functionality"
```

## The AI angle

College Board's preliminary assessment is that the activity involved sophisticated AI tools that have recently been used to gain access to the systems of other major institutions worldwide. Reuters reported that the attackers used ARTEX, an open-source AI tool that the FBI warned last week had been deployed since August in attacks on companies and government agencies.

That detail matters beyond this one incident: the same tooling has now been linked to a run of attacks on large organisations, and the College Board breach shows what it can open — not a database of secrets, but the front door of a service millions of families rely on at the busiest moment of the application season.

```callout
tone: red
title: "The open risk sits with a vendor"
icon: warning
body: |
  A third-party vendor that stores financial-aid information submitted through CSS Profile and IDOC suffered a separate breach at the same time, believed to be linked to the attack on College Board. What was accessed there is still under investigation — and that is the part to watch, because the data the vendor holds can include Social Security numbers, household income, assets and tax documents. None of that has been confirmed as exposed.
```

## What to do now

```steps
title: "What to do now"
items:
  - title: "Expect a password reset — and check where it comes from"
    body: "College Board will soon issue password resets for affected students, proctors and other professionals. When the email arrives, do not click its links. Go to collegeboard.org directly and change the password from inside the account."
  - title: "Change the password now if the account still opens"
    body: "If the account still opens, change the password from inside the account and check that the email address on file has not been changed."
  - title: "If financial aid is due, write to the college now"
    body: "CSS Profile is offline and deadlines fall as early as 1 December. Contact each college's financial-aid office in writing now and ask about an extension, and keep a copy of the message."
  - title: "Watch for phishing built on the breach"
    body: "The attackers hold real names and email addresses and know the timing. Treat any message about College Board, SAT scores or financial aid with suspicion, and type web addresses by hand."
  - title: "If a tax return went through IDOC, stay alert"
    body: "Families who submitted tax returns through IDOC should watch for the outcome of the vendor investigation. Whether that data was accessed is still unconfirmed."
```

College Board says it will keep updating its security notice as the investigation progresses, and it has not said when account registration and CSS Profile will be fully restored.
