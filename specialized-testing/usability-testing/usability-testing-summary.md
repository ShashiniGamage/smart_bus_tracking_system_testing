# Usability Testing Summary

**System:** Smart Bus Tracking System  
**Environment:** Local setup, Chromium desktop (1366x900) and mobile emulation (390x844)  
**Method:** Test scenarios and test cases with manual test steps

## Results

| Item | Total | Pass | Fail | Partial | Not Tested |
|---|---|---|---|---|---|
| Test scenarios | 11 | 2 | 7 | 2 | 0 |
| Test cases | 31 | 18 | 9 | 2 | 2 |

## Bugs Reported

8 bugs cover the 9 failed test cases.

| Bug ID | Issue | Severity |
|---|---|---|
| UT-BUG-01 | Only 8-character passwords are accepted and the rule is not shown first | High |
| UT-BUG-02 | Very long name shows "Server error" during registration | Medium |
| UT-BUG-03 | No forgot password option on the login page | Medium |
| UT-BUG-04 | No help for a misspelt town name | Low |
| UT-BUG-05 | Bus with capacity 0 can be registered | High |
| UT-BUG-06 | Trip ends without confirmation | High |
| UT-BUG-08 | Admin cannot see route stops before approving | Medium |
| UT-BUG-09 | Mobile page scrolls sideways after selecting a bus | Medium |

## Recommendations

1. Accept passwords of 8 or more characters and show the rule on the form.
2. Reject a bus capacity of 0.
3. Ask for confirmation before ending a trip.
4. Add a password reset option.
5. Validate name length and show a clear message.
6. Show route stops to the admin before approval.
7. Fix the sideways scrolling on mobile.
8. Suggest town names when a search finds nothing.
