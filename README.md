# AI-Powered Employee Complaint & Support Management System

**Application:** ClearPath Complaint Management Portal  
**Project type:** Educational integrated Business Analysis, Quality Assurance and AI-assisted solution prototype.

## Project overview

ClearPath demonstrates an employee complaint-handling journey: employees submit complaints, view their records and track status; staff review complaint details, update categories and use clearly labelled demonstration assistance to prepare response drafts.

The project applies BA methods to define the process and requirements, QA practices to validate application behaviour, and AI governance principles to keep staff in control of suggestions and communication.

**Live prototype:** https://clearpath-complaint-tracker.lovable.app  
**Source repository:** https://github.com/manisharanibanna-ui/ai-powered-employee-complaint-support-management-system

## Main capabilities

- Complaint submission with input validation.
- Complaint dashboard, list, detail view and status tracking.
- Staff category review and update while preserving the original submitted category.
- Demonstration-only, keyword-based category suggestions with a low-confidence review warning.
- Demonstration response drafts that staff can edit and approve.
- Approval saves the draft only; it does not send a message.

## Technology

- React and TypeScript
- TanStack Start and Vite
- Tailwind CSS
- Vitest and Testing Library
- Bun for dependency management and project scripts
- Lovable for prototype development; GitHub for source control

## Important AI and data limitations

The current ClearPath code does **not** connect to a live LLM or trained machine-learning model. Its category suggestion uses deterministic keyword matching, and its response draft is generated from predefined templates. The displayed confidence is a demonstration heuristic, not a calibrated model probability or measured model accuracy.

The application uses synthetic sample complaints and browser-local storage. It does not provide production authentication, employee-specific authorisation, a secure shared database, or production audit controls. Do not enter real employee, customer, confidential or sensitive information. Human review is required; the application does not send responses automatically.

## Run locally

### Prerequisites

- Git
- Bun (recommended; the repository includes `bun.lock`)
- A code editor such as Visual Studio Code

### Setup

```bash
git clone https://github.com/manisharanibanna-ui/ai-powered-employee-complaint-support-management-system.git
cd ai-powered-employee-complaint-support-management-system
bun install --frozen-lockfile
bun run dev
```

Open the local URL printed by the development server.

### Validation commands

```bash
bun run test
bun run lint
bun run build
```

Run these commands locally before submitting changes. The GitHub Actions workflow runs the same test, lint and build checks on pushes and pull requests to `main`.

## Repository guide

- `src/` — application source code and unit tests.
- `docs/capstone/` — integrated project overview and evidence register.
- `docs/ba/` — Business Analysis approach and requirements summary.
- `docs/qa/` — ClearPath-specific QA scope and validation plan.
- `docs/ai/` — AI implementation facts, governance, risks and limitations.
- `.github/workflows/` — automated CI validation.

The documentation distinguishes ClearPath-specific implementation and tests from supporting coursework completed in separate BA, QA and AI learning projects. Those external results are not represented as tests or model-performance results for ClearPath.

## Evidence and evaluation notes

- The current source contains a Vitest suite in `src/test/complaints.test.ts`; the test file defines 11 test cases. Check the latest CI run for the actual execution status.
- Prior Playwright/Postman results from the Employee Support Ticket App and Promptfoo results from the separate LLM evaluation/red-team repository are supporting learning evidence only. They are not ClearPath execution results.
- BA/UAT decisions and sample dashboard counts are documented as coursework/prototype evidence; synthetic counts are not real operational outcomes.
- No reviewer approval or production-readiness certification is claimed.

## Security and privacy review

The prototype review identified important gaps: no real authentication or role-based authorisation, browser-local rather than protected shared storage, no employee-specific access controls, and no production audit trail. The review did not establish production readiness. Before real deployment, implement and independently test identity, authorisation, secure persistence, privacy controls, audit logging, server-side validation and operational monitoring.

## Acknowledgement

This educational prototype was developed with Lovable and maintained in GitHub as part of an integrated BA, QA and AI-enabled project.
