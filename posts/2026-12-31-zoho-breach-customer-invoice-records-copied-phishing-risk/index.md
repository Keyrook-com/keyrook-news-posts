---
title: "Zoho breach copied customer invoice records after two employees were tricked"
summary: "Zoho said on 30 December 2026 that attackers tricked two US employees, copied customer contact, invoice and contract records, and left app data untouched."
date: 2026-12-31T12:57:30Z
section: breach-watch
tags: [data-breach, phishing, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Zoho disclosed on 30 December 2026 that two US customer-facing employees were tricked into giving up work logins."
  - "That access was used to copy records Zoho keeps about customers, including contacts, invoices and contracts."
  - "Names, job titles, email addresses, phone numbers, company names and addresses may have been copied."
  - "Data stored inside Zoho apps, card and bank numbers, passwords, hashes and tokens were not exposed."
  - "Zoho has not published how many customers are affected or when the copying happened."
  - "ManageEngine and other Zoho Corp brands run on separate systems and are not affected, Zoho says."
affects:
  - name: "Zoho"
image:
  file: "zoho-customer-records-breach-invoice-phishing.png"
  alt: "The Zoho logo of four linked coloured squares above the company name"
  caption: "Image: Zoho"
sources:
  - url: https://www.zoho.com/blog/general/security-notice.html
    title: "Security incident involving some customers’ information: application data and logins unaffected"
    publisher: "Zoho"
  - url: https://www.manageengine.com/blog/general/manageengine-customers-are-not-affected-by-the-zoho-security-incident.html
    title: "ManageEngine customers are not affected by the Zoho security incident"
    publisher: "ManageEngine"
related: [security]
---

Zoho says attackers copied the records it keeps about some of its customers after tricking two employees in the United States into handing over their work login credentials. The company disclosed the incident in a security notice published on 30 December 2026 and updated on 31 December with the detail about the employees, both of whom worked in customer-facing roles.

The distinction Zoho draws is important. What was copied was Zoho's own customer file: contact details, what each customer bought, and the history of dealing with sales and support. What was not reached, the company says, is the business data customers store inside Zoho applications, along with customer passwords, password hashes, tokens, card numbers and bank account numbers. The two employees had no access to customer-owned data, and Zoho says it has secured both accounts, shut off the access, notified US law enforcement and begun telling affected customers directly.

```stats
wide: true
caption: "What the Zoho notice of 30 December 2026 confirms"
items:
  - value: "2"
    label: "Employee accounts compromised"
    note: "Both customer-facing roles in the United States"
    tone: red
  - value: "30 Dec 2026"
    label: "Notice published"
    note: "Updated with more detail on 31 December"
    tone: blue
  - value: "Not stated"
    label: "Customers affected"
    note: "No count, and no date for the copying"
    tone: yellow
```

## Exactly what may have been copied

The copied material falls into three groups. First, identity and contact detail: name, job title, email address, phone number, company name and company address. Second, the commercial record: subscription details, renewals, invoices, payments and contracts. Third, the relationship history: records of interactions with Zoho sales and support teams, which can include what was discussed, what was promised and who handled the account.

That combination is more dangerous than a bare email list. An attacker holding a real invoice number, a real renewal date and the name of the person who manages the account can write a payment request that passes the checks most finance teams actually perform. Zoho makes the same point in its notice, warning that a fake email or call may quote a genuine invoice or renewal date and then ask for payment, or may impersonate a supplier or colleague instead of Zoho itself.

```compare
wide: true
columns:
  - title: "May have been copied"
    tone: red
    icon: eye
    items:
      - "Name, job title, email address and phone number"
      - "Company name and company address"
      - "Subscription, renewal, invoice, payment and contract details"
      - "Sales and support interaction records"
  - title: "Not exposed, Zoho says"
    tone: green
    icon: lock
    items:
      - "Business data stored inside Zoho applications"
      - "Card numbers and bank account numbers"
      - "Customer passwords, password hashes and tokens"
      - "ManageEngine and other Zoho Corp brands, on separate systems"
```

## The gaps in the notice matter too

Two facts a customer would want are missing. Zoho has not said how many customers had records copied, and it has not said when the employee accounts were taken over, when the copying happened, or how long the access lasted. Without those dates, a business cannot tell whether a suspicious invoice message received last month was part of this incident or a coincidence.

The investigation is continuing, and Zoho says it is checking for other unusual activity and informing authorities where required. ManageEngine, another Zoho Corp brand, published its own statement confirming that its customers are not affected because its systems are separate, and that no action is needed from them. Until Zoho publishes a count and a timeline, the safe assumption for any Zoho customer is that contact and billing detail may be in hostile hands, while application data and logins remain as they were.

## What Zoho customers and finance teams should do now

No password reset follows from this notice, because customer credentials were not part of the copy. The exposure is aimed at the payment process, so the defence belongs there.

```steps
title: "Payment checks that defeat this kind of fraud"
items:
  - title: "Treat changed bank details as hostile until verified"
    body: "Ignore any message or call asking for payment to a different bank account or by an alternate method. Verify through a number or address already on file, never through contact details supplied in the message itself."
  - title: "Brief finance and account owners together"
    body: "Share the Zoho notice with the finance team and whoever manages the Zoho subscription. The person who recognises a real renewal date is often not the person who releases payment, and the fraud exploits that gap."
  - title: "Know what Zoho says it will never ask"
    body: "Zoho will not ask for a password, one-time code or backup code by call or email, will not ask anyone to approve a sign-in they did not start, and will not ask for payment into a personal account or by gift card or cryptocurrency."
  - title: "Use the inbound-only number correctly"
    body: "The US toll-free number in the Zoho notice, 1 833 388 2005, only receives calls. A call that appears to come from that number is not from Zoho, however convincing the caller sounds."
  - title: "Ask Zoho directly if no notice arrived"
    body: "Affected customers are being notified through other channels, and the notice lists a dedicated breach contact address on the Zoho site for questions. A business that hears nothing can still ask whether its records were in the copied set."
```

## Why employee logins keep defeating product security

Nothing in this incident suggests a flaw in Zoho software. The entry point was two people persuaded to surrender credentials, after which legitimate access did the rest. That pattern is now the standard route into customer record systems, because a customer-facing account is designed to see exactly the contact, contract and billing detail an invoice fraudster wants.

The controls that blunt it are unglamorous and specific: phishing-resistant sign-in for staff with access to customer records, narrow limits on bulk copying or exporting from customer systems, and alerts when an account reads far more records than its role requires. For customers, the equivalent control sits in accounts payable. A correct invoice number proves only that the sender has seen the invoice. It proves nothing about where the money should go.

```faq
items:
  - summary: "Was data inside Zoho CRM, Books or Mail exposed?"
    body: "Zoho says no. The copied material was its own record of customer interactions, held separately from customer-owned data stored in Zoho applications. Login credentials, including passwords and tokens, were also unaffected."
  - summary: "How many Zoho customers are affected?"
    body: "Zoho has not published a number. The notice also omits when the employee accounts were compromised and when records were copied, so customers cannot yet scope the incident by date."
  - summary: "Are ManageEngine customers affected?"
    body: "No. Zoho says ManageEngine and other Zoho Corp brands run on separate systems, and ManageEngine confirmed in its own statement that neither it nor its customers were affected and no action is required."
  - summary: "Should Zoho passwords be changed?"
    body: "The notice gives no reason to, since customer passwords, hashes and tokens were not exposed. The practical risk is invoice and renewal fraud using copied billing detail, so payment verification is the step that matters."
```
