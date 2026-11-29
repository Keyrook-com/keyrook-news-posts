---
title: "Claude Ship: AI agents that review, fix and approve code changes"
summary: "Anthropic launched Claude Ship in beta on 23 November: AI agents review pull requests, fix failing checks and approve routine changes. Eligible Enterprise teams can claim at least $10,000 in credits by 15 January 2027."
date: 2026-11-25T06:15:00Z
section: "tech"
tags: [ai, anthropic, claude, developers, github]
points:
  - "Claude Ship launched in beta on 23 November for Team and Enterprise plans on GitHub."
  - "PR Steward fixes failing checks and merge conflicts; Claude Approvals clears routine changes under a team policy."
  - "Start in observe-only mode on one repository, with a monthly spend cap."
affects:
  - { name: "Anthropic", logo: "anthropic" }
  - { name: "GitHub", logo: "github" }
image:
  file: "claude-ship.png"
  alt: "Claude Ship's three stages: review, fix and approve, ending in ready to merge"
  caption: "Image: Anthropic"
sources:
  - url: "https://claude.com/resources/articles/introducing-claude-ship"
    title: "Introducing Claude Ship"
    publisher: "Anthropic"
  - url: "https://techcrunch.com/2026/11/23/anthropic-launches-claude-ship-letting-ai-agents-review-fix-and-approve-code-changes/"
    title: "Anthropic launches Claude Ship, letting AI agents review, fix, and approve code changes"
    publisher: "TechCrunch"
  - url: "https://www.infoworld.com/article/4252505/anthropic-launches-claude-ship-extending-ai-assisted-development-to-pull-request-approvals.html"
    title: "Anthropic launches Claude Ship, extending AI-assisted development to pull request approvals"
    publisher: "InfoWorld"
---

Anthropic launched Claude Ship on 23 November, a set of AI agents that carries a GitHub pull request from review through fixes to an approval decision. The review tool is already generally available; the two agents that fix problems and approve changes are in beta, for teams on Claude Team and Enterprise plans.

![Claude Ship's three stages: review, fix and approve, ending in ready to merge](claude-ship.png "Image: Anthropic")

## What happened

Claude Ship has three parts. Code Review reads a pull request against the rest of the codebase, checks what it finds, sorts the findings and posts them on the pull request. A team can pick how deep each review goes: Quick, Standard or Deep, set separately for each repository.

PR Steward, in beta, keeps a pull request working. It steps in when automated checks fail, when a change conflicts with another branch, or when a reviewer leaves feedback, and it pushes fixes. After every push it leaves a comment saying what it changed and how to undo it. It is built not to approve or merge anything itself.

Claude Approvals, also in beta, is the part that can say yes. A team writes its approval rules as a file kept in the repository, in plain language, and the agent approves routine changes that pass those rules. Anthropic describes it as a smarter version of the CODEOWNERS file that already decides who must sign off on which files. The rules can weigh review findings and other checks the team defines, and anything outside them goes to a person.

Developers can try it on a single change with a new command inside Claude Code. The agent opens the pull request, reviews the change and works through feedback and failing checks, watching the pull request for up to 7 days. The command is rolling out in Claude Code and the desktop app from 23 November.

Anthropic points to its own team as the example: between June and September, the number of pull requests its Claude Code team merged more than doubled, while the share later reverted fell by more than 40%. The company did not say how much of that change came from the review tool alone.

Use is billed by tokens, so the cost depends on how many pull requests are covered, how large they are, how deep the reviews run and how much fixing work the steward agent takes on. Admins can cap monthly spend on the review and fixing agents. The approval agent itself carries no base charge, but any checks written into a policy are billed for the tokens they use. Eligible Enterprise organisations can claim at least $10,000 in Claude Ship credits, to use within 30 days of claiming, with claims open until 15 January 2027.

Claude Ship is not available to organisations using zero data retention, the HIPAA configuration or customer-managed encryption keys. Anthropic warns in its own announcement that the agents use AI and may miss bugs, security vulnerabilities or other issues.

## What this means for you

For developers, the wait between finishing a change and getting it approved should shrink. For teams, the slow part of shipping code moves from writing it to checking it, and that checking is now partly done by software too.

That shift carries a risk worth naming. The same kind of model that wrote a change may also be the one reviewing it, so both can miss the same defect. Analysts quoted by InfoWorld put it plainly: automated checks are not a sole quality gate, and every merge should still have a named human owner, with linters and security scans running on their own, outside the agent's say-so.

For anyone who only uses the apps and services these teams build, the change is mostly invisible, until a bad approval lets a bug through. The safety of the setup rests on the policy file a team writes and the human checks kept around it.

## What to do

1. Run it in observe-only mode first, on one repository, and set a monthly spend cap before letting it approve anything. Watch what it would have approved for a few weeks before switching approvals on.
2. Write the approval policy narrowly: routine, low-risk changes only. Send anything touching security, payments, customer data or access controls to a person.
3. Keep the checks that already exist independent of the agent: branch protection, required automated checks, linters and security scans stay on, and every merge keeps a named human owner.
4. Developers can update Claude Code and run `/ship` on the next change. The agent watches the pull request for up to 7 days; `/ship stop` ends the watch.
5. Enterprise admins who qualify should check the credit claim before 15 January 2027, and note the credits must be used within 30 days of claiming.

![A terminal showing the ship command starting work on a pull request and watching it for up to 7 days](ship-command.png "Image: Anthropic")
