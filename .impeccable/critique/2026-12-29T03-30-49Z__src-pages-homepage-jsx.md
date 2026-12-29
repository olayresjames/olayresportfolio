---
target: "Portfolio visual review: homepage and certificates"
total_score: 23
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 1
target_identity: "file:C:\\Users\\-USER-\\Downloads\\olayresportfolio\\src\\pages\\HomePage.jsx"
target_fingerprint: "sha256:dc3c06d8f44433399f19aac552834d03141dd1c3bbb4412cb25f95f4dab89815"
target_path: "C:\\Users\\-USER-\\Downloads\\olayresportfolio\\src\\pages\\HomePage.jsx"
timestamp: 2026-12-29T03-30-49Z
slug: src-pages-homepage-jsx
---
# Visual critique: portfolio homepage and certificates

**Scope:** Home hero, project entry point, six-card certificate preview, and full certificates page. Reviewed the 1440px desktop and 390px mobile screenshots, source styles, and the Impeccable detector.

## Design Health Score

| # | Heuristic | Score | Key issue |
|---|---|---:|---|
| 1 | Visibility of System Status | 3/4 | Certificate cards signal that they open; feedback after opening was not a focus of this visual review. |
| 2 | Match System / Real World | 3/4 | Internship and education details are clear, but the 486-hour fact is repeated. |
| 3 | User Control and Freedom | 3/4 | Navigation and certificate links provide clear exits between sections. |
| 4 | Consistency and Standards | 3/4 | The editorial mono style is consistent; both PNP cards share the same PN mark. |
| 5 | Error Prevention | 3/4 | Static portfolio actions are low risk; the shipped-project count could set the wrong expectation. |
| 6 | Recognition Rather Than Recall | 3/4 | Section labels and the all-nine link are visible; card faces need stronger issuer and credential distinctions. |
| 7 | Flexibility and Efficiency | n/a | Not a workflow-heavy surface. |
| 8 | Aesthetic and Minimalist Design | 2/4 | Six same-weight tiles repeat, and the mobile certificate list becomes long. |
| 9 | Error Recovery | 3/4 | Section-level navigation gives users a straightforward way back. |
| 10 | Help and Documentation | n/a | Not applicable to a portfolio showcase. |
| **Total** | | **23/32** | **Good (72%)** |

## Design Specificity Verdict

The portfolio feels authored: the halftone portrait, dark technical palette, and editorial typography give it a recognizable identity. The projects reinforce that character. The certificate preview is the least specific part: identical tile treatment and repeated PN initials make distinct credentials look interchangeable.

**Deterministic scan:** Impeccable returned 0 findings for `HomePage.jsx`, `Hero.jsx`, and `ContentSections.jsx`. No automated findings to add or mark as false positives.

## Overall Impression

The desktop first impression is confident and clearly technical. The biggest opportunity is to preserve that clarity on a phone and give the credentials a deliberate ranking. The 390px screenshot shows right-edge clipping in hero copy and the stats row, which needs attention before polishing card decoration.

**Cognitive load:** Five hero/profile actions plus stats are still scannable on desktop. The six certificate tiles are repetitive at desktop and form a long single-column sequence on a phone.

**Emotional journey:** The hero quickly establishes a professional identity and leads naturally into projects. The credential section then flattens the story by presenting internship, foundation, award, and course certificates with nearly equal visual weight.

## What’s Working

- The halftone portrait and high-contrast dark styling make the first screen memorable and coherent.
- The hero leads into project work quickly, supporting a recruiter who wants evidence of practical skills.
- “All 9 certificates” makes the size of the full collection clear without adding another dense grid to the homepage.

## Priority Issues

### [P1] Hero content clips at 390px

**Why it matters:** The mobile screenshot cuts off portions of hero text and the stats row at the right edge, making the first impression look unfinished and potentially hiding information.

**Fix:** Allow long copy and stat labels to wrap within the viewport; remove any min-width or fixed-width behavior that forces horizontal overflow. Check at 390px and 320px after adjusting.

**Suggested command:** `/impeccable harden`

### [P2] The internship hours and PLV context repeat in the hero

**Why it matters:** The paragraph and affiliation line both mention the 486-hour OJT, while PLV appears in both education references. This adds weight without adding new information and conflicts with the preference to show the 486-hour figure once.

**Fix:** Keep the 486 hours in the main internship sentence. Make the affiliation line shorter, such as “Full-stack Developer · Internship completed Dec 2026,” and state PLV education once.

**Suggested command:** `/impeccable clarify`

### [P2] “Projects shipped” may overstate the project count

**Why it matters:** The number is derived from the full project array, which includes a project marked “Current Build.” Visitors may read 13 as 13 finished deployments.

**Fix:** Rename it to “Projects featured” or calculate the count from items explicitly marked complete/shipped.

**Suggested command:** `/impeccable clarify`

### [P2] Six certificate tiles have no hierarchy or individual identity

**Why it matters:** The desktop cards look like a uniform list, while the phone view stacks all six in one long column. Shared initials and similar dark card faces make it harder to spot the most relevant credentials.

**Fix:** Keep six previews to meet the requested coverage, but split them into three lead credentials and three compact supporting cards. Use small certificate crops or distinct issuer marks plus short type labels. Keep “All 9 certificates” as the quiet final link.

**Suggested command:** `/impeccable layout`

## Persona Red Flags

- **Jordan, first-time recruiter:** The hero makes the role direction clear, but repeated hours/education details take space from a concise proof point. The six equal-weight certificates do not immediately identify the strongest credentials.
- **Casey, mobile visitor:** The 390px view shows right-edge clipping in the hero and stats. The one-column certificate section also requires a long scroll to compare credentials.
- **Riley, detail-oriented visitor:** “Projects shipped” uses the total project count, although at least one listed project is still marked as a current build; the label may promise more finished work than the data supports.

## Minor Observations

- Both PNP credentials use the same “PN” mark; a completion or appreciation label would distinguish them at a glance.
- The full certificate page’s staggered deck is memorable, but overlapping cards make the five freeCodeCamp credentials harder to compare quickly.
- The cards currently communicate title, issuer, and date before the actual certificate image. A small preview crop could help visitors recognize the credential sooner.

## Questions to Consider

- Should the homepage lead with internship completion, Linux Foundation, and AppBuildersPH, then show three supporting credentials in a quieter row?
- Is every item in the 13-project count shipped, or should the stat say “Projects featured”?
