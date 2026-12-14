# Day 28: test record



**Browser/version:** Microsoft Edge 159.0.0.0

**Date:** 12/9/26

**Page/path tested:** Day-28/index.html — tested at 320px and 1280px.

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Object inspection: three records use title/topic strings and numeric minutes. | tested,passed | passed |
| Initial display: exactly three rows, each with title, topic, and labeled duration. | tested,passed | passed |
| Property read: index `0` object and its `.title` value are distinguished in notes. | tested,passed | passed |
| Repeat render: still three rows, no stale/duplicate rows. | tested,passed | passed |
| Render empty array: zero rows and an accurate zero status. | tested,passed | passed |
| Restore full array: initial three rows return. | tested,passed | passed |
| 320 px and 1280 px: all properties readable without horizontal scrolling. | tested,passed | passed |
| Console through normal/empty/repeat checks: no unexpected JavaScript errors. | tested,passed | passed |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.
No issues found, the initial display showed exactly three activities with their title, topic, and duration.