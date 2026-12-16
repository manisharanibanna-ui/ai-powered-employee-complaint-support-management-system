# ClearPath Complaint Management Portal

## 1. Project Overview

ClearPath Complaint Management Portal is an educational web application designed to demonstrate how employees can submit complaints, view their submitted complaints, and track complaint status.

The prototype is based on the complaint-handling process for ABC Logistics.

**Live Application:** https://clearpath-complaint-tracker.lovable.app

## 2. Project Objectives

- Allow employees to submit complaints.
- Allow employees to view their complaints.
- Display complaint details and current status.
- Help demonstrate a structured complaint-management process.
- Demonstrate staff-facing AI assistance with human review.

## 3. Core Features

- **Dashboard:** Displays complaint statistics and recent complaints.
- **Complaint List:** Displays complaint titles, categories, and statuses.
- **Complaint Details:** Shows individual complaint information and progress.
- **Submit Complaint:** Provides a form to record a complaint.
- **Status Tracking:** Supports Submitted, In Progress, and Resolved statuses.
- **Form Validation:** Includes basic validation for complaint submission.
- **AI Assistance Demonstration:** Shows how AI-generated drafts can support staff complaint handling.

## 4. Technology Stack

- React
- TypeScript
- TanStack Start
- Tailwind CSS
- Lovable for prototype development
- GitHub for source-code management and version control

## 5. Sample Data

The application uses synthetic sample complaint data for demonstration.

Examples include:

- CMP-1004 – Damaged dock leveller at Bay 4 in Birmingham depot.
- CMP-1005 – Delayed delivery of warehouse equipment.
- CMP-1006 – Reject an incomplete complaint.
- CMP-1007 – Damaged warehouse storage rack.

No real customer information or credentials should be used.

## 6. AI Functionality and Limitations

The staff AI assistance is demonstrated as a prototype capability.

- AI-generated content is intended to assist staff.
- Staff must review and approve generated drafts.
- AI output should not automatically determine complaint outcomes.
- The prototype does not establish that a live production AI model is connected.
- Human oversight is required for decisions and customer-facing communication.

## 7. Installation and Local Setup

### Prerequisites

- Node.js and npm
- Git
- A code editor such as Visual Studio Code

### Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/manisharanibanna-ui/clearpath-complaint-tracker.git
   ```

2. Open the project folder:

   ```bash
   cd clearpath-complaint-tracker
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal.

## 8. Testing and Validation

The project was evaluated through the associated BA08 backlog and UAT activities and cross-functional QA work.

Testing areas include:

- Complaint submission and form validation.
- Complaint list and detail navigation.
- Complaint status visibility.
- Dashboard statistics.
- Expected behaviour of the core user stories.

The BA08 Playwright cross-functional checks included five tests, with a strict-mode locator issue addressed during the testing process. Consult the final test report for the exact execution outcome.

## 9. Educational Scope and Limitations

This application is an educational prototype, not a production-ready complaint-management system.

- Synthetic sample data is used.
- Production authentication and deployment security have not been established by this README.
- AI assistance is demonstrative and requires human review.
- The prototype should not be used to store real customer or confidential business information.

## 10. Security and Privacy Review

A security and privacy review was conducted on the educational prototype.

Key findings:

- No exposed API keys, passwords, tokens or secret settings were identified.
- Staff demonstration tools are not protected by real authentication or role-based authorisation.
- Complaint records are not linked to individual employee accounts.
- Data is stored in browser-local storage rather than a protected shared database.
- Confidentiality controls and audit logs are not implemented.
- Input validation is primarily browser-side.
- A supporting development library warning was identified, but its current status was not confirmed through a fresh dependency check.
- A deeper security scan completed without findings; this does not establish production readiness.

No security fixes were made during this review. The application uses synthetic demonstration data only.

**Production-readiness recommendation:** Implement authentication, role-based access, employee-specific complaint visibility, secure shared storage, confidentiality controls and audit logging before handling real complaints.
## 11. Version Control

The project is maintained in GitHub and connected to Lovable.

Repository: https://github.com/manisharanibanna-ui/clearpath-complaint-tracker

The `main` branch contains the project source code and README documentation.

## 12. Acknowledgement

This prototype was developed using [Lovable](https://lovable.dev) as part of an educational Business Analysis and AI-enabled solution project.
