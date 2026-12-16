# Integrated Capstone Project Overview

## Project
**AI-Powered Employee Complaint & Support Management System (ClearPath Complaint Management Portal)**

## Problem statement
Employees need a clear way to submit workplace complaints and monitor progress. Support staff need structured complaint information and consistent assistance when preparing responses. The prototype demonstrates this workflow using synthetic data.

## Objectives
1. Capture employee complaints through a structured form.
2. Make complaint records and status visible in the prototype.
3. Support staff review of complaint categories and response drafts.
4. Apply requirements, testing and AI-governance practices to the same product concept.
5. Identify gaps that must be closed before any real-world deployment.

## Scope delivered in the prototype
- Complaint submission, list, details and status tracking.
- Dashboard counts for the synthetic sample records.
- Staff category review and update.
- Deterministic keyword-based category suggestion.
- Predefined response-draft assistance with staff editing and approval.
- Unit tests for core complaint and demonstration-assistance logic.

## BA, QA and AI integration
- **Business Analysis:** process understanding, stakeholder needs, user stories, acceptance criteria, non-functional requirements, prototype, backlog, UAT planning, KPIs and governance.
- **Quality Assurance:** functional test design, unit-test coverage, test planning, regression/release thinking and separate coursework in API, browser automation and LLM evaluation.
- **AI/ML:** Python/ML, LLM, RAG, agent, MCP, evaluation, security and LLMOps coursework informs the solution's risk assessment. ClearPath itself currently uses deterministic keyword rules and predefined templates, not a trained ML model or live LLM.

## Prototype evidence and interpretation
The synthetic dashboard sample discussed in the BA activities contains 7 records: 4 Submitted (57.1%), 2 In Progress (28.6%) and 1 Resolved (14.3%). These are sample prototype counts, not operational performance metrics.

## Architecture and constraints
The front end is built with React and TypeScript using TanStack Start/Vite. Complaint data is stored in browser-local storage. There is no production authentication, employee-specific authorisation or secure shared database. AI assistance is a demonstration only; staff review is required and saving an approved draft does not send it.

## Out of scope / future work
Production identity and access management, secure backend persistence, audit logging, server-side validation, privacy controls, operational monitoring, and any integration with a governed live AI service.

## Success measures proposed in BA work
The North Star measure proposed is the percentage of complaints resolved within the agreed SLA. Leading indicators include assignment and acknowledgement; lagging indicators include average resolution time. Proposed targets from coursework are targets for future validation, not achieved results.

## Delivery status
This repository contains the application and project documentation. Check GitHub Actions for the current test, lint and build result; documentation does not claim a fresh successful run unless the workflow confirms it.
