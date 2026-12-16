# Complaint-Handling Process Flows

**Source:** BA02 Day 10 – Lab: Complaint-Handling As-Is and To-Be.  
**Project:** ClearPath / ABC Logistics complaint-handling learning case.

> These Mermaid diagrams are clean, text-renderable transcriptions of the BA02 process diagrams. The BA02 activity describes its Mermaid swimlanes as a visual approximation, not a full BPMN 2.0 pool-and-lane model. They are process evidence, not executable workflow definitions.

## 1. As-Is process

The recorded current process is manual: the customer submits through a channel; Customer Service receives and records the complaint in a shared Excel sheet; the responsible team is contacted manually; the operational team investigates and sends updates; Customer Service reviews progress and decides whether the complaint is resolved. If not resolved, the team is contacted again. If resolved, the customer is informed and the status is manually updated.

```mermaid
flowchart TD
    A([Start]) --> B[Customer submits complaint]
    B --> C[Customer Service receives complaint]
    C --> D[Record complaint in shared Excel]
    D --> E[Manually contact relevant team]
    E --> F[Operational team investigates]
    F --> G[Team sends update to Customer Service]
    G --> H[Customer Service reviews update]
    H --> I{Complaint resolved?}
    I -- No --> E
    I -- Yes --> J[Inform customer of resolution]
    J --> K[Manually update complaint status]
    K --> L([End])
```

## 2. To-Be AI-assisted process

The BA02 future-state model adds system capture and validation, AI-assisted classification and priority suggestions, human review/correction, routing checks, investigation capture, AI-assisted investigation summarisation and response drafting, and mandatory human response approval. The system records status; closure follows human confirmation of resolution.

```mermaid
flowchart TD
    A([Start]) --> B[Customer submits complaint]
    B --> C[System captures complaint]
    C --> D[AI suggests category and priority]
    D --> E[Customer Service reviews classification]
    E --> F{Classification approved?}
    F -- No --> G[Human corrects classification]
    G --> H[Route complaint to correct team]
    F -- Yes --> H
    H --> I[Operational team investigates]
    I --> J[System captures investigation findings]
    J --> K[AI summarises findings and drafts reply]
    K --> L[Customer Service reviews draft]
    L --> M{Response approved?}
    M -- No --> N[Human edits or rejects response]
    N --> L
    M -- Yes --> O[Human approves final response]
    O --> P[Send approved response to customer]
    P --> Q[System updates complaint status]
    Q --> R{Resolution confirmed?}
    R -- No --> I
    R -- Yes --> S[Close complaint]
    S --> T([End])
```

## 3. Roles and control points

| Process area | Responsible role / system | Control |
|---|---|---|
| Complaint submission | Customer / intake channel | Capture required complaint details |
| Complaint capture | Complaint management system | Validate mandatory fields |
| Classification suggestion | AI assistant | Suggest only; human verification required |
| Classification approval | Customer Service | Confirm or correct suggestion |
| Routing | Customer Service / system | Check the correct department |
| Investigation | Operational team | Human investigation and evidence collection |
| Investigation summary | AI assistant | Employee checks summary accuracy |
| Response drafting | AI assistant | Draft only; no automatic sending |
| Response approval | Customer Service | Human approval is mandatory |
| Notification | Customer Service / notification service | Send only the approved response |
| Status update and closure | System / authorised employee | Record status; human confirms resolution |

## 4. Relationship to the delivered prototype

The To-Be diagram is a proposed process model, not a claim that every step is implemented. The current ClearPath educational prototype demonstrates complaint submission, category suggestion and staff review, editable demonstration response drafts, and status visibility. The category suggestion is deterministic keyword matching and response content is predefined demonstration content; there is no live LLM or trained ML model, and saving a draft does not send it. Production authentication, secure shared persistence and a complete audit trail are outside the current prototype scope.
