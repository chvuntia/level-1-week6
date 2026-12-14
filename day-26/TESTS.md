# Day 26: test record



**Browser/version:** Microsoft Edge 159.0.0.0

**Date:** 12/6/2026

**Page/path tested:** day-26/index.html

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result | Actual observation | Result / repair /   retest |
| --- | --- | --- |
| Initial page: visible input label and instructions; no unexpected error. | tested. good |
| Submit empty input: helpful feedback, no page reload. | tested, it says-Please enter a nickname before submitting. |
| Submit only spaces: helpful feedback, no page reload. | tested-Please enter a nickname before submitting. |
| Submit `  Sky  `: greeting uses `Sky` without surrounding spaces. | tested-Hello, ' sky '! Welcome to our Chinese Currency Learning Activity! | tested-Hello, 'sky'! Welcome to our Chinese Currency Learning Activity! |
| Submit `<b>Sky</b>`: literal text appears; no HTML interpretation. | tested=Hello, `<b>Sky</b>`! Welcome to our Chinese Currency Learning Activity |
| Tab/Enter: focus is visible; Enter in the input submits and the input stays usable. | tested-Please enter a nickname before submitting.|
| 320 px and 1280 px: readable content and usable controls without horizontal scrolling. | tested-good |
| Console through load/submissions: no unexpected JavaScript errors. | tested-good  |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.
