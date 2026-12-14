# Day 27: test record



**Browser/version:** Microsoft Edge 159.0.0.0

**Date:** 12/9/26

**Page/path tested:** Day 27 – index.html (tested at 320px and 1280px).

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Before push: array has exactly three own fictional title strings. | tested, did initially, then disappeared |  tested |
| Index `0`: first title and starting length are observed and recorded. |  tested, good| tested, good |
| After one push: source array has four titles; observed length is four. | tested, did initially, then disappeared
| Initial render: four rows match the array titles and count. | tested, did initially, then disappeared | tested |
| Call renderTitles again with same array: still four rows, no duplicates or source growth. | tested | tested |
| 320 px and 1280 px: readable list/status without horizontal scrolling. | tested,good | tested, good |
| Console through load/repeat render: no unexpected JavaScript errors. | tested,good |  tested, good |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.
My list disappeared somehow and I'm not sure how or when.I have tried to repair.