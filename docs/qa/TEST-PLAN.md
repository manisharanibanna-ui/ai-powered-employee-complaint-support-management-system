# Quality Assurance Plan — ClearPath

## Purpose
Define the QA scope for the ClearPath Complaint Management Portal and distinguish tests belonging to this application from supporting QA coursework performed in separate repositories.

## In-scope application areas
1. Complaint form validation and submission.
2. Complaint list and detail visibility.
3. Status display and dashboard sample counts.
4. Staff category suggestion, review and category override.
5. Response draft editing and save behaviour.
6. Regression checks for complaint record handling and route matching.

## Existing automated unit tests
The current repository contains two Vitest test files:
- `src/test/complaints.test.ts`: 11 tests covering complaint validation/data behaviour, category suggestion, review and response-draft behaviour.
- `src/test/app-routing.test.tsx`: 2 route-matching tests.

The latest recorded ClearPath CI run passed all **13 tests across 2 files**. See [CI-RESULTS.md](CI-RESULTS.md) and the [GitHub Actions run](https://github.com/manisharanibanna-ui/ai-powered-employee-complaint-support-management-system/actions/runs/49814847910).

## Manual functional scenarios — planned scope
| ID | Scenario | Expected result |
|---|---|---|
| CP-01 | Submit a valid complaint | Complaint is created and appears in the list |
| CP-02 | Submit with required fields missing | Validation prevents an invalid submission |
| CP-03 | Open a complaint from the list | Correct complaint details are displayed |
| CP-04 | Review complaint status | Status is visible and uses supported labels |
| CP-05 | Compare dashboard counts with synthetic records | Counts match the displayed sample data |
| CP-06 | Review a suggested category | Suggestion and its demonstration confidence are visible |
| CP-07 | Review a low-confidence suggestion | Staff review is required before proceeding |
| CP-08 | Override a suggested category | Staff-selected category is saved where implemented |
| CP-09 | Edit and save a response draft | Edited draft is saved for review |
| CP-10 | Check response delivery state | Draft remains “Not sent”; no message is sent automatically |

These are planned manual scenarios in this QA plan. Do not mark them passed unless an execution record and evidence exist. The separate BA08 manual UAT record is [UAT-RESULTS.md](../ba/UAT-RESULTS.md); it records three selected scenarios (2 Pass, 1 Blocked) from the earlier BA activity and is not a substitute for executing all CP scenarios against the current build.

## Separate supporting QA coursework — not ClearPath test results
- Playwright cross-functional pairing was completed in its own BA08 exercise context.
- API and regression work was completed in the separate Employee Support Ticket App.
- Promptfoo functional, RAG/agent and security evaluation results (30/30 in the final exercise) belong to the separate QA LLM evaluation/red-team coursework project.
- The Day 17 red-team work identified a system-prompt override issue in that separate exercise; it must not be represented as a ClearPath defect or as a ClearPath security pass.

## Execution commands
```bash
bun run test
bun run lint
bun run build
```

## Exit criteria
- All required ClearPath tests for the agreed scope are executed and results recorded.
- No unresolved critical/high defects for the agreed prototype scope, or explicit documented acceptance.
- Regression checks completed after changes.
- Evidence and known limitations documented.
- Reviewer sign-off recorded separately; no sign-off is implied by this plan.

## Known constraints
This is an educational prototype using synthetic data and browser-local storage. The absence of production authentication, authorisation, secure shared persistence and audit logging is a known limitation, not a passed security control.
