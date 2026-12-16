# Capstone Evidence Map

This index helps reviewers distinguish ClearPath implementation evidence from supporting coursework completed in other projects.

| Domain | Evidence | Where / interpretation |
|---|---|---|
| Integrated project | Project overview | [PROJECT-OVERVIEW.md](../capstone/PROJECT-OVERVIEW.md) |
| BA | BA methods, requirements, UAT and KPI summary | [BA-SUMMARY.md](../ba/BA-SUMMARY.md); coursework artefacts are maintained separately |
| QA | ClearPath test scope and manual scenarios | [TEST-PLAN.md](../qa/TEST-PLAN.md) |
| QA | ClearPath unit test source | `src/test/complaints.test.ts` (11 test cases; verify latest run for pass status) |
| AI | Actual demonstration implementation and limitations | [AI-GOVERNANCE.md](../ai/AI-GOVERNANCE.md), `src/lib/ai-pilot.ts`, `src/components/staff-ai-pilot.tsx` |
| CI | Automated checks | `.github/workflows/ci.yml`; confirm result in GitHub Actions |
| Prototype | Published educational prototype | https://clearpath-complaint-tracker.lovable.app |

## Supporting coursework repositories — not integrated runtime features
- Employee Support Ticket App: separate Playwright, API and regression work.
- QA09 LLM Evaluation / RedTeam: separate Promptfoo functional, RAG/agent and security evaluation.
- AI learning repository and activities: Python/ML, RAG, agents, MCP, LLMOps and deployment exercises.

Do not interpret the separate repositories' test counts or evaluation scores as ClearPath test results. The evidence should be linked to its original artefact and labelled with its actual project context.

## Evidence still to capture
- Latest passing GitHub Actions run for this repository.
- Screenshots of the employee submission/list/detail journey.
- Screenshots of staff category review, low-confidence handling and saved “Not sent” response draft.
- Actual execution record for the manual ClearPath scenarios.
- Reviewer feedback/sign-off, if obtained.
