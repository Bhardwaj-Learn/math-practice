# Curriculum Expansion Roadmap

## Product structure

Math Practice will support two learner-selectable paths:

- **Base — Grades 1–5:** foundational number sense, operations, fractions, decimals, algebraic thinking, measurement, spatial sense, data, probability, financial literacy, word problems, and teaching misconceptions.
- **Advanced — Grades 6–9:** integers and rational numbers, ratios, rates, percentages, powers, roots, scientific notation, expressions and equations, linear and non-linear relations, transformations, Pythagorean theorem, data modelling, probability, and financial decisions.

Lessons and practice generators will use the same stable skill identifiers so that explanation, practice, assessment, mastery, and mistake review stay aligned.

## Phase 1 — Curriculum foundation

1. Add jurisdiction, grade, strand, expectation, prerequisite, and representation metadata.
2. Create an Ontario Grades 1–9 expectation catalog.
3. Add a generator registry and automated coverage report.
4. Remove generic fallbacks: every visible skill must have a dedicated generator or be labelled unavailable.

## Phase 2 — Complete Base path

Build dedicated generator families for every Grade 1–5 expectation. Each skill should include:

- conceptual understanding;
- procedural fluency;
- visual or model-based reasoning;
- real-world application;
- common-misconception diagnosis;
- at least three difficulty levels.

### Current lesson progress

- Grades 1–2: seven first-pass study lessons per grade covering Strands A–F, with goals, vocabulary, visual models, worked examples, guided practice, knowledge checks, misconceptions, and safe practice links.
- Grades 3–5: planned next, one grade at a time alongside aligned generator families.

## Phase 3 — Advanced Grades 6–8

Add integers, fraction multiplication/division, ratios and rates, percentages, powers, scientific notation, transformations, circles, surface area, Pythagorean theorem, sampling, scatter plots, experimental probability, budgets, interest, and exchange rates.

### Current practice progress

- Grade 6: triangle-angle sums and two-step equations.
- Grade 7: exponents, perfect squares, square roots, circle circumference and area, and prism volume.
- Grade 8: exponents and exact or estimated square roots.
- Still planned: the remaining Number, Algebra, Data, Spatial Sense, and Financial Literacy expectations. Cube roots are reserved for later enrichment rather than labelled as a regular Grade 8 expectation.

## Phase 4 — Grade 9 MTH1W

Add full coverage for Ontario Grade 9 Number, Algebra, Data, Geometry and Measurement, and Financial Literacy, with mathematical modelling and coding embedded across strands.

## Automatic variety workflow

1. Select the curriculum skill based on mastery and prerequisites.
2. Select the least-recently-used generator family for that skill.
3. Select a representation, context, and response type.
4. Generate parameters using a reproducible seed.
5. Validate the mathematics and reject duplicate fingerprints.
6. Record generator version, seed, parameters, and fingerprint with the attempt.

Every generator should be sampled at least 1,000 times in automated tests. CI should reject division by zero, invalid geometry, ambiguous prompts, duplicate choices, equivalent distractors, incorrect units, inconsistent derived answers, or unexpected grade/difficulty ranges.

New contexts can be published as versioned static content packs. New mathematical templates must pass automated validation and human review before release.
