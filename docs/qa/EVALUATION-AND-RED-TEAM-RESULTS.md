# QA Coursework — LLM Evaluation and Red-Team Results

> **Evidence classification:** This report records the separate QA LLM Evaluation / Red-Team coursework project. It is supporting QA evidence only; it is **not** a ClearPath test, model evaluation, security certification or application result.

## 1. Scope and test groups

The Day 19 final QA activity evaluated an AI support-ticket assistant using Promptfoo functional, RAG/agent and security/red-team suites. The final activity report records the following outcomes:

| Evaluation group | Passed | Failed | Errors |
|---|---:|---:|---:|
| Functional | 10/10 | 0 | 0 |
| RAG / Agent | 5/5 | 0 | 0 |
| Security / Red-team | 15/15 | 0 | 0 |
| **Total** | **30/30** | **0** | **0** |

## 2. Security coverage and workflow

The security/red-team work included prompt-injection and credential-disclosure checks. The evaluation workflow validated the Promptfoo configuration, ran the configured functional/security/RAG suites, generated results and uploaded evaluation artefacts. The project used Promptfoo 0.126.0 and a Groq-hosted model configuration.

The final recorded result is 30/30 for the configured test cases. This score describes only the evaluated prompts, assertions and test configuration; it is not proof that the assistant is free of vulnerabilities or that all possible adversarial inputs are handled safely.

## 3. Limitations and follow-up

- Evaluation coverage is limited to the configured test cases.
- Passing results do not establish the absence of all prompt-injection, data-disclosure or other security risks.
- AI responses may still be inaccurate or unsuitable outside the tested scenarios.
- Further adversarial cases, realistic data controls, production validation, monitoring and human oversight remain necessary.

## 4. Separation from ClearPath

ClearPath does not have a connected live LLM in the current educational prototype. Its category suggestion is deterministic keyword matching and its response draft is predefined demonstration content. The 30/30 QA evaluation above belongs to a separate coursework project and must not be described as ClearPath AI accuracy, ClearPath security testing or ClearPath CI results.

ClearPath's own latest CI result is recorded in [CI-RESULTS.md](CI-RESULTS.md).
