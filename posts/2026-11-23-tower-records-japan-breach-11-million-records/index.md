---
title: "Tower Records Japan breach exposed about 11 million customer records"
summary: "Tower Records Japan said on 21 November that unauthorised access to its online store exposed personal data of about 11 million members, including login details with password hash values. No card data was taken."
date: 2026-11-23T18:15:00Z
updated: 2026-11-23T23:35:00Z
section: breach-watch
tags: [data-breach, japan, passwords]
points:
  - "About 11 million members' records were exposed, including login details for 10,214,652 accounts."
  - "The leaked login details include email addresses, member IDs and password hash values, but not readable passwords."
  - "No credit card information was taken, and no misuse of the data had been confirmed as of 21 November."
affects:
  - { name: Tower Records Japan }
image:
  file: "main.png"
  alt: "Diagram of what leaked in the Tower Records Japan breach, by category"
  caption: "What leaked from Tower Records Online, and what was not taken."
sources:
  - url: https://www.japantimes.co.jp/business/2026/11/23/tower-records-data-breach/
    title: "Tower Records becomes latest Japan retailer hit by data breach"
    publisher: "The Japan Times"
  - url: https://theledger.asia/tower-records-japan-breach-exposes-10-2-million-login-records/
    title: "Tower Records Japan Breach Exposes 10.2 Million Login Records"
    publisher: "The Ledger"
---

Tower Records Japan, the music and entertainment retailer, has said that unauthorised access to its online store exposed personal data of about 11 million members. The company found the intrusion on 19 November, stopped the store, and disclosed the leak on 21 November. It is the latest in a run of large Japanese retail breaches: online fashion retailer Zozo said on 20 November that data of about 15.2 million customers had leaked.

## What happened

Tower Records found the unauthorised access to Tower Records Online at about 5:10 in the afternoon on 19 November, Japan time. It stopped the online store at once and began emergency maintenance. The investigation then found that members' personal data had leaked, and the company published the details on 21 November, updating its notice on 22 November.

The leaked data falls into three groups, and the same person can appear in more than one of them, so the groups cannot simply be added together. The company puts the overall scale at about 11 million records:

```chart
type: bar
title: Records leaked, by category
unit: records
source: https://theledger.asia/tower-records-japan-breach-exposes-10-2-million-login-records/
labels: ["Login info", "Membership", "Delivery"]
series:
  - name: Records leaked
    values: [10214652, 2784514, 776953]
```

Login details for 10,214,652 accounts include email addresses, member IDs and password hash values. Membership details for 2,784,514 people include names, names in Japanese script, nicknames, birth dates, gender and postcodes. Delivery details for 776,953 people include home addresses, the name on the parcel and phone numbers. People who cancelled their membership within the last three years are included.

A password hash is not the password itself, and Tower Records says the hash cannot be read back into the password. That does not make a weak password safe: a short or common password can be guessed by trying likely candidates against the hash. The company has not said which hashing method it used, or whether a salt was applied.

No credit card information was taken. As of 21 November, the company had found no evidence that the leaked data had been misused. It has not said how the attackers got in or who they were.

Orders already placed online are being shipped again from 23 November. The online store itself stays closed while safety checks continue, and there is no date for it to reopen. The marketplace section has no reopening date either. The company has set up separate inquiry forms for orders, events and personal data, and says a phone line will be added when it is ready.

## What this means for you

If you ever had a Tower Records Online account, your email address and member ID are likely in the leaked data, and your password hash is there too if you were one of the 10.2 million accounts. The risk is not that someone reads your password from the hash. It is that a weak password is guessed from it, and then tried on your email, your bank, your social media and every other service where you used the same one.

The leaked names, birth dates, addresses and phone numbers are also useful for scams. Expect emails that look like Tower Records, especially around the restart of shipping on 23 November: fake delivery notices, fake payment requests, fake compensation offers and fake password-reset pages. The company says it will contact affected customers by email, which makes it harder to tell a real message from a fake one. No card data was taken, so there is no reason to cancel a card because of this breach alone — but a fake site that tricks you into typing card details is a different matter.

## What to do

![Four steps for Tower Records customers](steps.png)

1. **Change the same password everywhere else first.** Start with your email account, then banks, payment services, social media and other shops. Use a different, long password for each service. Do not wait for the Tower Records site to reopen: the store is still closed, and you may not be able to change its password yet.
2. **Turn on extra protection where it is offered.** Add two-factor authentication, or a passkey, on your email and other important accounts.
3. **Do not click password-reset links in emails.** While the store is closed, ignore any message asking you to reset a Tower Records password or re-register a card. When the store reopens, go to the company's own site yourself and follow its new instructions.
4. **Check for fake shipping mail.** From 23 November, real shipping notices will arrive for orders already placed. Before you act on one, check the order on the company's own site or through its inquiry form, and never type personal or card details into a page reached from an email link.

![A spoken summary of what to do](summary.mp3)
