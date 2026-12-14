# Day 30: test record

Review the existing Day 29 app. These are regression/workflow observations; Assignment 2 separately records the deployed mini-project checks.

**Browser/version:** Microsoft Edge 159.0.0.0

**Date:** 12/10/2026

**Page/path tested:** Day-29 index.html 

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Day 29 initial page: all three activities display with an accurate count. | tested, good | tested, good|
| Known match → no match → spaces reset: correct rows/status each time; no stale/duplicate rows. | tested, good| tested, good |
| Keyboard Enter: no reload; input focus remains usable. | tested, good | tested, good |
| Console through the regression sequence: no unexpected JavaScript errors. | tested, good | tested, good |
| Root landing links: exercise navigation and mini-project open; four daily links open correct pages. | tested, good | tested, good |
| GitHub review: intended source/notes are pushed; verified commit is identified in README. | tested, good | tested, good |
| Signed-out repository: root URL is public and current files are readable. | tested, good | tested, good |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.
No actual issue was found. I tested panda, currency, elephant, and a blank search. The results displayed correctly, including one match, multiple matches, no matches, and all activities. These checks gave me confidence that the search and rendering functions work as expected.