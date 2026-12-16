# Business Analysis Summary

## Business context
The ClearPath educational prototype addresses the complaint-handling process for ABC Logistics. It demonstrates a structured path for employees to submit complaints and follow their status, with staff review before classification or response decisions.

## Stakeholders
- Employees submitting complaints and checking progress.
- Support staff reviewing complaint information and maintaining status/category.
- Operations leadership monitoring process performance.
- Information security/privacy stakeholders overseeing safe handling of employee information.

## Process and requirements
BA activities covered process discovery and as-is/to-be thinking, stakeholder needs, user stories, acceptance criteria, non-functional requirements, PRD/functional specification, conversation/API/data literacy, prototype development, backlog prioritisation, UAT planning, KPI definition and AI governance.

Core product requirements represented in the prototype:
- Submit a complaint with required information.
- View complaint records and individual details.
- See the current status (Submitted, In Progress or Resolved).
- Allow staff to review and update a suggested category.
- Provide editable response-draft assistance while retaining staff approval.

## Acceptance and UAT focus
UAT should confirm that a valid complaint can be submitted, invalid input is handled, a record can be found in the list, details are visible, status is clear, dashboard counts reflect the sample records, and staff category changes and response-draft approval behave as described. The current prototype's approved response draft is saved as not sent.

## Product measurement
- **North Star:** percentage of complaints resolved within the agreed SLA.
- **Leading indicators:** time to assignment and acknowledgement.
- **Lagging indicator:** average resolution time.
- Prototype sample: 7 complaints (4 Submitted, 2 In Progress, 1 Resolved). These counts describe synthetic demo data only.

The BA coursework proposed targets such as 90% submission completion, 95% status-check success and 10% handling-cost reduction. These are proposed targets and have not been demonstrated as achieved outcomes in this prototype.

## AI governance considerations
Risks considered include biased categorisation, inaccurate or fabricated draft content, exposure of personal information, staff over-reliance and regulatory/privacy obligations. Controls include transparency that assistance is demonstrative, staff review and override, no automatic complaint decision, no automatic sending, and use of synthetic data.

## Limitations
The prototype does not establish production authentication, employee-specific access, secure shared persistence, or production operational controls. Any deployment involving real employee complaints requires further technical, privacy, security and operational work.
