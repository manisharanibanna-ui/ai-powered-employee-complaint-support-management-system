# Capstone Evidence Map

This index helps reviewers distinguish ClearPath implementation evidence from supporting coursework completed in other projects.

| Domain | Evidence | Where / interpretation |
|---|---|---|
| Integrated project | Project overview | [PROJECT-OVERVIEW.md](../capstone/PROJECT-OVERVIEW.md) |
| BA | Complaint process flows | [BPMN-PROCESS-FLOWS.md](../ba/BPMN-PROCESS-FLOWS.md) — BA02 process model transcription; Mermaid approximation, not BPMN 2.0 XML |
| BA | Product requirements, 12 stories, Gherkin AC and 6 NFRs | [PRODUCT-SPECIFICATION.md](../ba/PRODUCT-SPECIFICATION.md) |
| BA | Manual UAT results | [UAT-RESULTS.md](../ba/UAT-RESULTS.md) — 3 executed, 2 Pass and 1 Blocked; the 10 scripts are planned coverage |
| BA | Product value and KPIs | [VALUE-CASE.md](../ba/VALUE-CASE.md) — targets and synthetic dashboard snapshot; no measured savings claimed |
| BA | BA methods and governance summary | [BA-SUMMARY.md](../ba/BA-SUMMARY.md) |
| QA | ClearPath QA plan and manual scenarios | [TEST-PLAN.md](../qa/TEST-PLAN.md) |
| QA | ClearPath automated test source | `src/test/complaints.test.ts` (11 tests) and `src/test/app-routing.test.tsx` (2 tests) |
| QA | ClearPath CI execution report | [CI-RESULTS.md](../qa/CI-RESULTS.md) — latest recorded run: 13/13 tests, lint and build successful |
| QA | Separate QA LLM evaluation/red-team coursework | [EVALUATION-AND-RED-TEAM-RESULTS.md](../qa/EVALUATION-AND-RED-TEAM-RESULTS.md) — 30/30 in the separate QA project; not ClearPath |
| QA | Earlier separate QA release-readiness checkpoint | [QA-Release-Readiness-Day18.md](coursework/QA-Release-Readiness-Day18.md) — 25/25 functional/security tests in separate project; not ClearPath |
| AI | Actual demonstration implementation and limitations | [AI-GOVERNANCE.md](../ai/AI-GOVERNANCE.md), `src/lib/ai-pilot.ts`, `src/components/staff-ai-pilot.tsx` |
| CI | Workflow definition | `.github/workflows/ci.yml`; run result linked above |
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

Do not interpret the separate repositories' test counts or evaluation scores as ClearPath test results.

## Remaining evidence
- Actual execution record for the manual ClearPath CP scenarios, if performed.
- Reviewer feedback/sign-off, if obtained.
