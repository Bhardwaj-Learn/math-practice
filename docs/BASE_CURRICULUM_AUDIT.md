# Base Curriculum Audit — Ontario Grades 1–5

Reference: [Ontario Mathematics Curriculum, Grades 1–8 (2020)](https://www.ontario.ca/page/math-curriculum-grades-1-8), reviewed August 27, 2026.

This audit uses 30 product-level clusters: the six Ontario strands for each of Grades 1–5. These clusters organize implementation work; they do not replace the Ministry's complete expectation wording.

## Current result

| Coverage | Clusters | Meaning |
| --- | ---: | --- |
| Dedicated | 2 | The cluster has a reasonably aligned generator family for its central skill. |
| Partial | 27 | Some procedural practice exists, but representations, contexts, grade bounds, or other expectations are incomplete. |
| Missing | 1 | There is no safe matching generator for the cluster's central skill. |

The existing proof of concept is therefore **not yet a complete Grades 1–5 curriculum product**. It has a useful procedural foundation, especially in arithmetic, fractions, decimals, equations, measurement calculations, mean, and simple probability.

## Strand findings

| Strand | Current strengths | Priority gaps |
| --- | --- | --- |
| A — SEL and mathematical processes | Adaptive difficulty, explanations, mistake review, contextual arithmetic | Multiple representations, strategy comparison, justification, modelling cycles, reflection rubrics |
| B — Number | Four operations, several fraction skills, decimal place value and operations, Grade 1–5 whole-number place value, Grade 2 estimation | Visual models, tighter grade bounds beyond Grade 2, broader estimation, fraction–decimal connections |
| C — Algebra | Missing values, patterns, equations, order of operations | Coding in every grade, equality models, explicit mathematical modelling |
| D — Data | Frequency-table and bar-graph interpretation, mean, and simple probability | Data collection, graph construction, line graphs, distribution comparison, experimental probability |
| E — Spatial sense | Angle classification, perimeter, rectangle and triangle area, metric conversions, elapsed time | Parallelogram-area variety, shape composition, location and movement, coordinate grids, symmetry, transformations, visual measurement |
| F — Financial literacy | Grade 2 equivalent coin combinations and Grade 3–5 cash price and change calculations | Grade 1 coin and bill recognition, payment methods, budgets, saving, financial decisions |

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

1. Complete Grade 1 money recognition and strengthen Grade 1–2 visual fractions, data collection, graph construction, and early spatial sense.
2. Add graph-reading and graph-building families shared across Grades 1–5.
3. Add coding and mathematical-modelling tasks for every grade.
4. Complete Grade 3–5 grade bounds, visual representations, estimation, transformations, and financial decision-making.
5. Require dedicated conceptual, procedural, visual, contextual, and misconception templates before marking a curriculum cluster complete.
