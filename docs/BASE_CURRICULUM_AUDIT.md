# Base Curriculum Audit — Ontario Grades 1–5

Reference: [Ontario Mathematics Curriculum, Grades 1–8 (2020)](https://www.ontario.ca/page/math-curriculum-grades-1-8), reviewed August 27, 2026.

This audit uses 30 product-level clusters: the six Ontario strands for each of Grades 1–5. These clusters organize implementation work; they do not replace the Ministry's complete expectation wording.

## Current result

| Coverage | Clusters | Meaning |
| --- | ---: | --- |
| Dedicated | 1 | The cluster has a reasonably aligned generator family for its central skill. |
| Partial | 25 | Some procedural practice exists, but representations, contexts, grade bounds, or other expectations are incomplete. |
| Missing | 4 | There is no safe matching generator for the cluster's central skill. |

The existing proof of concept is therefore **not yet a complete Grades 1–5 curriculum product**. It has a useful procedural foundation, especially in arithmetic, fractions, decimals, equations, measurement calculations, mean, and simple probability.

## Strand findings

| Strand | Current strengths | Priority gaps |
| --- | --- | --- |
| A — SEL and mathematical processes | Adaptive difficulty, explanations, mistake review, contextual arithmetic | Multiple representations, strategy comparison, justification, modelling cycles, reflection rubrics |
| B — Number | Four operations, several fraction skills, decimal place value and operations | Early number representations, visual models, grade-bounded operands, estimation, fraction–decimal connections |
| C — Algebra | Missing values, patterns, equations, order of operations | Coding in every grade, equality models, explicit mathematical modelling |
| D — Data | Mean and simple probability | Data collection, tables, bar graphs, line graphs, distribution comparison, experimental probability |
| E — Spatial sense | Angle classification, perimeter, area, triangle area, volume, metric conversions, elapsed time | Shape composition, location and movement, coordinate grids, symmetry, transformations, visual measurement |
| F — Financial literacy | Cash price and change calculations | Coin and bill recognition, equivalent money combinations, payment methods, budgets, saving, financial decisions |

## Safety correction

Before this audit, several menu choices silently fell through to unrelated generic questions. For example, selecting a graph skill could produce a mean question. Skills are now classified as:

- **Dedicated:** a matching generator exists.
- **Partial:** the generator is relevant but does not yet cover the whole curriculum cluster.
- **Missing:** shown as **planned** and excluded from assessments and practice.

This keeps the app honest while the missing families are built.

## New question-bank contract

Every newly generated question now records:

- Ontario curriculum version and jurisdiction;
- Base or Advanced path;
- target grade and strand;
- stable skill identifier and learning objective;
- generator family and version;
- reproducible random seed;
- duplicate-detection fingerprint.

This metadata makes it possible to filter by grade, reproduce a reported question, measure real coverage, and refresh question variety without downloading uncontrolled content.

## Recommended build order

1. Complete Grade 1 and Grade 2 number, visual fractions, money recognition, data displays, and early spatial sense.
2. Add graph-reading and graph-building families shared across Grades 1–5.
3. Add coding and mathematical-modelling tasks for every grade.
4. Complete Grade 3–5 grade bounds, visual representations, estimation, transformations, and financial decision-making.
5. Require dedicated conceptual, procedural, visual, contextual, and misconception templates before marking a curriculum cluster complete.

