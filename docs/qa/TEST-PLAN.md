# Quality Assurance Plan — ClearPath

## Purpose
Define the QA scope for the ClearPath Complaint Management Portal and distinguish tests belonging to this application from supporting QA coursework performed in separate repositories.

## In-scope application areas
1. Complaint form validation and submission.
2. Complaint list and detail visibility.
3. Status display and dashboard sample counts.
4. Staff category suggestion, low-confidence review and category override.
5. Response draft editing and approval/save behaviour.
6. Regression checks for complaint record handling.

## Existing automated unit tests
The repository includes `src/test/complaints.test.ts`, which defines 11 Vitest test cases covering complaint validation and data behaviour, category suggestion, low-confidence review, response draft behaviour and related record handling. The presence of test cases is not itself proof that they passed in the current commit. Use the latest GitHub Actions run or execute `bun run test` to confirm the result.

## Manual functional/UAT scenarios to execute
| ID | Scenario | Expected result |
|---|---|---|
| CP-01 | Submit a valid complaint | Complaint is created and appears in the list |
| CP-02 | Submit with required fields missing | Validation prevents an invalid submission |
| CP-03 | Open a complaint from the list | Correct complaint details are displayed |
| CP-04 | Review complaint status | Status is visible and uses the supported status labels |
| CP-05 | Compare dashboard counts with synthetic records | Counts match the displayed sample data |
| CP-06 | Review a suggested category | Suggestion and its demonstration confidence are visible |
| CP-07 | Review a low-confidence suggestion | Staff review is required before proceeding |
| CP-08 | Override a suggested category | Staff-selected category is saved; original category is retained where implemented |
| CP-09 | Edit and approve a response draft | Edited draft is saved for review |
| CP-10 | Check approved response delivery state | It remains “Not sent”; no message is sent automatically |

Record actual execution date, environment, build/commit, result, evidence and defect reference when running these scenarios. Do not mark a scenario passed without execution evidence.

## Separate supporting QA coursework — not ClearPath test results
- Playwright cross-functional pairing was completed against the BA08 pairing exercise / its own project context.
- API and regression work was completed in the Employee Support Ticket App.
- Promptfoo functional, RAG/agent and security evaluation results (30/30 in the final exercise) belong to the separate QA09 LLM evaluation/red-team repository.
- Day 17 red-team work identified a system-prompt override issue in that separate exercise; it must not be represented as a ClearPath defect or as a ClearPath security pass.

## Execution commands
```bash
bun run test
bun run lint
bun run build
```

## Exit criteria
- All required ClearPath tests executed and results recorded.
- No unresolved critical/high defects for the agreed prototype scope, or explicit documented acceptance.
- Regression checks completed after changes.
- Evidence and known limitations documented.
- Reviewer sign-off recorded separately; no sign-off is implied by this plan.

## Known constraints
This is an educational prototype using synthetic data and browser-local storage. The absence of production authentication, authorisation, secure shared persistence and audit logging is a known limitation, not a passed security control.
