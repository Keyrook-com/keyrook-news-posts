---
title: "Zapier breach: rotate any API keys pasted into Zap steps"
summary: "Zapier said on 31 December 2026 that an intruder queried customer records and Zap settings from 30 March to 27 July 2026. Pasted keys must be rotated."
date: 2027-01-01T12:57:00Z
section: breach-watch
tags: [data-breach, api-keys, passwords, privacy]
layout: standard
accent: red
kicker: "Breach Watch"
toc: true
points:
  - "Zapier disclosed the incident on 31 December 2026 in a security bulletin that remains open."
  - "An intruder used a staff account in Looker to query records from 30 March to 27 July 2026."
  - "Keys or passwords typed into Zap steps should be treated as exposed and rotated now."
  - "Paused and deleted Zaps were in the queried data, so deleting a Zap does not remove the risk."
  - "Zapier found no sign that standard App Connections or data processed by running Zaps were read."
  - "Names, email addresses, hashed passwords and some support ticket text were also queried."
affects:
  - name: "Zapier"
    logo: zapier
image:
  file: "zapier-automation-dashboard.jpg"
  alt: "Zapier automation runs listed beside the Zapier logo on an orange background"
  caption: "Image: Zapier"
sources:
  - url: https://help.zapier.com/hc/en-us/articles/51564498263181-Security-Bulletin-December-31-2026-Unauthorized-access-to-internal-analytics-tool
    title: "Security Bulletin December 31, 2026: Unauthorized access to internal analytics tool"
    publisher: "Zapier"
related: [security]
---

Zapier warned customers on 31 December 2026 that somebody outside the company had used a staff member's account to look through customer records and automation settings for almost four months. The access ran through Looker, an internal reporting tool, between 30 March and 27 July 2026, and it used whatever permissions that staff account already held.

The urgent part is narrow and practical. Any secret a customer typed straight into a Zap step, rather than connecting the app through Zapier's normal sign-in flow, may have been readable in the settings the intruder queried. Zapier says those values should be treated as exposed, even though it cannot tell which individual values were kept or used.

```stats
wide: true
caption: "What Zapier confirmed on 31 December 2026"
items:
  - value: "30 Mar to 27 Jul"
    label: "Query window in 2026"
    note: "Through a staff account in Looker"
    tone: red
  - value: "31 Dec 2026"
    label: "Bulletin published"
    note: "Investigation still active"
    tone: yellow
  - value: "Rotate now"
    label: "Keys pasted into steps"
    note: "Including paused and deleted Zaps"
    tone: green
```

## Which secrets are at risk

The dividing line is where the secret was stored. A key, password, authorization header or bearer credential pasted into a Webhooks step, a Code by Zapier step, the StoreClient utility or a web address became part of that Zap's configuration. Configuration data is exactly what the intruder could query, so a copy could still open the outside service it belongs to today.

Credentials held through standard App Connections sit in a different place. Zapier says its checks so far found no sign that those stored connections, including official integrations, API by Zapier and private apps, were touched. The same applies to the records and payloads that passed through Zaps while they ran, and Zapier found no sign of the intruder signing in to individual customer accounts.

```compare
wide: true
columns:
  - title: "Treat as exposed"
    tone: red
    icon: warning
    items:
      - "API keys pasted into Webhooks or Code steps"
      - "Passwords or authorization headers in step fields"
      - "Secrets embedded in a web address a Zap calls"
      - "Any of the above in paused or deleted Zaps"
  - title: "No sign of exposure"
    tone: green
    icon: shield-check
    items:
      - "Credentials in standard App Connections"
      - "Official integrations and private apps"
      - "Data processed while a Zap was running"
      - "Direct sign-ins to customer accounts"
```

One exception matters: if the same secret was used both ways, connected properly in one place and pasted into a step somewhere else, the pasted copy decides. Rotate it.

## What else was queried

Beyond automation settings, Zapier says the unauthorized queries touched customer names and email addresses, hashed passwords rather than readable ones, and the contents of some support tickets. It has not published how many customers or records were involved, when the activity was first spotted, or how the staff account was taken over. It says it is still working out the exact scope and will contact customers directly if there is anything they need to do, and that organizations where pasted credentials were identified are being notified.

That silence on timing is worth noting. The query window ended on 27 July 2026, yet the public bulletin arrived on 31 December. Zapier has not explained the gap, so customers cannot tell from the bulletin how long a copied key may have been usable before anyone was told to change it. That is another reason to check outside services for unfamiliar activity, not only to swap the key.

## What to do now

Zapier has shipped a Credential Cleanup Tool inside the product that flags steps likely to hold plain-text secrets and walks through replacing them. Use it, but do not stop at a clean result: Zapier itself warns the scan can miss a secret hidden in an unusual header or address, and it does not look at deleted Zaps or older versions.

```steps
title: "Clean up pasted credentials"
items:
  - title: "Run the Credential Cleanup Tool"
    body: "Open the tool from Zapier's bulletin and work through every flagged step in your account. Note which outside services each flagged secret belongs to."
  - title: "Rotate at the issuing service, then revoke the old value"
    body: "Create a replacement key or password with the service that issued it, update the workflow, and revoke the old one. Pausing or deleting the Zap does not cancel a copied secret."
  - title: "Search beyond the tool"
    body: "Check deleted Zaps, older versions and any Webhooks or Code steps you remember editing by hand. Look in headers and web addresses, not only in obvious key fields."
  - title: "Audit the outside services"
    body: "Review activity logs for every service whose secret you changed, looking for calls you do not recognize, especially from March 2026 onward."
  - title: "Move replacements into App Connections"
    body: "Store new credentials through standard App Connections, API by Zapier or a private app, so secrets stay out of plain-text settings. Turn on two-factor authentication for the Zapier account itself."
```

## What Zapier changed

Zapier says it shut down the compromised access, revoked the sessions tied to it, and began a forensic review with outside advisers and integration partners. Internal reporting tools now require single sign-on plus multi-factor authentication with no exceptions. The company also says it is adding in-product checks to stop secrets being pasted into step settings, and clearer guidance across its Webhooks, Code and developer documentation.

The lesson travels well beyond one vendor. Analytics tools that can read production settings turn a single staff account into a window on thousands of customers, and secrets pasted into configuration inherit every weakness of that configuration store. Keeping credentials in a dedicated store, and keeping reporting access away from raw settings, are the two habits that would have shrunk this incident.

```faq
items:
  - summary: "Do App Connection credentials need rotating?"
    body: "Zapier says no, based on its checks so far, unless the same secret was also pasted into a Zap step somewhere. In that case, rotate it."
  - summary: "Were customer passwords exposed in readable form?"
    body: "No. Zapier says the queries involved hashed passwords, not readable ones. Anyone reusing that password elsewhere should still change it and use a password manager."
  - summary: "Does a clean cleanup scan prove an account is safe?"
    body: "No. Zapier warns the tool can miss secrets in web addresses or unusual headers and does not check deleted Zaps or older versions."
  - summary: "How many customers were affected?"
    body: "Zapier has not said. It says it is still determining the scope, is notifying organizations where pasted credentials were identified, and will update the bulletin as findings are confirmed."
```
