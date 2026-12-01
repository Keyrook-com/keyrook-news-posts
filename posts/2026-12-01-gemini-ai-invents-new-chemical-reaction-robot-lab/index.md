---
title: "Gemini and a robot lab invented a new chemical reaction in a month"
summary: "Google's Gemini 4 Argon and Molecule.one's Maria platform designed a new chemical reaction and proved it in a robotic lab between 2 October and 1 November 2026, producing 52 compounds."
date: 2026-12-01T09:00:00Z
section: tech
tags: [ai, google, gemini, chemistry, drug-discovery]
layout: feature
accent: blue
kicker: "AI Science"
pointsTitle: "In short"
points:
  - "Gemini 4 Argon and Molecule.one's Maria platform invented a new chemical reaction in 31 days, from idea to robotic lab tests."
  - "The reaction deletes one nitrogen atom to join two molecular building blocks with a carbon–carbon bond, all in a single vessel."
  - "The final run worked 6 times out of 7, and the reaction produced 52 compounds across two variants."
  - "Humans stayed in the loop: they caught a reagent clash the AI missed and spotted invented citations in its reading."
affects:
  - name: "Google Gemini"
    logo: googlegemini
  - name: "Molecule.one"
image:
  file: "molecule-one-lab.jpg"
  alt: "A chemist beside tall stacks of microplates in front of Molecule.one's automated laboratory equipment"
  caption: "Image: Molecule.one"
sources:
  - url: https://techcrunch.com/2026/11/30/new-ai-driven-chemistry-discovery-points-the-way-to-alien-science/
    title: "New AI-driven chemistry discovery points the way to ‘alien science’"
    publisher: "TechCrunch"
  - url: https://www.digitaltoday.co.kr/en/view/133194/ai-creates-new-chemical-process-google-deepmind-verified-in-31-days
    title: "AI creates new chemical process; Google DeepMind verifies it in 31 days"
    publisher: "Digital Today"
  - url: https://molecule.one/posts/how-did-a-startup-end-up-running-worlds-largest-microliter-scale-hte-reaction-campaign
    title: "How Did a Startup End Up Running World's Largest Microliter-Scale HTE Reaction Campaign?"
    publisher: "Molecule.one"
---

For centuries, science has started with a person having an idea and then testing it. On 30 November, Google and Molecule.one showed a different way of working: their AI systems came up with the idea themselves, planned the tests, and a robotic laboratory ran them. In 31 days, the team had designed a chemical reaction no one had found before and proved it works in practice. The results are published as a preprint, so other chemists can now check the work.

```stats
wide: true
items:
  - value: "31 days"
    label: "Idea to proven reaction"
    note: "2 October to 1 November 2026"
    tone: blue
  - value: "384"
    label: "Experiments planned"
    note: "Planned by Maria in 30 minutes"
    tone: neutral
  - value: "6 of 7"
    label: "Final run success"
    note: "One-pot experiments, all in single vessels"
    tone: green
  - value: "52"
    label: "Compounds made"
    note: "Across two reaction variants"
    tone: neutral
```

## What the AI actually invented

The project paired Google's Gemini 4 Argon model with Molecule.one's Maria platform, a system that plans chemistry experiments and drives automated lab equipment. Starting on 2 October, the pair was asked to find a promising new direction in chemistry — not to run a recipe a person had written, but to originate something scientifically useful and commercially worth pursuing, much as a professor might steer a graduate student. The team pointed it toward new reagents that could power a novel reaction and asked for a "one-pot" method, where everything happens in a single vessel to keep costs down.

Within three days, Gemini and Maria had an answer: a form of skeletal editing, the precise removal of a single nitrogen atom from a molecule. The team calls that trick the holy grail of organic chemistry. Here, the nitrogen deletion would join two common molecular building blocks with a carbon–carbon bond. That linkage turns up in many small-molecule drugs and drug candidates, which is what makes the reaction commercially interesting rather than just clever.

The new process, named G-M1-001-RA, first links a primary amine and an aldehyde, then uses a reagent called DPPH to strip out the bridging nitrogen as nitrogen gas. DPPH is an off-the-shelf reagent that costs less than a tenth of the alternatives, according to the researchers.

## How the month unfolded

```timeline
title: "From prompt to proven reaction"
items:
  - date: "2 Oct 2026"
    title: "The project begins"
    body: "Gemini 4 Argon is paired with Molecule.one's Maria platform and asked to originate a valuable new chemical idea."
  - date: "5 Oct 2026"
    title: "An idea in three days"
    body: "The AI pair proposes skeletal editing: deleting one nitrogen atom to join two building blocks with a carbon–carbon bond."
  - date: "12 Oct 2026"
    title: "384 experiments planned in 30 minutes"
    body: "Maria draws up the test plan, trying two starting compounds per experiment to see how widely the reaction works."
  - date: "14 Oct 2026"
    title: "The robots run the tests"
    body: "Molecule.one's robotic lab carries out the experiments. The results look promising, but the nitrogen is still there."
  - date: "20 Oct 2026"
    title: "Humans find the flaw"
    body: "Chemists trace the failure to two starting ingredients that clash — a problem neither the people nor the AI had spotted beforehand."
  - date: "1 Nov 2026"
    title: "A working reaction"
    body: "After a corrected second round, the reaction works across many starting compounds. The project wraps up a month after it began."
  - date: "30 Nov 2026"
    title: "Announcement and preprint"
    body: "Google and Molecule.one announce the work and publish the full experiments as a preprint on ChemRxiv."
```

The first round of robot tests produced interesting intermediate products, but not the planned nitrogen removal. When human chemists examined what came out, they found that two ingredients present in almost all 384 experiments simply did not work together. One experiment designed by the AI pair had succeeded — it happened to leave out the problem ingredient. The chemists ran their own tests, then sent the AI back to plan a fresh round with the offending ingredient swapped out and other conditions adjusted.

That second round produced the target change 37 times in 96 attempts. A final run of seven one-pot experiments then delivered it six times. By 1 November, the reaction had worked across a broad range of starting compounds, and the preprint describes 1,728 microscale experiments behind the result. The team made 52 compounds through two variants of the reaction, and about three quarters of them had no exact match in two major commercial chemical catalogues — new candidates, not copies of known ones.

```chart
type: bar
title: "How often the target change appeared"
unit: "%"
source: "Molecule.one / Google preprint, via TechCrunch"
labels: ["Second round", "Final run"]
series:
  - name: "Experiments producing the target change"
    values: [38.5, 85.7]
```

## Why "alien science" — and why humans are still needed

TechCrunch's headline borrows a phrase from Molecule.one co-founder Paweł Włodarczyk-Pruszyński, who talks about "alien science": ways of approaching scientific questions that do not copy how humans discover things. He told TechCrunch the team is not trying to copy the way people make discoveries at all — it is building something deliberately unlike human science, which does not have to compete with researchers to be useful. The point is not that the AI is smarter, but that it can search corners of chemistry people would not think to look in — and run thousands of tests in parallel while doing so.

That said, this was not a machine working alone. The team reported that the AI invented citations in the scientific papers it read, and it missed the reagent clash that derailed the first round of experiments. Chemists reviewed the proposed routes — Gemini suggested ten, and people examined three — fixed the plan, and confirmed the key results by hand. Molecule.one has run a similar effort before: in June, working with OpenAI, it used AI to improve an existing reaction, and the lab now holds more than 500,000 microliter-scale experiment records, including failures it mines for new ideas, in what the company calls "engineered serendipity".

The wider stakes are easy to see. Finding new materials could improve batteries or make buildings last longer, and finding drug candidates faster could save lives while reshaping a pharmaceutical industry worth more than $1.5 trillion. But the caveats matter too: yields from the new reaction are still modest, the preprint has not been peer reviewed, and a reaction that works in a robotic lab is a long way from a medicine. A clinical study cited by Digital Today found that, as of March 2026, only 5 of 129 AI-enabled treatments in development had reached late-stage trials.

What this project proves is narrower and still remarkable: an AI system can now originate a research direction, design the experiments, and — with people watching, correcting and verifying — see a genuinely new piece of chemistry through to the bench in a month.
