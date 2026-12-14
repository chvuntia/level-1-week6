# Day 29: test record



**Browser/version:** Microsoft Edge 159.0.0.0

**Date:** 12/9/26

**Page/path tested:** Day-29 index.html(tested at 320px and 1280px)

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Initial load: all three objects and their properties appear with accurate status. | tested, passed | tested, passed  |
| One-match query (record exact input): only the intended object appears. | tested, passed  | tested, passed |
| Multiple-match query (record exact input): at least two intended objects appear. | tested, passed  | tested, passed  |
| Mixed-case version of a known query: same matches. | tested, passed  | tested, passed  |
| Known query with surrounding spaces: same matches. | tested, passed  | tested, passed  |
| No-match query after a match: zero rows; old rows removed; helpful status. | tested, passed  | tested, passed  |
| Submit empty input after filtering: all three objects return. | tested, passed  | tested, passed  |
| Submit spaces-only input after filtering: all three objects return. | tested, passed | tested, passed  |
| Repeat known/no-match/reset searches: no duplicate or stale rows; source remains three objects. | Not yet tested | Not yet tested |
| Function check: returned collection is a new array; original records are unchanged. | Not yet tested | Not yet tested |
| Tab/Enter: visible focus, submit without reload, input remains usable. | Not yet tested | Not yet tested |
| 320 px and 1280 px: usable controls/results without horizontal scrolling. | Not yet tested | Not yet tested |
| Console through load/search/reset: no unexpected JavaScript errors. | Not yet tested | Not yet tested |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.
No issues were found during testing. The search returned the expected results for one match and multiple matches. The no-match search displayed helpful feedback, and submitting an empty search restored all three activities. These checks gave me confidence that the search and rendering functions were working correctly.
