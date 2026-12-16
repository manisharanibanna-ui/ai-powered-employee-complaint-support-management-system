# User Acceptance Testing — Recorded Results

**Source:** BA08 Day 16 – Subtopic 2, Activity 2 and Subtopic 4, Activities 2–3; carried forward in BA10 Day 18.  
**System under test:** complaint-management prototype used in the BA08 activity.

## 1. Test preparation

The BA08 activity prepared 10 business-readable UAT scripts (BR-UAT-01 to BR-UAT-10) covering complaint submission, incomplete input, unique ID generation, classification, assignment, queue review, investigation updates, information requests, response preparation and closure.

The UAT plan (scope, roles, entry/exit criteria, defect handling, severity guidance and sign-off) was prepared in the earlier BA08 Subtopic 2 activity and reused. The 10 scripts are planned coverage; they are not 10 executed tests.

## 2. Executed scenarios

Three selected scenarios had actual results recorded:

| Test ID | Scenario | Actual result | Status |
|---|---|---|---|
| BR-UAT-01 | Submit a complete complaint | Complaint CMP-1005 (Internet connection issue) was submitted successfully and appeared in My Complaints with Submitted status | Pass |
| BR-UAT-03 | Receive a unique complaint ID | Two separate submissions received CMP-1005 and CMP-1006; both were saved separately | Pass |
| BR-UAT-04 | Classify a complaint | CMP-1005 was opened, but the tested prototype workflow did not provide an option to select or update its category after submission | Blocked |

## 3. Execution summary

| Outcome | Count |
|---|---:|
| Pass | 2 |
| Blocked | 1 |
| **Total executed** | **3** |

The selected UAT set therefore recorded 2/3 passes (66.7%) and one blocked scenario. This percentage applies only to these three selected UAT scenarios; it is not an overall product-quality score, and it is not the count of dashboard complaints.

## 4. Identified issue and action

**Issue:** The category selection/update option was unavailable in the workflow tested during the recorded BA08 UAT.

**Business impact:** Customer Service could not verify or update the complaint category through that tested interface.

**Recommended action in the BA08 record:** provide an authorised category-selection/update feature, save and display the selected category in complaint details, then retest BR-UAT-04 after implementation.

The later integrated capstone report notes that the classification limitation was subsequently addressed in the prototype and manually checked in a later capstone activity. That later check does not change the historical BA08 execution record of 2 Pass and 1 Blocked.

## 5. Acceptance and limitations

- BA08 execution was completed and actual results were recorded for the three selected scenarios.
- Overall result: partially successful (2 Passed, 1 Blocked).
- Formal business acceptance was **not asserted**; sign-off remains the responsibility of the authorised business owner.
- The 10-script suite was prepared, but the source activity does not record all 10 as executed.
- These results are manual BA UAT evidence, separate from the ClearPath Vitest CI results and separate from the BA08 Playwright cross-functional exercise.
