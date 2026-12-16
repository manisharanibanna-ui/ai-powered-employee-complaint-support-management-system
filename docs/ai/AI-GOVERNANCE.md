# AI Implementation and Governance

## Current implementation — factual description
ClearPath's staff assistance is a demonstration, not a connected production AI service:
- Category suggestions use deterministic keyword matching.
- The confidence value is a heuristic used to demonstrate review routing; it is not a calibrated probability or measured model accuracy.
- Response drafts use predefined templates.
- Staff can review, override or edit suggestions.
- Saving an approved response draft does not send it; the delivery state remains “Not sent”.
- The interface identifies the capability as demonstration-only and states that no live AI model is connected.

## Coursework context
The wider AI learning activities covered Python and machine learning, model training/evaluation, LLM APIs and prompting, embeddings/vector databases/RAG, advanced RAG, agents, MCP, LLM evaluation/security, LLMOps and deployment. These activities provide learning and governance context. They do not mean that those systems are integrated into the ClearPath application.

## Risk register
| Risk | Potential impact | Mitigation / control | Owner |
|---|---|---|---|
| Biased or incorrect category suggestion | Complaint may be routed incorrectly | Staff review, editable category, monitor errors before any live use | Product / Support lead |
| Inaccurate response draft | Employee receives misleading information | Staff edits and approves; draft is not sent automatically | Support staff |
| Personal information exposure | Privacy breach | Use synthetic data only; add privacy and access controls before production | Security / Privacy |
| Staff over-reliance | Human judgement is weakened | Clearly label assistance; require accountable human decision | Operations lead |
| Regulatory or policy non-compliance | Legal, employee-trust or governance impact | Complete privacy, legal and security assessment before deployment | Governance owner |

## Human oversight
The tool must remain advisory. Staff are responsible for checking complaint facts, correcting categories and editing response drafts. No automated complaint outcome or automatic outbound message is claimed.

## Data handling
The prototype uses synthetic sample complaints and browser-local storage. Do not enter real employee, customer, confidential or sensitive data. A production design would require data minimisation, access control, retention/deletion rules, secure storage, auditability and privacy review.

## Evaluation and release conditions
Before introducing a live model, define representative evaluation data, quality and safety metrics, confidence calibration, bias testing, prompt-injection and privacy testing, monitoring, incident handling, human escalation and rollback. Record model/provider/version and changes. No such live-model evaluation or deployment is claimed for this ClearPath repository.

## Limitations
This document records the current demonstration implementation and proposed governance controls. It is not a certification of compliance, security or production readiness.
