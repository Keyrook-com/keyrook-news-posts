---
title: "Turnitin breach update: names and emails may have been exposed in a seven-week intrusion"
summary: "Turnitin says intruders had access to its Similarity, SimCheck, iThenticate and Feedback Studio systems from 1 October to 23 November, and names and email addresses for some users may have been exposed."
date: "2026-12-01T00:05:00Z"
section: "breach-watch"
tags: ["turnitin", "breach-watch", "students", "education", "data-breach"]
layout: "standard"
accent: "yellow"
kicker: "Update"
points:
  - "Turnitin now says intruders were inside four of its integrity products from 1 October to 23 November 2026."
  - "Names and email addresses for a subset of users may have been accessed."
  - "There is still no sign that student papers were touched, and four other Turnitin products were not affected."
  - "Impacted schools get a formal notice from Kroll by 14 December, and have until 8 January to ask Turnitin to tell affected people."
affects:
  - name: "Turnitin"
image:
  file: "turnitin-similarity-result.png"
  alt: "A Turnitin Originality Report showing a similarity index and its primary sources"
  caption: "Image: Wikimedia Commons"
sources:
  - url: "https://helpcenter.turnitin.com/hc/en-us/articles/50603173309197-Letter-from-Turnitin-CEO-Chris-Caren-to-customers-on-30-November-2026"
    title: "Letter from Turnitin CEO Chris Caren to customers on 30 November 2026"
    publisher: "Turnitin Help Center"
  - url: "https://windowsforum.com/news/turnitin-breach-names-and-emails-may-be-exposed-campus-it-awaits-december-14-findings.454690/"
    title: "Turnitin Breach: Names and Emails May Be Exposed; Campus IT Awaits December 14 Findings"
    publisher: "Windows Forum"
---

A week after Turnitin first told customers it had found unauthorised activity in its systems, the company has filled in the outline it left blank. In a letter dated 30 November, chief executive Chris Caren says intruders had access to the systems behind four of its academic integrity products for almost seven weeks, and that names and email addresses belonging to some users may have been caught up in it. This is an update to our 25 November report on the first disclosure, which named no products, no dates, and no data.

## What the update adds

The letter pins the intrusion to 1 October through 23 November 2026 and names the products whose supporting systems were reached: Turnitin Similarity, SimCheck, iThenticate and Turnitin Feedback Studio. Turnitin says the intruders got in by exploiting flaws in certain application features, that it has worked out which attack routes were used, and that the fixes closing them have been checked.

What may have been taken is narrower than the worst case, but still real. Across the institutions affected, the exposed material may include account details for those integrity products, including names and email addresses for a subset of users. Turnitin has not said how many people that subset covers, and its wording — "may include", "a subset" — describes a risk rather than a confirmed count of records taken.

There is also good news in the letter, with a caveat. Turnitin says it currently has no indication that student submissions, including papers, were accessed. That is not yet a final clearance: the forensic review with cybersecurity firm Kroll is still running, and the company says it will have nothing more to share until 14 December. Four other products in the Turnitin stable — ExamSoft, Gradescope, LiftUpp and ProctorExam — were not impacted. The company repeats that the affected systems do not collect government identity documents or institutional financial details, and that its systems are fully operational and safe to use.

```timeline
title: "How the Turnitin incident has unfolded"
items:
  - date: "1 Oct 2026"
    title: "Intrusion window opens"
    body: "Unauthorised access begins to systems supporting Similarity, SimCheck, iThenticate and Feedback Studio."
  - date: "23 Nov 2026"
    title: "First disclosure"
    body: "Turnitin tells customers it found unauthorised activity, brings in outside specialists, and notifies law enforcement and regulators."
  - date: "26 Nov 2026"
    title: "Key rotation guidance updated"
    body: "Turnitin refreshes its guide on rotating integration keys, warning admins not to rotate blindly without checking which integration they use."
  - date: "30 Nov 2026"
    title: "CEO update letter"
    body: "Chris Caren confirms the 1 October to 23 November window, the four affected products, and the possible exposure of names and emails."
  - date: "14 Dec 2026"
    title: "Kroll notices due"
    body: "Each impacted institution is to receive a formal notice from Kroll with institution-specific findings."
  - date: "8 Jan 2027"
    title: "Opt-in deadline"
    body: "Last day for institutions to ask Turnitin to notify affected individuals on their behalf."
```

## What is still missing

For all the extra detail, the letter leaves the technical picture blank. Turnitin has not published any CVE numbers, named the application features that were exploited, said how the intruders first got in, or given the date its own team spotted them. Without that, schools cannot yet judge whether their own integrations were the route in, or whether the same flaw exists anywhere else they use.

Scale is another open question. Turnitin's software serves roughly 16,000 institutions in 185 countries and about 71 million students, according to figures reported by BleepingComputer from the company's own footprint. Those numbers describe the size of the company, not the size of the breach: the 30 November letter was sent to institutions Turnitin considers impacted, so the affected group is a slice of the customer base, not all of it.

## What schools and students should do now

```callout
tone: "yellow"
title: "Do not wait for 14 December to harden the obvious targets"
body: "Exposed names and institutional email addresses are tailor-made for phishing. Any message offering a Turnitin data check or an urgent integrity alert should be treated as suspicious until the school itself issues guidance."
```

For campus IT teams, the practical work before 14 December is mostly verification. Check whether the institution received the 30 November letter, and put owners in place across IT security, learning management, legal and communications. If the school connects Turnitin through Canvas, Instructure has said its own investigation found no evidence that Canvas or Instructure systems were reached — the two platforms are separate, linked only by customer-configured integrations. Review sign-in logs for the 1 October to 23 November window, and confirm multi-factor authentication is in place on Turnitin administrator accounts.

One job needs care rather than speed: rotating integration keys. Turnitin updated its key rotation guide on 26 November, and it warns against rotating blindly. Replacing a shared key for an LTI 1.1 integration breaks the learning management link until the matching key is updated on the other side, while LTI 1.3 needs no manual rotation at all because it uses Turnitin-managed keyset addresses. Check which integration the school runs first, then rotate within the same scope and test before removing the old configuration.

Students and teaching staff, meanwhile, can keep using the service — Turnitin says grading and submissions are unaffected — but should not assume their own accounts or papers were compromised from headlines alone. The concrete facts arrive with Kroll's institution-specific notices by 14 December, and schools then have until 8 January to decide whether Turnitin notifies affected people directly or they handle it themselves. Until then, the safest assumption is that any unsolicited email trading on this breach is a trap.
