# BluePrint Math — Complete Product Specification

*"See the Structure. Strengthen the Skills."*

**Version:** 2.0
**Last Updated:** January 2026
**Status:** Ready for Development

---

## Table of Contents

1. [Product Overview](#1-product-overview)
2. [Target Users](#2-target-users)
3. [Brand & Visual Identity](#3-brand--visual-identity)
4. [Core Concept](#4-core-concept)
5. [Platform Strategy](#5-platform-strategy)
6. [Skill Clusters](#6-skill-clusters)
7. [Prerequisite Graph](#7-prerequisite-graph)
8. [Diagnostic Algorithm](#8-diagnostic-algorithm)
9. [Guessing Detection](#9-guessing-detection)
10. [Confidence Scoring](#10-confidence-scoring)
11. [Session Flow & UX](#11-session-flow--ux)
12. [Student Experience](#12-student-experience)
13. [Parent Dashboard](#13-parent-dashboard)
14. [Results Output](#14-results-output)
15. [Practice System](#15-practice-system)
16. [Item Bank Requirements](#16-item-bank-requirements)
17. [Time-on-Task Model](#17-time-on-task-model)
18. [Gamification & Engagement](#18-gamification--engagement)
19. [Accommodation & Accessibility](#19-accommodation--accessibility)
20. [Collaboration & Sharing](#20-collaboration--sharing)
21. [Notifications](#21-notifications)
22. [Data Model](#22-data-model)
23. [User Flows](#23-user-flows)
24. [Technical Architecture](#24-technical-architecture)
25. [Pricing & Monetization](#25-pricing--monetization)
26. [Analytics & Metrics](#26-analytics--metrics)
27. [Compliance & Security](#27-compliance--security)
28. [Go-to-Market Strategy](#28-go-to-market-strategy)
29. [Build Phases](#29-build-phases)
30. [Appendices](#30-appendices)

---

## 1. Product Overview

### What is BluePrint Math?

BluePrint Math is a **diagnostic-first growth tracking platform** designed to reveal how students think about math — not just whether answers are right or wrong.

### The Problem

Math education prioritizes coverage over mastery. Teachers manage large student loads with limited time for individualized diagnosis. As a result, students advance with unresolved gaps, especially in foundational skills developed in grades 4–6. Because math is cumulative, these gaps compound over time, often surfacing as failure in middle or high school.

### The Solution

BluePrint Math fills this structural gap by providing families with:
- A clear, data-driven view of a student's mathematical readiness
- Growth trajectory tracking
- Root causes of struggle — something traditional grading systems cannot provide at scale

### Core Insight

> "A correct final answer does not equal mastery. If earlier steps are incorrect, the system flags the result as low confidence, indicating guessing or incomplete understanding."

### What BluePrint Math is NOT

- Not a tutoring service
- Not a homework helper
- Not a content library
- Not grade-level focused

It is a **growth tracking ecosystem** that uses targeted micro lessons to strengthen thinking, prevent cognitive overload, and establish consistent learning habits.

---

## 2. Target Users

### Primary: Parents

Parents are the primary customer. The platform provides:
- Plain-English explanations of where their child stands
- Clear visibility into growth over time
- Actionable next steps
- Realistic expectations for improvement
- Grade-level context delivered with encouraging framing

### Secondary: Students

- Middle school students (grades 6-8)
- High school students (grades 9-12)
- Any student with foundational gaps from grades 4-6

### Tertiary: Collaborators

- Tutors (view and assignment permissions)
- Teachers (view permissions)
- Family members (grandparents, etc.)

### Key Insight

Grades 4–6 are not the target audience; they are the **construction zone** where foundational math thinking is formed. BluePrint Math diagnoses skills built during this window regardless of the student's current grade.

---

## 3. Brand & Visual Identity

### The BluePrint Metaphor

The platform uses a **house/community building metaphor** throughout — NOT a traditional skill tree:

| Math Concept | Visual Metaphor |
|--------------|-----------------|
| Foundation Layer (Grades 4-6) | House foundation, basement, ground floor |
| Bridge Layer (Grades 7-8) | First floor, walls, structural elements |
| Gate Layer (High School) | Upper floors, roof, finishing touches |
| Multiple clusters | Multiple houses forming a community |
| Student progress | Constructing and completing their mathematical "neighborhood" |

### Visual Thread

- Progress visualization shows houses being built, not nodes lighting up
- Each cluster is a "building block" or structural element
- Completing a band = completing a house
- Full mastery = a thriving mathematical community
- Blueprint theme carried through:
  - UI borders and frames that look like blueprint lines
  - Grid patterns reminiscent of architectural drawings
  - "Construction" progress indicators

### Age-Adaptive Styling

| Level | Visual Style | Tone |
|-------|-------------|------|
| Elementary | Playful, colorful, cartoon houses | Encouraging, fun |
| Middle School | Energetic, modern architecture | Motivating, cool |
| High School | Clean, mature, professional | Respectful, sophisticated |

### Student Customization

Students can personalize:
- Color themes
- House/building styles
- Presence of mascot/guide
- UI density preferences

---

## 4. Core Concept

### Multi-Step Diagnostic

Each problem is broken into **cognitive checkpoints**:

| Step | What It Measures | Weight |
|------|------------------|--------|
| **Step 1** | First move (structural reasoning) | 0.45 |
| **Step 2** | Intermediate form (procedural fluency) | 0.35 |
| **Step 3** | Final answer (execution) | 0.20 |

### Why This Matters

Traditional assessments only check the final answer. BluePrint Math checks HOW the student arrived there.

**Example:**
```
Problem: Solve 2x + 5 = 11

Step 1: What operation do you perform first?
  A) Add 5 to both sides
  B) Subtract 5 from both sides  ← Correct (structural reasoning)
  C) Divide by 2
  D) Multiply by 2

Step 2: After the correct first step, what equation do you have?
  A) 2x = 6  ← Correct (procedural fluency)
  B) 2x = 16
  C) x + 5 = 5.5
  D) 2x = 11

Step 3: What is x?
  A) x = 3  ← Correct (execution)
  B) x = 6
  C) x = 8
  D) x = 5.5
```

A student who gets Step 1 wrong, Step 2 wrong, but Step 3 right has **guessed** the answer. The system flags this as low-confidence correctness.

---

## 5. Platform Strategy

### Phase 1: Web Application (MVP)

The platform launches as a **website-first experience** to support:
- Diagnostics (recommended on desktop for focus)
- Parent dashboards
- Progress tracking
- Analysis and reporting
- Daily practice

### Phase 2: Mobile Companion App

A companion mobile app follows with **hybrid functionality**:
- Daily practice (full capability)
- Parent dashboard (full capability)
- Diagnostics (discouraged on phone but not blocked)
- Push notifications
- Streak tracking

### Offline Capability

- **Web:** Online-first with graceful handling of spotty connections
- **Mobile:** Nice-to-have offline practice with sync when connected

### Unified Data Model

All inputs feed a unified insight model for parents, regardless of platform.

---

## 6. Skill Clusters

### Overview

The system assesses **12 skill clusters** organized into three bands:

### Grades 4-6 (Foundation Layer) — "The Foundation"

| Cluster ID | Cluster Name | Description |
|------------|--------------|-------------|
| `PLACE_VALUE` | Place Value & Number Sense | Magnitude, base-10 structure, decimals |
| `FRAC_NUMBERS` | Fractions as Numbers | Fractions as quantities, division, number line |
| `FRAC_OPS` | Fraction Operations | Add, subtract, multiply, divide fractions |
| `RATIOS` | Ratios & Proportional Reasoning | Unit rates, percent, scaling |
| `INTEGERS` | Integer & Sign Reasoning | Positive/negative numbers, absolute value |

### Grades 7-8 (Bridge Layer) — "The Structure"

| Cluster ID | Cluster Name | Description |
|------------|--------------|-------------|
| `EXPRESSIONS` | Expressions & Structure | Distributive property, like terms |
| `EQUATIONS` | Equations & Inverse Operations | One- and two-step equations |
| `LINEAR_REL` | Linear Relationships | Slope, graphs, y = kx |
| `FUNCTIONS` | Function Foundations | Input-output, tables, graphs |

### High School (Gate Layer) — "The Finish"

| Cluster ID | Cluster Name | Description |
|------------|--------------|-------------|
| `LINEAR_EQ` | Linear Equations & Functions | Algebra I gate |
| `GEOMETRY` | Geometry Similarity & Coordinates | Scale, similarity, coordinate geometry |
| `POLYNOMIAL` | Polynomial & Quadratic Functions | Algebra II gate |

### MVP Launch Strategy: Staged Rollout

Launch with **6 clusters** (Foundation + key Bridge) with deeper item banks per cluster. Expand clusters over time.

**MVP Clusters:**
1. `FRAC_NUMBERS`
2. `FRAC_OPS`
3. `RATIOS`
4. `INTEGERS`
5. `EXPRESSIONS`
6. `EQUATIONS`

---

## 7. Prerequisite Graph

The prerequisite graph enables **backmapping** — when a student struggles with a higher-level cluster, the system probes prerequisite clusters to find the root cause.

### Visual Representation (House Metaphor)

```
┌─────────────────────────────────────────────────────────────────┐
│                     THE MATHEMATICAL HOUSE                       │
│                                                                 │
│   ROOF (High School Gates)                                      │
│   ┌─────────────┐         ┌─────────────┐  ┌─────────────┐     │
│   │ Linear Eq   │         │ Geometry    │  │ Polynomial  │     │
│   │ & Functions │         │ Similarity  │  │ & Quadratic │     │
│   └──────┬──────┘         └──────┬──────┘  └──────┬──────┘     │
│          │                       │                │             │
│   WALLS (Grades 7-8 Bridge)      │                │             │
│   ┌──────┴──────┐                │                │             │
│   │ Linear      │◄───────────────┘                │             │
│   │ Relation-   │                                 │             │
│   │ ships       │──────────────────────────────►  │             │
│   └──────┬──────┘                                 │             │
│          │         ┌─────────────┐                │             │
│          │         │ Functions   │                │             │
│          │         └──────┬──────┘                │             │
│   ┌──────┴──────┐         │                       │             │
│   │ Equations & │◄────────┘                       │             │
│   │ Inverse Ops │─────────────────────────────────┘             │
│   └──────┬──────┘                                               │
│          │                                                      │
│   ┌──────┴──────┐                                               │
│   │ Expressions │                                               │
│   │ & Structure │                                               │
│   └──────┬──────┘                                               │
│          │                                                      │
│   FOUNDATION (Grades 4-6)                                       │
│   ┌──────┴──────┐  ┌─────────────┐  ┌─────────────┐            │
│   │ Integers &  │  │ Fractions   │  │ Place Value │            │
│   │ Sign        │  │ as Numbers  │  │             │            │
│   └─────────────┘  └──────┬──────┘  └─────────────┘            │
│                           │                                     │
│                    ┌──────┴──────┐  ┌─────────────┐            │
│                    │ Fraction    │  │ Ratios &    │            │
│                    │ Operations  │  │ Proportions │            │
│                    └─────────────┘  └─────────────┘            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Prerequisite Chains (Code Format)

```javascript
const PREREQUISITE_GRAPH = {
  // Fractions chain
  'FRAC_NUMBERS': [],
  'FRAC_OPS': ['FRAC_NUMBERS'],
  'RATIOS': ['FRAC_NUMBERS'],
  'LINEAR_REL': ['RATIOS'],
  'LINEAR_EQ': ['LINEAR_REL', 'EQUATIONS'],

  // Integers chain
  'INTEGERS': [],
  'EXPRESSIONS': ['INTEGERS'],
  'EQUATIONS': ['EXPRESSIONS'],

  // Geometry chain
  'GEOMETRY': ['RATIOS'],

  // Standalone foundations
  'PLACE_VALUE': [],
  'FUNCTIONS': ['LINEAR_REL'],
  'POLYNOMIAL': ['LINEAR_EQ']
};
```

### Cluster Prioritization Logic

When multiple clusters are 'Fragile', prioritize:
1. **Prerequisite First** — Always address the lowest prerequisite. Build from foundation up.
2. **Highest Impact** — Address clusters that unlock the most downstream skills.

```javascript
function prioritizeClusters(fragileClusters, graph) {
  // Sort by: prerequisite depth (lower first) + downstream impact (higher first)
  return fragileClusters.sort((a, b) => {
    const depthA = getPrerequisiteDepth(a, graph);
    const depthB = getPrerequisiteDepth(b, graph);
    if (depthA !== depthB) return depthA - depthB;

    const impactA = getDownstreamCount(a, graph);
    const impactB = getDownstreamCount(b, graph);
    return impactB - impactA;
  });
}
```

---

## 8. Diagnostic Algorithm

### Session Stages

| Stage | Purpose | Size | Notes |
|-------|---------|------|-------|
| **A. Core Screener** | Broad baseline across high-impact clusters | 6-8 clusters × 2 items each | Planned redundancy; varied representation |
| **B. Targeted Probe** | Resolve uncertainty; find breakpoint via backmapping | 0-6 extra items | Triggered only by low confidence |
| **C. Stop / Wrap** | Prevent burnout; return usable baseline | Immediate | When stable or disengaged |

### Path Selection

Students enter via one of three paths based on their grade/level:

| Path | Entry Clusters | Backmap Range |
|------|----------------|---------------|
| **Elementary** | Grades 4-6 clusters | Foundation only |
| **Middle** | Grades 7-8 clusters | Foundation + Bridge |
| **High School** | HS clusters | All clusters |

### Diagnostic Modes

Beyond the core assessment, the platform supports:

| Mode | Description | Use Case |
|------|-------------|----------|
| **Full Diagnostic** | Complete adaptive assessment | Initial diagnosis, periodic re-assessment |
| **Pre-Test Quick Check** | Shorter, focused on immediate needs | Before a big test |
| **Custom Cluster Set** | Parent/tutor selects specific clusters | Targeted assessment of specific skills |

### Adaptive Logic

```
1. Select 6-8 clusters based on path + importance weights
2. For each cluster:
   - Ask 2 items (minimum evidence)
   - Items must vary by representation
3. After each response:
   - Update confidence for cluster
   - Check for guessing patterns
   - If confidence < 0.65 OR guessing detected:
     - Probe with 1 additional item
     - If still weak: backmap to prerequisite cluster
     - Ask 1-2 items on prerequisite
4. Stop when:
   - Baseline is stable (≥6 clusters with ≥2 evidence each)
   - OR time limit reached (20 min hard cap)
   - OR disengagement detected
```

### Probing Triggers

Probe a cluster if ANY of these conditions are true:
- `confidence < 0.65`
- `guessing_flag === true`
- Misconception signature indicates conceptual break

### Backmapping Logic

```javascript
function backmap(cluster, model) {
  const prerequisites = PREREQUISITE_GRAPH[cluster.id];

  if (prerequisites.length === 0) {
    // This is a foundation cluster, can't go deeper
    return null;
  }

  // Find the prerequisite with lowest confidence
  const weakestPrereq = prerequisites
    .map(id => model.clusters[id])
    .sort((a, b) => a.confidence - b.confidence)[0];

  return weakestPrereq;
}
```

### Re-Diagnostic Triggers

The system uses **adaptive triggering** rather than fixed schedules:

```javascript
function shouldTriggerReDiagnostic(student) {
  // Trigger when practice data suggests significant change
  const recentPractice = getRecentPracticeData(student, days=14);

  const signals = [
    recentPractice.accuracyDelta > 0.15,      // Significant improvement
    recentPractice.accuracyDelta < -0.10,     // Regression
    recentPractice.newClusterUnlocked,         // Moved to new cluster
    recentPractice.consistentStruggle > 7      // 7+ days struggling
  ];

  return signals.some(s => s);
}
```

---

## 9. Guessing Detection

### Signals to Track

For each response, log:

```javascript
{
  time_to_first_action_ms: number,
  time_per_step_ms: {
    step1: number,
    step2: number,
    step3: number
  },
  elapsed_time_total_ms: number,  // Feeds into guessing detection
  selected_option_id: string,
  answer_changed_count: number,
  answer_change_history: [
    { from: string, to: string, step: number, timestamp: number }
  ],
  i_dont_know_used: boolean,
  step_correct: {
    step1: boolean,
    step2: boolean,
    step3: boolean
  },
  final_correct: boolean,
  misconception_tag: string | null,
  confidence_self_report: 'low' | 'medium' | 'high' | null,  // Post-item reflection
  paper_photo_uploaded: boolean
}
```

### Guessing Heuristics

| Pattern | Description | Score Impact |
|---------|-------------|--------------|
| **Speed guessing** | Very low time_per_step on medium/hard items + low accuracy | +20 |
| **Lucky guess** | Step 1 wrong → Step 2 wrong → Step 3 right | +25 |
| **Straight-lining** | Same option position repeated across many steps | +15 |
| **I-don't-know streak** | 3 consecutive "I don't know" responses | Trigger stop |
| **High variance** | Unstable timing + accuracy patterns | +10 |

### Fast + Accurate Exception

**Critical:** If all 3 steps are correct, speed does NOT trigger guessing flags.

```javascript
function evaluateSpeedGuessing(response) {
  // Trust students who are fast AND accurate
  if (response.step_correct.step1 &&
      response.step_correct.step2 &&
      response.step_correct.step3) {
    return 0; // No guessing penalty
  }

  // Only flag speed if accuracy is low
  if (response.time_per_step_avg < SPEED_THRESHOLD &&
      response.accuracy < 0.5) {
    return 20;
  }

  return 0;
}
```

### Guessing Score Classification

| Score Range | Classification | System Response |
|-------------|----------------|-----------------|
| 0-29 | **Attempting** | Normal confidence updates |
| 30-59 | **Mixed** | Reduced confidence growth |
| 60+ | **GuessingLikely** | Cap confidence; require confirmation |

### Effects on Scoring

When `GuessingLikely`:
- Cap confidence growth (max +0.1 per item)
- Treat correct finals as low-confidence unless Step 1/2 were correct
- Require extra confirmation item if time allows
- If guessing persists → stop early, return partial baseline

### Answer Change Tracking (Anxiety Detection)

Track patterns where students change from correct to incorrect answers:

```javascript
function detectAnxietyPattern(responses) {
  const rightToWrongChanges = responses.filter(r =>
    r.answer_change_history.some(change =>
      wasCorrect(change.from) && !wasCorrect(change.to)
    )
  );

  const anxietyRate = rightToWrongChanges.length / responses.length;

  if (anxietyRate > 0.2) {
    return {
      flag: 'potential_test_anxiety',
      message: 'Your child frequently changed correct answers to incorrect ones, which may indicate test anxiety rather than a skill gap.',
      recommendation: 'Consider discussing test-taking confidence with your child.'
    };
  }

  return null;
}
```

---

## 10. Confidence Scoring

### Key Principle

**Confidence is NOT percent correct.** It increases only when:
- Reasoning is consistent across items
- Reasoning is consistent across steps
- Early-step correctness is demonstrated

### Step Weighting

```javascript
function calculateItemScore(response) {
  const weights = {
    step1: 0.45,  // Structure (most important)
    step2: 0.35,  // Procedure
    step3: 0.20   // Execution (least important)
  };

  let score = 0;
  if (response.step_correct.step1) score += weights.step1;
  if (response.step_correct.step2) score += weights.step2;
  if (response.step_correct.step3) score += weights.step3;

  // Apply guessing penalty
  if (response.guessing_score >= 60) {
    score *= 0.4;  // Low-confidence multiplier
  }

  return score;
}
```

### Confidence Update Rules

```javascript
function updateConfidence(cluster, itemScore, model) {
  const currentConfidence = cluster.confidence;
  const evidenceCount = cluster.evidence_count;

  // Bayesian-style update with diminishing returns
  const learningRate = 1 / (evidenceCount + 1);
  const newConfidence = currentConfidence + learningRate * (itemScore - currentConfidence);

  // Cap growth if guessing
  if (cluster.guessing_score >= 60) {
    const maxGrowth = 0.1;
    return Math.min(newConfidence, currentConfidence + maxGrowth);
  }

  return Math.max(0, Math.min(1, newConfidence));
}
```

### Confidence Decay Model

Confidence scores decay over time without practice:

```javascript
function applyConfidenceDecay(cluster, daysSinceLastPractice) {
  if (daysSinceLastPractice <= 7) return cluster.confidence;

  // Decay rate: 2% per week after first week
  const weeksInactive = Math.floor((daysSinceLastPractice - 7) / 7);
  const decayFactor = Math.pow(0.98, weeksInactive);

  return cluster.confidence * decayFactor;
}
```

### Mastery Cycling

Even clusters marked "Strong" should cycle back for maintenance:

```javascript
function shouldRetestMasteredCluster(cluster) {
  const daysSinceLastTest = getDaysSince(cluster.last_tested);

  // Strong clusters tested less frequently, but never skipped entirely
  if (cluster.label === 'Strong') {
    return daysSinceLastTest > 30; // Monthly spot-check
  }

  return true; // Always include non-strong clusters
}
```

---

## 11. Session Flow & UX

### Diagnostic Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                      START DIAGNOSTIC                            │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    STUDENT ONBOARDING                            │
│                                                                  │
│  1. Tutorial Item - guided walkthrough of Step 1/2/3 format     │
│  2. Video Intro - 60-90 sec explaining format & expectations    │
│  3. Warm-Up Set - 3-5 easy unscored items to build comfort      │
│                                                                  │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    PATH SELECTION                                │
│              (Elementary / Middle / HS)                          │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    CORE SCREENER                                 │
│                  (2 items per cluster)                           │
│                                                                  │
│  For each cluster in selected path:                              │
│    - Present Item (Step 1 → Step 2 → Step 3)                    │
│    - BLIND MODE: No feedback until all 3 steps complete         │
│    - FLEXIBLE EDITING: Can change any step until submit         │
│    - Record response + timing                                    │
│    - Optional: Post-item confidence reflection                   │
│    - Update cluster confidence                                   │
│    - Check guessing score                                        │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                  TARGETED PROBE & BACKMAP                        │
│                                                                  │
│  For each unstable cluster (confidence < 0.65):                 │
│    1. Add 1 probe item (same cluster)                           │
│    2. If still weak → backmap to prerequisite                   │
│    3. Probe prerequisite with 1-2 items                         │
│    4. Optionally retest original cluster                        │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                      BUILD REPORT                                │
│                                                                  │
│  Generate:                                                       │
│    - Cluster confidence scores                                   │
│    - Misconception signatures                                    │
│    - Backmap paths (where understanding breaks)                 │
│    - Time-on-task recommendation                                │
│    - 2-week learning plan                                        │
│    - Anxiety/engagement flags                                    │
└─────────────────────────────────────────────────────────────────┘
```

### Session Interruption Handling

**Resume at Cluster:** If session is interrupted:
- All previous clusters' data is preserved
- Current cluster restarts from the beginning
- Provides fresh start for current work while keeping prior progress

```javascript
function handleSessionResume(session) {
  return {
    completedClusters: session.clusters.filter(c => c.evidence_count >= 2),
    currentCluster: null, // Restart current cluster
    preservedData: session.clusters.filter(c => c.evidence_count >= 2)
  };
}
```

### Timing Constraints

| Constraint | Value |
|------------|-------|
| Target session duration | 12-15 minutes |
| Hard cap | 20 minutes |
| Early stop if stable | After 12 minutes |
| Disengagement auto-stop | Immediate |

### Progress Indication

Use **adaptive messages** at milestones (not exact counts):

```javascript
const progressMessages = [
  { threshold: 0.25, message: "Great start! Keep going." },
  { threshold: 0.50, message: "You're halfway there!" },
  { threshold: 0.75, message: "Almost done!" },
  { threshold: 0.90, message: "Just a few more!" }
];
```

---

## 12. Student Experience

### Step UI: Card Reveal

The Step 1/2/3 UI uses an **animated card reveal** pattern:

```
┌─────────────────────────────────────────────────────────────────┐
│  PROBLEM STEM (always visible)                                   │
│  ─────────────────────────────────────────────────────────────  │
│  Solve for x: 3x - 7 = 14                                       │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  STEP 1                                    [CARD]        │   │
│  │  What should you do first?                               │   │
│  │                                                          │   │
│  │  ○ A) Add 7 to both sides                               │   │
│  │  ○ B) Subtract 7 from both sides                        │   │
│  │  ○ C) Divide both sides by 3                            │   │
│  │  ○ D) Multiply both sides by 3                          │   │
│  │                                                          │   │
│  │                              [Continue →]                │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  STEP 2                                    [LOCKED]      │   │
│  │  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  STEP 3                                    [LOCKED]      │   │
│  │  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

**Behavior:**
- Steps revealed as animated cards that flip/expand
- Can navigate back to change previous steps (fully flexible)
- No feedback until all 3 steps submitted (blind mode)
- Problem stem always visible

### Math Input: Full Equation Editor

Provide a comprehensive **math keyboard** with:
- Fraction builder (numerator/denominator entry)
- Exponent buttons
- Basic operators (+, -, ×, ÷)
- Variables (x, y, n)
- Parentheses
- Equals/inequality symbols

```
┌─────────────────────────────────────────────────────────────────┐
│  [ 7 ] [ 8 ] [ 9 ] [ ÷ ] [ x² ] [ √ ]                          │
│  [ 4 ] [ 5 ] [ 6 ] [ × ] [ ⁿ⁄ₘ ] [ ( ]                          │
│  [ 1 ] [ 2 ] [ 3 ] [ - ] [ x  ] [ ) ]                          │
│  [ 0 ] [ . ] [ ± ] [ + ] [ = ] [ ⌫ ]                          │
└─────────────────────────────────────────────────────────────────┘
```

### "I Don't Know" Button

**Appears after delay:** Shows after 15-20 seconds of inactivity on a step.

```javascript
const IDK_DELAY_MS = 18000; // 18 seconds

function showIdkButton(stepStartTime) {
  const elapsed = Date.now() - stepStartTime;
  return elapsed >= IDK_DELAY_MS;
}
```

### Post-Item Reflection

After some items, prompt for metacognitive data:

```
┌─────────────────────────────────────────────────────────────────┐
│  How confident are you in your answer?                          │
│                                                                  │
│  [ 😟 Not sure ] [ 🤔 Somewhat sure ] [ 😊 Very sure ]          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Paper Work Photo Upload

Students can photograph their paper work:
- Optional but encouraged
- Photos analyzed by AI for additional misconception detection
- Stored for parent/tutor review

```javascript
{
  photo_analysis: {
    work_shown: true,
    legibility_score: 0.85,
    detected_errors: ['sign_error_line_2', 'arithmetic_error_line_4'],
    ai_confidence: 0.72
  }
}
```

### Student Results View

**Full parity with parents:** Students see the same comprehensive results.

Presented with encouraging framing:
- "Here's what you're building"
- "Here's your next construction project"
- Progress shown as house-building advancement

---

## 13. Parent Dashboard

### Data Transparency

**Full transparency:** Parents see everything:
- Raw confidence scores (0-100%)
- Step accuracies
- Timing data
- Guessing scores
- Individual item results (expandable)
- Misconception details

### Results Visualization: Skill Tree (House Builder)

**Progressive reveal:** Start with relevant clusters, allow exploration of full graph.

```
┌─────────────────────────────────────────────────────────────────┐
│  MAYA'S MATHEMATICAL HOUSE                                       │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│       ┌─────────────┐                                           │
│       │   ROOF      │  ← High School (not yet started)          │
│       │  [locked]   │                                           │
│       └─────────────┘                                           │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │            FIRST FLOOR (Grades 7-8)                      │   │
│  │  ┌───────────┐  ┌───────────┐  ┌───────────┐           │   │
│  │  │Expressions│  │ Equations │  │  Linear   │           │   │
│  │  │    🟡     │  │    🔴     │  │    ⬜     │           │   │
│  │  │ Developing│  │  Fragile  │  │  Locked   │           │   │
│  │  └───────────┘  └───────────┘  └───────────┘           │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │            FOUNDATION (Grades 4-6)                       │   │
│  │  ┌───────────┐  ┌───────────┐  ┌───────────┐           │   │
│  │  │ Fractions │  │  Ratios   │  │ Integers  │           │   │
│  │  │    🟢     │  │    🟡     │  │    🔴     │           │   │
│  │  │  Strong   │  │ Developing│  │  Fragile  │ ← ROOT    │   │
│  │  └───────────┘  └───────────┘  └───────────┘   CAUSE   │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  [Expand to see full progression →]                             │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Grade Level Display

**Always show grade level** with encouraging framing:

```
┌─────────────────────────────────────────────────────────────────┐
│  INTEGERS & SIGN REASONING                                       │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│  Status: Fragile (42% confidence)                               │
│                                                                  │
│  📍 Grade Context: This skill is typically developed in         │
│     grades 5-6. Maya is working on strengthening this now.      │
│                                                                  │
│  💡 What This Means: Maya understands some concepts about       │
│     positive and negative numbers but makes consistent sign     │
│     errors. This is common and fixable with targeted practice.  │
│                                                                  │
│  🎯 The Gap: Specifically, Maya struggles with tracking signs   │
│     through multi-step operations.                              │
│                                                                  │
│  [See detailed misconceptions →]                                │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Misconception Explanations

**All formats available:** Parents choose their preference.

```
┌─────────────────────────────────────────────────────────────────┐
│  MISCONCEPTION: Sign Errors in Equations                        │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│  📝 TEXT EXPLANATION                                            │
│  Maya frequently loses track of positive and negative signs     │
│  when solving equations. For example, when subtracting a        │
│  negative number, she subtracts instead of adds.                │
│                                                                  │
│  📊 VISUAL EXAMPLE                                              │
│  [Diagram showing correct vs. Maya's approach]                  │
│                                                                  │
│  🎬 VIDEO EXPLAINER (1:30)                                      │
│  [Play button] "Understanding Sign Errors"                      │
│                                                                  │
│  [Switch to: Text | Visual | Video]                             │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Time Metrics Display

Show all time investment data:

```
┌─────────────────────────────────────────────────────────────────┐
│  TIME INVESTED                                                   │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│  This Month:                                                     │
│  ├── Total Practice Time: 8 hours 42 minutes                    │
│  ├── Sessions Completed: 24 / 30 days                           │
│  ├── Current Streak: 🔥 12 days                                 │
│  └── Efficiency: 2 clusters improved                            │
│                                                                  │
│  All Time:                                                       │
│  ├── Total Time: 34 hours                                       │
│  ├── Clusters Improved: 5                                       │
│  └── Diagnostics Completed: 3                                   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Historical Comparison

```
┌─────────────────────────────────────────────────────────────────┐
│  GROWTH OVER TIME                                                │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│  INTEGERS cluster:                                               │
│                                                                  │
│  Jan 3:  ████░░░░░░  38%  Fragile                               │
│  Jan 10: █████░░░░░  52%  Developing  ↑ 14%                     │
│  Jan 17: ███████░░░  67%  Developing  ↑ 15%                     │
│                                                                  │
│  📈 Trend: Strong improvement! On track to reach Strong         │
│     by end of month.                                            │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 14. Results Output

### JSON Structure

```javascript
{
  "session": {
    "id": "uuid",
    "student_id": "uuid",
    "started_at": "ISO8601",
    "completed_at": "ISO8601",
    "duration_ms": 840000,
    "completed": true,
    "partial": false,
    "path": "middle",
    "mode": "full_diagnostic"  // or "pre_test", "custom"
  },

  "clusters": [
    {
      "cluster_id": "EQUATIONS",
      "cluster_name": "Equations & Inverse Operations",
      "band": "7-8",
      "grade_range": "6-7",
      "label": "Fragile",  // Strong | Developing | Fragile
      "confidence": 0.42,
      "evidence_count": 3,
      "step_accuracy": {
        "step1": 0.33,
        "step2": 0.33,
        "step3": 0.67
      },
      "misconception_counts": {
        "add_instead_of_subtract": 2,
        "forgot_inverse": 1
      },
      "guessing_score": 45,
      "engagement_state": "Mixed",
      "breakpoint_prereq_cluster_id": "EXPRESSIONS"
    }
    // ... more clusters
  ],

  "backmap_paths": [
    {
      "from_cluster_id": "LINEAR_EQ",
      "path": ["LINEAR_EQ", "EQUATIONS", "EXPRESSIONS", "INTEGERS"],
      "breakpoint": "EXPRESSIONS",
      "reason": "Sign errors indicate integer reasoning gap"
    }
  ],

  "anxiety_indicators": {
    "detected": true,
    "right_to_wrong_rate": 0.23,
    "message": "Frequent answer changes from correct to incorrect may indicate test anxiety."
  },

  "burnout_indicators": {
    "detected": false,
    "sessions_excluded": 0
  },

  "time_on_task_recommendation": "Medium",

  "two_week_plan": [
    {
      "week": 1,
      "focus_clusters": ["INTEGERS", "EXPRESSIONS"],
      "daily_minutes": 15,
      "rationale": "Rebuild sign reasoning before returning to equations"
    },
    {
      "week": 2,
      "focus_clusters": ["EXPRESSIONS", "EQUATIONS"],
      "daily_minutes": 15,
      "rationale": "Bridge to equation solving once expressions are stable"
    }
  ],

  "parent_summary": {
    "headline": "Maya understands the goal of equation solving but makes consistent sign errors.",
    "root_cause": "The foundation issue is tracking positive and negative numbers through multi-step problems.",
    "grade_context": "These skills are typically developed in grades 5-6. Maya is working on strengthening them now.",
    "progress_note": "This is common and fixable with targeted practice.",
    "action": "We recommend 15 minutes of daily practice focused on integer reasoning and expressions for the next two weeks."
  },

  "student_summary": {
    "headline": "You're building strong math skills!",
    "current_focus": "Right now, you're working on getting better with positive and negative numbers.",
    "encouragement": "You've already shown you understand a lot - now let's make it even stronger!",
    "next_step": "Your next construction project: mastering how signs work in equations."
  }
}
```

### Cluster Labels

| Confidence | Label | Visual |
|------------|-------|--------|
| 0.80+ | **Strong** | 🟢 Green / Completed house section |
| 0.50-0.79 | **Developing** | 🟡 Yellow / Under construction |
| < 0.50 | **Fragile** | 🔴 Red / Needs foundation work |

---

## 15. Practice System

### Practice Item Selection

Items selected based on 2-week plan with **adaptive pacing**:

```javascript
function selectPracticeItems(student, session_target_minutes) {
  const plan = student.current_plan;
  const focusClusters = plan.focus_clusters;

  let items = [];

  // Progressive difficulty: easier → harder
  // Mixed bank: variations + repeats + new items
  for (const cluster of focusClusters) {
    const clusterItems = getItemsForCluster(cluster, {
      difficulty_progression: true,  // Start easier
      include_variations: true,      // Isomorphic items
      include_repeats: 0.2,          // 20% exact repeats
      include_new: 0.3               // 30% new items
    });
    items.push(...clusterItems);
  }

  // Interleave across clusters for variety
  return interleaveItems(items);
}
```

### Adaptive Pacing

Real-time difficulty adjustment during practice:

```javascript
function adjustDifficulty(currentDifficulty, recentAccuracy) {
  if (recentAccuracy > 0.85) {
    return Math.min(currentDifficulty + 1, MAX_DIFFICULTY);
  }
  if (recentAccuracy < 0.50) {
    return Math.max(currentDifficulty - 1, MIN_DIFFICULTY);
  }
  return currentDifficulty;
}
```

### Post-Practice Experience

**Celebration + Preview:**

```
┌─────────────────────────────────────────────────────────────────┐
│                     🎉 GREAT WORK!                               │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│  You practiced 12 items today!                                  │
│                                                                  │
│  🔥 Streak: 13 days!                                            │
│                                                                  │
│  📈 Progress: Integers cluster improving!                       │
│                                                                  │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│  Tomorrow's Focus:                                               │
│  More integer practice - you're getting close to Developing!    │
│                                                                  │
│  [Done for Today]                                               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Unlimited Practice Access

Students can practice as much as they want - no artificial daily limits.

### Burnout Detection

If engagement drops significantly:
1. Alert parent: "We noticed signs of fatigue."
2. Exclude burned-out sessions from confidence calculations
3. Do not count toward practice metrics

```javascript
function detectBurnout(session) {
  const signals = [
    session.accuracy < 0.3 && previousSessionAccuracy > 0.6,
    session.avgResponseTime < 2000, // Too fast = not trying
    session.idkUsage > 0.5
  ];

  if (signals.filter(s => s).length >= 2) {
    return {
      burnout: true,
      action: 'exclude_from_scoring',
      notify_parent: true
    };
  }
  return { burnout: false };
}
```

---

## 16. Item Bank Requirements

### Minimum Items per Cluster

- **MVP Launch:** 15+ items per cluster (for 6 clusters = 90+ items)
- **Full Launch:** 15+ items per cluster (for 12 clusters = 180+ items)

### Item Variation Requirements

Items must vary by:
- **Representation** (numeric, visual, word problem)
- **Surface structure** (different numbers, contexts)
- **Difficulty** (easy, medium, hard)

### Item Format (Step 1/2/3 Contract)

Every item MUST follow this structure:

```javascript
{
  "item_id": "EQ_001",
  "cluster_id": "EQUATIONS",
  "difficulty": "medium",
  "representation": "symbolic",

  "stem": "Solve for x: 3x - 7 = 14",

  "step1": {
    "prompt": "What should you do first?",
    "options": [
      { "id": "A", "text": "Add 7 to both sides", "correct": true },
      { "id": "B", "text": "Subtract 7 from both sides", "correct": false, "misconception": "subtract_instead_of_add" },
      { "id": "C", "text": "Divide both sides by 3", "correct": false, "misconception": "skip_step" },
      { "id": "D", "text": "Multiply both sides by 3", "correct": false, "misconception": "wrong_inverse" }
    ]
  },

  "step2": {
    "prompt": "After the correct first step, what equation do you have?",
    "options": [
      { "id": "A", "text": "3x = 21", "correct": true },
      { "id": "B", "text": "3x = 7", "correct": false, "misconception": "arithmetic_error" },
      { "id": "C", "text": "x - 7 = 14", "correct": false, "misconception": "coefficient_error" },
      { "id": "D", "text": "3x = -21", "correct": false, "misconception": "sign_error" }
    ]
  },

  "step3": {
    "prompt": "What is the value of x?",
    "options": [
      { "id": "A", "text": "x = 7", "correct": true },
      { "id": "B", "text": "x = 21", "correct": false, "misconception": "forgot_divide" },
      { "id": "C", "text": "x = 3", "correct": false, "misconception": "arithmetic_error" },
      { "id": "D", "text": "x = -7", "correct": false, "misconception": "sign_error" }
    ]
  }
}
```

### Distractor Design (Wrong Answers)

**Primary + Filler + Data-Driven:**
- 2 options map to specific, known misconceptions
- 1 option is a plausible distractor
- Use real response data to identify which distractors actually indicate misconceptions over time

### AI-Assisted Item Creation

**Layered Review Pipeline:**

```
AI Generation → Auto Quality Checks → Human Expert Review → Pilot Test → Live with Monitoring
```

1. **AI Generation:** AI drafts items based on cluster definitions and item templates
2. **Auto Quality Checks:** Validate format, difficulty distribution, misconception coverage
3. **Human Expert Review:** Math educator reviews and approves/rejects
4. **Pilot Testing:** Items tested with real students; only promoted if performance data looks good
5. **Live with Monitoring:** Continuous monitoring; auto-flagged if error patterns are unusual

---

## 17. Time-on-Task Model

### Principle

Practice duration adapts to **diagnostic evidence**, not grade level.

### Recommendation Bands

| Band | Criteria | Daily Practice |
|------|----------|----------------|
| **Light** | Minor gaps; stable engagement | 5-10 min micro practice |
| **Medium** | Multiple fragile clusters OR foundational breakpoints | 10-20 min targeted rebuilding |
| **Intensive** | Deep prerequisite loss; repeated conceptual breaks | 20-35 min structured blocks |

### Assignment Logic

```javascript
function recommendTimeOnTask(results) {
  const fragileClusters = results.clusters.filter(c => c.label === 'Fragile');
  const hasFoundationalBreak = results.backmap_paths.some(p =>
    ['FRAC_NUMBERS', 'INTEGERS', 'PLACE_VALUE'].includes(p.breakpoint)
  );

  if (fragileClusters.length >= 4 || hasFoundationalBreak) {
    return 'Intensive';
  }

  if (fragileClusters.length >= 2) {
    return 'Medium';
  }

  return 'Light';
}
```

### Calendar Integration

Sync with Google/Apple Calendar to auto-adjust practice plans around busy days:

```javascript
function adjustPlanForCalendar(plan, calendar) {
  const busyDays = calendar.getBusyDays(plan.start_date, plan.end_date);

  return plan.days.map(day => {
    if (busyDays.includes(day.date)) {
      return { ...day, minutes: Math.max(5, day.minutes * 0.5), reason: 'busy_day' };
    }
    return day;
  });
}
```

---

## 18. Gamification & Engagement

### Philosophy

Gamification is **age-appropriate** and **skill-tied**:
- Elementary: More playful gamification
- Middle School: Balanced engagement features
- High School: Minimal, mature presentation
- **All levels:** Streak tracking for consistency

### Streak System (All Levels)

```javascript
{
  streak: {
    current: 12,
    longest: 28,
    last_practice_date: "2026-01-17",
    at_risk: false  // True if might break tomorrow
  }
}
```

### Achievement System (Elementary/Middle)

Badges tied to skill improvement:

| Badge | Criteria | Message |
|-------|----------|---------|
| 🏗️ Foundation Builder | Complete first Foundation cluster | "You laid the foundation!" |
| 🔨 Wall Raiser | Improve a cluster from Fragile to Developing | "Building up!" |
| 🏠 Room Complete | Reach Strong in any cluster | "Room complete!" |
| 🔥 Week Warrior | 7-day streak | "One week strong!" |
| 📈 Growth Spurt | Improve 2+ clusters in one month | "Major progress!" |

### Parent Reward Integration

Notify parents of achievements so THEY can reward:

```
Push notification to parent:
"🎉 Maya just earned 'Wall Raiser' badge by improving her Integers score! Consider celebrating this milestone."
```

### Growth Celebration (All Levels)

When significant improvement detected:
1. **Visual celebration:** Animations, confetti (age-appropriate)
2. **Clear messaging:** "You improved!"
3. **Parent notification:** Shareable moment
4. **Milestone markers:** Fragile → Developing, Developing → Strong

---

## 19. Accommodation & Accessibility

### Accommodation Profiles

Parents select from preset profiles that adjust multiple settings:

| Profile | Adjustments |
|---------|-------------|
| **Standard** | Default settings |
| **Extended Time** | No speed-based guessing detection; longer IDK delay |
| **Dyslexia Support** | Larger fonts; high contrast; text-to-speech stems; simplified layouts |
| **ADHD Support** | Reduced visual clutter; progress chunking; more frequent breaks; shorter sessions |
| **Visual Impairment** | Screen reader compatible; high contrast; keyboard navigation |
| **Motor Impairment** | Larger touch targets; keyboard-only navigation; extended click timeouts |

```javascript
const accommodationProfiles = {
  'dyslexia': {
    font_size: 'large',
    font_family: 'OpenDyslexic',
    high_contrast: true,
    text_to_speech: true,
    reduce_visual_complexity: true,
    guessing_time_threshold_multiplier: 2.0
  },
  'adhd': {
    session_max_minutes: 10,
    break_frequency: 'every_5_items',
    reduce_visual_clutter: true,
    progress_chunking: true,
    celebration_frequency: 'high'
  },
  // ... more profiles
};
```

### Universal Design Principles

Build flexibility for all learners by default:
- Adjustable font sizes
- Color schemes that work for color blindness
- Keyboard navigation throughout
- Screen reader semantic markup

### i18n Framework

Build with internationalization from day 1:
- All strings externalized
- RTL layout support
- Number/date formatting by locale
- Launch in English, add Spanish and other languages over time

---

## 20. Collaboration & Sharing

### Collaboration Suite

Full multi-user access with permission levels:

| Role | Permissions |
|------|-------------|
| **Parent (Owner)** | Full access: view, edit, configure, manage collaborators |
| **Parent (Co-Owner)** | Full access except billing |
| **Tutor** | View data, assign practice, add notes; cannot change settings |
| **Teacher** | View-only access to results and progress |
| **Family Member** | View-only access |

### Invite Flow

```
Parent → Invite → Email sent → Recipient creates account → Access granted
```

Invitations are revocable at any time.

### Data Export

**All formats available:**

| Format | Use Case |
|--------|----------|
| **PDF Report** | Print and share with school/tutor |
| **CSV/JSON** | Data analysis, import to other tools |
| **Direct Share** | One-click share to email, Google Classroom |

### Sibling Privacy

- Default: **Fully separate** - each child is siloed
- Optional: **Homeschool comparison mode** for families who want sibling comparison

---

## 21. Notifications

### Parent-Configurable

Parents choose:
- **Channels:** Email, SMS (if mobile app), In-app push
- **Frequency:** Immediate, daily digest, weekly summary
- **Event types:** Which events trigger notifications

### Notification Events

| Event | Default | Description |
|-------|---------|-------------|
| Diagnostic Complete | Immediate | Results ready to review |
| Practice Complete | Daily digest | Child completed practice |
| Streak at Risk | Immediate | Streak might break tomorrow |
| Significant Improvement | Immediate | Child improved a cluster |
| Achievement Earned | Immediate | Badge or milestone reached |
| Inactivity Warning | After 2 weeks | No practice in 14 days |
| Re-diagnostic Recommended | Immediate | Practice data suggests change |

### Engagement Follow-Up

Based on parent settings; system respects preferences.

---

## 22. Data Model

### Entity Relationship Diagram

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│   Parent    │───────│   Student   │───────│   Session   │
└─────────────┘  1:N  └─────────────┘  1:N  └─────────────┘
      │                     │                      │
      │ N:N                 │                      │ 1:N
      ▼                     ▼                      ▼
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│ Collaborator│       │Accommodation│       │  Response   │
└─────────────┘       └─────────────┘       └─────────────┘
                                                   │
                                                   │ N:1
                                                   ▼
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│   Cluster   │───────│ClusterResult│       │    Item     │
└─────────────┘  1:N  └─────────────┘       └─────────────┘
      │                                            │
      │ N:N                                        │ 1:N
      ▼                                            ▼
┌─────────────┐                             ┌─────────────┐
│ Prerequisite│                             │   Option    │
└─────────────┘                             └─────────────┘
```

### Database Schema

```sql
-- Users & Accounts
CREATE TABLE parents (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  notification_preferences JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE students (
  id UUID PRIMARY KEY,
  parent_id UUID REFERENCES parents(id),
  name VARCHAR(255) NOT NULL,
  grade_level INT,
  accommodation_profile VARCHAR(50) DEFAULT 'standard',
  ui_preferences JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE collaborators (
  id UUID PRIMARY KEY,
  student_id UUID REFERENCES students(id),
  email VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL,  -- 'tutor', 'teacher', 'family'
  permissions JSONB NOT NULL,
  invited_at TIMESTAMP DEFAULT NOW(),
  accepted_at TIMESTAMP
);

-- Content
CREATE TABLE clusters (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  band VARCHAR(10) NOT NULL,  -- '4-6', '7-8', 'HS'
  grade_range VARCHAR(20),
  importance_weight FLOAT DEFAULT 1.0,
  house_metaphor VARCHAR(100)  -- 'foundation', 'walls', 'roof'
);

CREATE TABLE cluster_prerequisites (
  cluster_id VARCHAR(50) REFERENCES clusters(id),
  prerequisite_id VARCHAR(50) REFERENCES clusters(id),
  PRIMARY KEY (cluster_id, prerequisite_id)
);

CREATE TABLE items (
  id VARCHAR(50) PRIMARY KEY,
  cluster_id VARCHAR(50) REFERENCES clusters(id),
  difficulty VARCHAR(20) NOT NULL,
  representation VARCHAR(50),
  stem TEXT NOT NULL,
  step1_prompt TEXT NOT NULL,
  step1_options JSONB NOT NULL,
  step2_prompt TEXT NOT NULL,
  step2_options JSONB NOT NULL,
  step3_prompt TEXT NOT NULL,
  step3_options JSONB NOT NULL,
  status VARCHAR(20) DEFAULT 'draft',  -- 'draft', 'review', 'pilot', 'live'
  created_at TIMESTAMP DEFAULT NOW()
);

-- Sessions & Responses
CREATE TABLE sessions (
  id UUID PRIMARY KEY,
  student_id UUID REFERENCES students(id),
  session_type VARCHAR(20) NOT NULL,  -- 'diagnostic', 'practice', 'pre_test'
  path VARCHAR(20),  -- 'elementary', 'middle', 'hs'
  started_at TIMESTAMP NOT NULL,
  completed_at TIMESTAMP,
  duration_ms INT,
  completed BOOLEAN DEFAULT FALSE,
  partial BOOLEAN DEFAULT FALSE,
  burnout_detected BOOLEAN DEFAULT FALSE,
  results JSONB
);

CREATE TABLE responses (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES sessions(id),
  item_id VARCHAR(50) REFERENCES items(id),
  cluster_id VARCHAR(50) REFERENCES clusters(id),
  step1_selected VARCHAR(1),
  step1_correct BOOLEAN,
  step2_selected VARCHAR(1),
  step2_correct BOOLEAN,
  step3_selected VARCHAR(1),
  step3_correct BOOLEAN,
  time_to_first_action_ms INT,
  time_step1_ms INT,
  time_step2_ms INT,
  time_step3_ms INT,
  answer_changes JSONB,
  confidence_self_report VARCHAR(10),
  paper_photo_url TEXT,
  paper_photo_analysis JSONB,
  misconception_tags JSONB,
  guessing_score INT,
  excluded_from_scoring BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE cluster_results (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES sessions(id),
  cluster_id VARCHAR(50) REFERENCES clusters(id),
  confidence FLOAT,
  label VARCHAR(20),
  evidence_count INT,
  step1_accuracy FLOAT,
  step2_accuracy FLOAT,
  step3_accuracy FLOAT,
  guessing_score INT,
  engagement_state VARCHAR(20),
  misconception_counts JSONB,
  anxiety_indicators JSONB
);

-- Progress & Plans
CREATE TABLE learning_plans (
  id UUID PRIMARY KEY,
  student_id UUID REFERENCES students(id),
  session_id UUID REFERENCES sessions(id),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  time_on_task_band VARCHAR(20),
  plan_data JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE streaks (
  student_id UUID PRIMARY KEY REFERENCES students(id),
  current_streak INT DEFAULT 0,
  longest_streak INT DEFAULT 0,
  last_practice_date DATE
);

CREATE TABLE achievements (
  id UUID PRIMARY KEY,
  student_id UUID REFERENCES students(id),
  badge_id VARCHAR(50) NOT NULL,
  earned_at TIMESTAMP DEFAULT NOW()
);

-- Subscriptions
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY,
  parent_id UUID REFERENCES parents(id),
  tier VARCHAR(20) NOT NULL,  -- 'diagnostic', 'family_core', 'family_plus'
  status VARCHAR(20) NOT NULL,
  started_at TIMESTAMP,
  expires_at TIMESTAMP,
  export_file_url TEXT  -- For lapsed subscriptions
);
```

---

## 23. User Flows

### Flow 1: Parent Onboarding

```
1. Parent visits landing page
2. Selects pricing tier (or starts with one-time diagnostic)
3. Creates account (email + password)
4. Takes optional "Math Comfort Quiz" (5 min)
5. Adds student profile(s)
   - Name
   - Current grade level
   - Accommodation profile (if needed)
6. Receives link to share with student
7. Dashboard shows "No diagnostic completed yet"
```

### Flow 2: Student Takes First Diagnostic

```
1. Student opens diagnostic link
2. ONBOARDING SEQUENCE:
   a. Tutorial item with guided walkthrough
   b. Video intro (60-90 sec) explaining format
   c. Warm-up set (3-5 easy unscored items)
3. System determines path based on grade level
4. Student completes diagnostic (12-20 minutes)
   - For each item:
     - See problem stem
     - Answer Step 1 (card reveals)
     - Answer Step 2 (card reveals)
     - Answer Step 3 (card reveals)
     - Can go back and change any step
     - Optional: Post-item confidence reflection
     - Optional: Upload paper work photo
5. System builds results
6. Student sees encouraging results (house metaphor)
7. Parent receives notification
```

### Flow 3: Parent Reviews Results

```
1. Parent logs in to dashboard
2. Selects student
3. Views diagnostic results:
   - House-building visualization
   - Parent-friendly summary (headline + action)
   - Grade-level context (encouraging framing)
   - Misconception explanations (text/visual/video)
   - 2-week plan
4. Parent can drill down into:
   - Specific cluster details
   - Individual items (optional)
   - Anxiety/engagement indicators
5. Parent can export or share results
```

### Flow 4: Student Daily Practice

```
1. Student opens practice link
2. System serves items based on 2-week plan
   - Adaptive pacing (easier if struggling)
   - Mixed item types
3. Student completes practice (variable length)
4. Post-practice: Celebration + tomorrow's preview
5. Progress syncs to parent dashboard
6. Streak updates
7. Parent notified (based on preferences)
```

### Flow 5: Collaborator Access

```
1. Parent invites collaborator (email)
2. Collaborator receives invitation
3. Collaborator creates account (or logs in)
4. Collaborator accesses student data based on role permissions
5. Tutor can: view data, assign practice, add notes
6. Teacher can: view data only
```

### Flow 6: Subscription Lapse

```
1. Subscription expires
2. 30-day grace period with full access
3. After grace period:
   - Generate exportable data file
   - Parent can download file for retention
   - Access becomes read-only (history viewable)
   - If resubscribed: upload file to restore full data
```

---

## 24. Technical Architecture

### Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 14 (React) |
| **Styling** | Tailwind CSS |
| **Backend** | Next.js API Routes |
| **Database** | PostgreSQL |
| **ORM** | Prisma |
| **Auth** | NextAuth.js or Clerk |
| **File Storage** | AWS S3 (for paper photos) |
| **AI/ML** | OpenAI API (for paper analysis, item generation) |
| **Analytics** | PostHog (product), custom (educational) |
| **Calendar** | Google Calendar API, Apple Calendar API |
| **Email** | SendGrid or Resend |
| **Hosting** | Vercel |

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                 │
│                        (Next.js)                                │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Parent     │  │   Student    │  │   Shared     │          │
│  │  Dashboard   │  │  Diagnostic  │  │  Components  │          │
│  │              │  │  & Practice  │  │  (Math KB,   │          │
│  │              │  │              │  │   House Viz) │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                  │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           │ API Calls
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                      API LAYER                                   │
│                   (Next.js API Routes)                          │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │    Auth      │  │  Diagnostic  │  │   Results    │          │
│  │   Routes     │  │   Engine     │  │   Builder    │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Practice   │  │  AI Services │  │ Notification │          │
│  │   Engine     │  │  (Analysis)  │  │   Service    │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                  │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           │ Prisma ORM
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                       DATABASE                                   │
│                     (PostgreSQL)                                │
│                                                                  │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│  │  Users   │ │ Content  │ │ Sessions │ │ Results  │           │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘           │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

                    EXTERNAL SERVICES
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│ OpenAI   │ │   S3     │ │ SendGrid │ │ Calendar │
│   API    │ │ (Photos) │ │ (Email)  │ │   APIs   │
└──────────┘ └──────────┘ └──────────┘ └──────────┘
```

### Error Handling & Resilience

**Maximum resilience for diagnostic sessions:**
1. **Auto-save:** Every answer auto-saved immediately
2. **Checkpoints:** Progress preserved at item boundaries
3. **Offline mode:** Graceful degradation, sync when connected
4. **Resume:** Pick up at cluster level on reconnection

---

## 25. Pricing & Monetization

### Tiered Structure

| Tier | Price | Includes |
|------|-------|----------|
| **Diagnostic Access** | $29-39 one-time | Full adaptive diagnostic, skill cluster map, time-on-task recommendation, no ongoing practice |
| **Family Core** | $20-25/month | Up to 2 children, unlimited diagnostics, daily practice plans, progress tracking, parent dashboard |
| **Family Plus** | $35-45/month | Unlimited children, HS dual-track mode, course-specific diagnostics, deeper reporting, priority feature access |

### High School Dual-Track Mode

Included in Family Plus:
- **Course-specific diagnostics:** Aligned to Algebra I, Geometry, Algebra II, Pre-Calc
- **Remediation + Current:** Parallel paths for fixing gaps AND keeping up with coursework
- **College prep focus:** Additional SAT/ACT math readiness clusters

### Subscription Management

- Annual discount available (2 months free)
- 30-day grace period after lapse
- Exportable data file for lapsed accounts
- Re-import on resubscription

---

## 26. Analytics & Metrics

### North Star Metrics (Track All)

| Metric | Description | Target |
|--------|-------------|--------|
| **Active Students** | Monthly active students completing practice | Growth indicator |
| **Improvement Rate** | % of students improving ≥1 cluster within 30 days | >60% |
| **Parent Satisfaction** | NPS score from parents | >50 |
| **Revenue Per Family** | Monthly revenue per active family | Sustainability |

### Internal Analytics (Full Data Science)

1. **Basic Metrics:** Session counts, completion rates, time on platform
2. **Item Performance:** Error rates, misconception frequency, difficulty validation
3. **Predictive Signals:** Early behaviors → engagement prediction, churn risk
4. **Cohort Analysis:** Compare outcomes by entry path, accommodation profile, etc.
5. **A/B Testing Framework:** Test UI variations, item presentations, messaging
6. **ML Training Data:** Collect data for improving guessing detection, item generation

### Educational Analytics

Track cluster-level patterns across all students to:
- Identify universally difficult items
- Discover new misconception patterns
- Validate item quality
- Improve the prerequisite graph

---

## 27. Compliance & Security

### COPPA Compliance (Required)

- Verifiable parental consent for children under 13
- Minimal data collection from children
- No behavioral advertising to children
- Clear privacy policy in plain language
- Data deletion upon request

### FERPA Ready (Future B2B)

- Build with educational record protections in mind
- Data ownership model clear
- Audit trails for data access
- School/district data agreements ready

### Security Measures

- HTTPS everywhere
- Password hashing (bcrypt)
- Session management
- Rate limiting
- SQL injection prevention (Prisma)
- XSS prevention (React)
- CSRF protection
- Regular security audits

### Data Retention

- Active accounts: indefinite retention
- Lapsed accounts: 2 years, then archive
- Deleted accounts: 30-day grace, then permanent deletion
- Exportable data available before deletion

---

## 28. Go-to-Market Strategy

### Launch Strategy: Pilot Program

1. **Recruit 50-100 pilot families** through:
   - Math educator networks
   - Homeschool communities
   - Local parent groups

2. **Free pilot period:** 8-12 weeks

3. **Gather:**
   - Usage data
   - Improvement metrics
   - Testimonials
   - Case studies
   - Feedback for iteration

4. **Iterate** based on pilot learnings

5. **Public launch** with:
   - Proven results
   - Parent testimonials
   - Case studies
   - Refined messaging

### Future Expansion

- **B2B:** School/district licensing (FERPA compliant)
- **International:** Spanish localization, other markets
- **Mobile:** Full companion app launch

---

## 29. Build Phases

### Phase 1: Foundation (Week 1-2)

**Goal:** Basic infrastructure and auth

- [ ] Project setup (Next.js, Tailwind, Prisma)
- [ ] Database schema creation
- [ ] Parent authentication (signup, login, logout)
- [ ] Student profile management (CRUD)
- [ ] Basic dashboard shell
- [ ] i18n framework setup

**Deliverable:** Parent can create account and add students

---

### Phase 2: Diagnostic Engine (Week 3-4)

**Goal:** Core diagnostic functionality

- [ ] Cluster and item data models
- [ ] Seed initial item bank (15 items per cluster, 6 clusters = 90 items)
- [ ] Diagnostic session flow
- [ ] Step 1/2/3 item UI component (card reveal)
- [ ] Math keyboard component
- [ ] Response recording with timing
- [ ] Basic confidence calculation
- [ ] Student onboarding (tutorial, video, warm-up)

**Deliverable:** Student can complete a diagnostic session

---

### Phase 3: Scoring & Analysis (Week 5-6)

**Goal:** Intelligent results

- [ ] Guessing detection implementation
- [ ] Confidence scoring with step weights
- [ ] Backmap path calculation
- [ ] Time-on-task recommendation
- [ ] 2-week plan generation
- [ ] Results JSON builder
- [ ] Anxiety pattern detection
- [ ] Paper photo upload (basic)

**Deliverable:** System generates meaningful results

---

### Phase 4: Parent Dashboard (Week 7-8)

**Goal:** Parent-facing results display

- [ ] House-building visualization
- [ ] Results summary view
- [ ] Cluster detail views
- [ ] Misconception explanations (text, visual)
- [ ] Grade-level context messaging
- [ ] 2-week plan display
- [ ] Historical session comparison
- [ ] Time metrics display

**Deliverable:** Parent can understand their child's results

---

### Phase 5: Practice System (Week 9-10)

**Goal:** Daily practice functionality

- [ ] Practice session flow
- [ ] Item selection based on plan
- [ ] Adaptive pacing
- [ ] Progress tracking
- [ ] Streak system
- [ ] Post-practice celebration + preview
- [ ] Calendar integration
- [ ] Parent notifications

**Deliverable:** Students can do daily practice

---

### Phase 6: Engagement & Polish (Week 11-12)

**Goal:** Production ready

- [ ] Gamification system (badges, achievements)
- [ ] Accommodation profiles
- [ ] Collaboration suite (invite, roles)
- [ ] Data export (PDF, CSV, JSON)
- [ ] Error handling and edge cases
- [ ] Loading states and animations
- [ ] Mobile responsiveness
- [ ] Self-service support (FAQs, docs)

**Deliverable:** Production-ready MVP for pilot

---

### Phase 7: Advanced Features (Post-MVP)

- [ ] Video misconception explainers
- [ ] AI paper photo analysis
- [ ] AI-assisted item generation
- [ ] HS dual-track mode
- [ ] Pre-test diagnostic mode
- [ ] Custom cluster sets
- [ ] Advanced analytics
- [ ] B2B school features

---

## 30. Appendices

### Appendix A: Misconception Tags

| Tag | Description | Indicates Gap In |
|-----|-------------|------------------|
| `add_instead_of_subtract` | Added when should subtract | Inverse operations |
| `subtract_instead_of_add` | Subtracted when should add | Inverse operations |
| `sign_error` | Lost track of positive/negative | Integer reasoning |
| `forgot_inverse` | Didn't undo operation | Equation structure |
| `skip_step` | Jumped ahead in procedure | Multi-step reasoning |
| `wrong_inverse` | Used wrong inverse operation | Operation understanding |
| `arithmetic_error` | Basic computation mistake | Fluency |
| `coefficient_error` | Mishandled coefficient | Expression structure |
| `fraction_add_denominators` | Added denominators | Fraction concepts |
| `fraction_cross_multiply_wrong` | Misapplied cross multiply | Proportion reasoning |

### Appendix B: Parent-Friendly Language

#### Cluster Descriptions for Parents

| Cluster | Parent-Friendly Description |
|---------|----------------------------|
| Place Value | Understanding what each digit in a number means |
| Fractions as Numbers | Seeing fractions as actual amounts, not just symbols |
| Fraction Operations | Adding, subtracting, multiplying, and dividing fractions |
| Ratios & Proportions | Understanding "per" relationships (miles per hour, price per item) |
| Integer & Sign | Working with positive and negative numbers |
| Expressions & Structure | Simplifying math expressions and seeing patterns |
| Equations & Inverse | Solving for unknowns by "undoing" operations |
| Linear Relationships | Understanding how things change at a constant rate |
| Functions | Connecting inputs to outputs in predictable ways |

#### Result Label Explanations

| Label | Parent Explanation |
|-------|-------------------|
| **Strong** | Your child demonstrates solid understanding and consistent reasoning |
| **Developing** | Your child understands the basics but makes occasional errors |
| **Fragile** | Your child needs more support building this skill |

### Appendix C: Curriculum Mappings

The platform provides mapping overlays for:
- Common Core State Standards
- State-specific standards (configurable)
- Standardized test domains (SBAC, state tests)
- SAT/ACT math domains

```javascript
const curriculumMappings = {
  'FRAC_NUMBERS': {
    common_core: ['4.NF.A.1', '4.NF.A.2', '5.NF.B.3'],
    sat_domain: 'Problem Solving and Data Analysis',
    act_domain: 'Number and Quantity'
  },
  // ... more mappings
};
```

### Appendix D: Gaming Detection & Response

If gaming is suspected (intentionally failing to get easier work):

```javascript
function handleGamingDetection(student, evidence) {
  // Direct conversation prompt
  return {
    message: "We noticed some unusual patterns in your recent diagnostic. Sometimes students feel overwhelmed and that's okay! Would you like to:",
    options: [
      "Retake with a fresh start",
      "Continue with current results",
      "Talk to a parent first"
    ]
  };
}
```

### Appendix E: Above-Level Student Support

For students performing significantly above expected level:

1. **Celebrate briefly:** Acknowledge strength
2. **Challenge mode:** Offer optional advanced clusters
3. **Enrichment path:** Recommend external resources
4. **Maintain rigor:** Always room to grow; test advanced concepts

---

*End of Specification*

**Version History:**
- v1.0 (Jan 2026): Initial specification
- v2.0 (Jan 2026): Comprehensive update after stakeholder interview

