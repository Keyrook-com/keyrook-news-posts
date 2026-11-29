---
title: "Lolipop hosting breach leaks 516,564 customer records — and the passwords were stored in plain text"
summary: "GMO Pepabo said on 27 November that a breach at its Lolipop hosting service exposed 516,564 customer records, including 118,100 passwords stored in plain text. Change any reused password now."
date: "2026-11-28T00:00:00Z"
section: "breach-watch"
tags: ["breach", "hosting", "japan", "passwords"]
points:
  - "An intruder copied 516,564 customer records from GMO Pepabo's Lolipop hosting service."
  - "118,100 leaked passwords had been stored in plain text, the company admitted."
  - "The passwords were force-reset on 25 November, but change the same password anywhere else you used it."
  - "No card or bank details were in the leak, and no misuse had been confirmed by 27 November."
affects:
  - name: "Lolipop Rental Server"
sources:
  - url: "https://lolipop.jp/info/news/8279/"
    title: "Notice about a leak of customer information from unauthorised access to Lolipop Rental Server and related services"
    publisher: "GMO Pepabo / Lolipop"
  - url: "https://asiadaily.org/news/20919/"
    title: "Lolipop Breach Exposes 516,564 Customer Records and Plain-Text Passwords"
    publisher: "Asia Daily"
image:
  file: "lolipop.png"
  alt: "The Lolipop logo, red on white"
  caption: "Image: Lolipop"
---

GMO Pepabo, the Japanese company behind the Lolipop hosting service, said on 27 November that an intruder copied customer records from its internal systems. The count stands at 516,564 records — and the detail that matters most is not the count. Of the records taken, 118,100 were passwords, and the company's own questions-and-answers page admits they had been stored as plain text, readable by anyone who obtained them.

![The Lolipop logo, red on white](lolipop.png "Lolipop's logo. Image: Lolipop")

## What happened

The intrusion was spotted on 24 November, when an audit log in the company's data analytics platform showed an unusual download. The intruder had reached GMO Pepabo's internal systems and used that platform as the way out, carrying customer data with it. The company blocked the access route and disabled the credentials used for the intrusion the same day, then carried out maintenance on the affected functions.

On 25 November, GMO Pepabo finished a forced reset of the passwords that may have leaked, and reported the incident to Japan's Ministry of Internal Affairs and Communications. On 27 November it sent individual emails to affected customers and published its public notice.

Four services are in scope: Lolipop Rental Server, Lolipop Deploy Now, Lolipop AI Homepage and Lolipop AI Agent Cloud. The records taken hold names, postal codes, prefectures, email addresses, and dates of birth for customers who signed up before August 2014 or through the Muumuu Domain service. Full street addresses were not included — nothing below prefecture level — and neither were card or bank details. Card payments go through an outside payment processor, and card data is not kept in GMO Pepabo's systems.

The passwords are the sharp end of this breach. Three groups of credentials were stored in plain text rather than scrambled into a form that cannot be read back:

```chart
type: bar
title: Leaked credential records, by group
unit: records
source: https://lolipop.jp/info/news/8279/
labels: ["Basic auth", "FTP/WebDAV temp", "User page login"]
series:
  - name: "Credential records"
    values: [105608, 8322, 4170]
```

The largest group, 105,608 records, is Basic authentication ID and password pairs that customers set themselves to put a login gate in front of a web page — the kind of gate used for staff pages, draft pages or a protective layer in front of site tools. The other two groups are passwords the company set when customers signed up: 8,322 temporary passwords for FTP and WebDAV file access, and 4,170 initial passwords for the user page, given to customers who signed up through Muumuu Domain. Passwords that customers changed themselves after signing up are not part of the leak. Asked in its own questions-and-answers page why the passwords were kept in plain text, the company admitted the storage method and said it would review password storage across its other services too.

Some people who had already cancelled their accounts received notices as well. The company said a system mismatch had left some data that should have been deleted after cancellation still sitting in its systems.

Two questions are still open. GMO Pepabo is still examining whether customer website files or mail data were copied or changed, and whether Muumuu Domain and the heteml hosting service are affected. It said it had put backup protection measures in place and would tell customers if an impact is confirmed. As of 27 November, it had not confirmed any misuse of the personal data, any secondary harm, or any public posting of the taken data.

## What this means for you

If you host a website with Lolipop, watch for the company's email — and if you changed your registered address and never got one, the public notice stands in for it. The leaked passwords themselves are now dead: GMO Pepabo reset them on 25 November, so the old ones no longer open anything at Lolipop. The risk that survives is reuse. If the same password also guards your email, a content system, a cloud console or a bank account, that door is still open, and the intruder holds the key.

Names, email addresses and rough locations are also enough to make fake messages convincing. Expect messages that name you, mention Lolipop, and ask you to confirm a password or pay an unpaid bill. GMO Pepabo said it never asks for passwords or card details by email or phone.

Site owners face a second, open question. A homepage that still loads does not prove the files behind it are untouched, because the company has not finished checking website files and mail data. And if a protected page on your site was guarded by one of the leaked Basic authentication pairs, that gate now needs a fresh password and a check on who can open it.

## What to do

1. If you got a password reset notice from Lolipop, set a new password through the user page. Open the user page from a bookmark or by typing the address yourself, not from a link in a message: [the Lolipop user page](https://user.lolipop.jp/).
2. Change the old password everywhere else you used it — email first, then content systems, cloud consoles, domain accounts and banks. Give each service a password used nowhere else, and turn on two-factor authentication or passkeys where offered.
3. If your site used Basic authentication through Lolipop, set a fresh password on each protected page, confirm only approved people can open it, and check that a visitor without credentials cannot see it. Share the new password through a safe channel, not by email to a shared inbox.
4. If you run a site on Lolipop, check your WordPress administrator accounts, look for unfamiliar files, plugins or redirects, review mail forwarding rules and sent messages, and check domain and DNS settings for records you did not add. Keep a copy of your backups somewhere separate from the hosting account.
5. Treat any message claiming to be from Lolipop that asks for a password or card details as fake. Do not click its links or open its attachments. Check the company's official notice list or contact its support desk instead.
6. If you spot a login or a change you do not recognise, tell Lolipop's support desk straight away, and keep any access or file transfer logs your plan allows you to export.
