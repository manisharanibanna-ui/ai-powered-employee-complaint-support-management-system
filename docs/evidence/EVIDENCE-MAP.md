# Capstone Evidence Map

This index helps reviewers distinguish ClearPath implementation evidence from supporting coursework completed in other projects.

| Domain | Evidence | Where / interpretation |
|---|---|---|
| Integrated project | Project overview | [PROJECT-OVERVIEW.md](../capstone/PROJECT-OVERVIEW.md) |
| BA | BA methods, requirements, UAT and KPI summary | [BA-SUMMARY.md](../ba/BA-SUMMARY.md); coursework artefacts are maintained separately |
| QA | ClearPath test scope and manual scenarios | [TEST-PLAN.md](../qa/TEST-PLAN.md) |
| QA | ClearPath unit test source | `src/test/complaints.test.ts` (11 test cases; refer to the GitHub Actions run for execution status) |
| AI | Actual demonstration implementation and limitations | [AI-GOVERNANCE.md](../ai/AI-GOVERNANCE.md), `src/lib/ai-pilot.ts`, `src/components/staff-ai-pilot.tsx` |
| CI | Automated checks | `.github/workflows/ci.yml`; see GitHub Actions for the run result |
| Prototype | Published educational prototype | https://clearpath-complaint-tracker.lovable.app |
| Prototype evidence | Dashboard overview | [01-dashboard-overview.jpg](../../01-dashboard-overview.jpg) |
| Prototype evidence | Complaint submission form | [02-complaint-submission-form.jpg](../../02-complaint-submission-form.jpg) |
| Prototype evidence | Complaint details | [03-complaint-details.png](../../03-complaint-details.png) |
| Prototype evidence | Staff AI assistance and classification | [04-staff-ai-assistance.png](../../04-staff-ai-assistance.png) |
| Prototype evidence | Editable AI draft review | [05-ai-draft-review.png](../../05-ai-draft-review.png) |
| Prototype evidence | Complaint status / outcome | [06-complaint-status.jpg](../../06-complaint-status.jpg) |

## Supporting coursework repositories — not integrated runtime features
- Employee Support Ticket App: separate Playwright, API and regression work.
- QA09 LLM Evaluation / RedTeam: separate Promptfoo functional, RAG/agent and security evaluation.
- AI learning repository and activities: Python/ML, RAG, agents, MCP, LLMOps and deployment exercises.

Do not interpret the separate repositories' test counts or evaluation scores as ClearPath test results. The evidence should be linked to its original artefact and labelled with its actual project context.

## Remaining evidence
- Actual execution record for the manual ClearPath scenarios, if performed.
- Reviewer feedback/sign-off, if obtained.
