# RoofX Project Overview

## Project Brief

RoofX is a web-based customer relationship and operations platform for property restoration and construction businesses. This repository contains the React and TypeScript frontend: the screens and workflows used by company administrators, employees, managers, subcontractors, trainees, and customers.

The product brings customer and project work into a shared workspace, from lead intake and inspections through proposals, scheduling, job execution, and billing. It also includes a learning management system (LMS) for employee training. AI is used in selected experiences, but the overall product is an operations platform rather than an AI-only application.

## UI at a Glance

The interface is a business dashboard with a top bar, role-specific side navigation, and a scrollable main workspace. Its visual style uses a light background, navy blue and orange accents, and Red Hat Display typography. Dashboards surface KPIs, charts, and activity, while operational pages use familiar tables, forms, calendars, and cards.

### Theme Colors and UI Elements

Use these existing theme tokens as a starting point when designing landing pages, so marketing pages feel connected to the product:

- **Primary navy:** `#00235A` for headers, key headings, and primary navigation.
- **Secondary blue:** `#1F3E71` for supporting emphasis and secondary actions.
- **Brand orange:** `#F37021` (with `#F97316` as a brighter accent) for primary calls to action, highlights, and active states.
- **Light surfaces:** `#F9F9F9` and `#F5F7FC` for page backgrounds and section panels.
- **Text and borders:** `#4D4D4D` for body text and `#E5E7EB` for subtle dividers and card borders.
- **Supporting accents:** `#22B07E` for positive states and `#02B4FA` for selected highlights.

The product UI commonly uses a top bar, side navigation, KPI cards, charts, data tables, calendars, forms, status indicators, and modal or drawer panels. It uses Red Hat Display typography and rounded controls (about a 10px radius). For a landing page, these can translate into a clear hero with one prominent orange CTA, concise feature cards, product screenshots or dashboard previews, and a responsive navigation and footer. Treat this as a visual direction, not a requirement to reproduce the authenticated app layout on public pages.

## AI Capabilities

> **AI-ASSISTED FEATURES**
>
> RoofX includes a conversational CRM assistant, real-time AI voice simulations for LMS mock-call training (using ElevenLabs), and automated insurance-PDF scope parsing described in the product terms. The assistant supports conversation context, attachments, and workflow actions. These features assist specific tasks; they do not replace the broader CRM and operations workflows.

The frontend connects to backend services for assistant conversations and voice transcription. The underlying model and document-processing implementation are not defined in this frontend repository. Some inspection-analysis examples are explicitly demo data, not results from a live AI run.

## What It Provides

- **CRM and customer management:** View customers and leads, create and update lead details, and follow work through the sales and project lifecycle.
- **Inspections and documentation:** Organize inspection images and files, review inspection notes and detected issues, and keep relevant information with a lead or job.
- **Proposals and insurance-related workflows:** Prepare proposals and quotes, manage line items and related project information, and support insurance-scope workflows.
- **Project and job operations:** Coordinate appointments, calendars, job schedules, tasks, work orders, purchase orders, and change orders.
- **Finance and reporting:** Work with invoices, vendor bills, commissions, operational dashboards, and reports for jobs, projects, sales, and employee performance.
- **Workforce and subcontractor tools:** Manage employee and subcontractor workflows, roles, and permissions, with dedicated views for different user groups.
- **Customer and homeowner experiences:** Provide customer-facing pages for reviewing project information, proposals, invoices, warranties, and change orders.
- **Learning and training:** Manage courses, assessments, employee learning, and mock-call practice. Mock-call sessions use an ElevenLabs voice agent; additional assistant and automation capabilities are connected through backend APIs.
- **Administration:** Configure company details, templates, suppliers and materials, roles, billing, and other operational settings.

Feature availability can vary by user role, permissions, and enabled product flags.

## What It Solves

Restoration and construction projects involve many handoffs and related records. When leads, inspections, estimates, schedules, subcontractors, documents, and payments are managed in separate tools, teams can lose context, duplicate work, or miss follow-up steps.

RoofX brings these connected workflows into one application. It helps teams:

- Keep customer, lead, project, and job information connected.
- Coordinate handoffs between sales, field operations, office staff, and subcontractors.
- Track appointments, tasks, schedules, proposals, and project progress in the same system.
- Make project documents and inspection information easier to find.
- Give managers visibility through dashboards and reports.
- Deliver consistent employee training through managed courses and assessments.

## How It Differs

Compared with a single-purpose CRM, scheduling tool, or LMS, RoofX combines several related business functions: customer management, project execution, financial workflows, workforce coordination, and training.

Its focus is on the lifecycle of restoration and construction work rather than general-purpose contact management alone. The app also supports distinct roles and audiences—including staff, managers, subcontractors, trainees, and customers—so each can access workflows relevant to them.

AI is an assistive part of this broader system. The frontend includes a CRM assistant integration and voice-based training; other automation, such as insurance document parsing, depends on backend services. It should not be described as a fully autonomous or AI-first product.

## What Makes It Easy to Use

- **Role-specific screens:** Routes and experiences are organized around different user roles and responsibilities.
- **Connected workflows:** Users can move between related records and steps without treating each operational area as a separate product.
- **Familiar interaction patterns:** The interface uses shared forms, tables, calendars, filters, dashboards, dialogs, and navigation components.
- **Guided processes:** Multi-step onboarding, course creation, proposal workflows, and assessments help structure more involved tasks.
- **Contextual access:** The CRM assistant can use page context when sending a request, and the application presents related records and actions in the workflow.
- **Responsive loading:** Pages are lazy-loaded to avoid loading every feature at startup.

## Advantages

- **One operational workspace:** Reduces the need to coordinate day-to-day work across disconnected applications.
- **Better continuity:** Customer and project details can follow the work from lead through job completion and billing.
- **Clearer coordination:** Shared schedules, tasks, work orders, and project records support collaboration across teams.
- **More visibility:** Dashboards and reports help teams review workload, performance, and project activity.
- **Role-aware access:** Different users can work through interfaces and permissions suited to their responsibilities.
- **Scalable feature set:** The platform covers both core business operations and employee training, with selected AI-assisted features.

## Technical Context

- **Frontend:** React, TypeScript, and Vite.
- **UI and state:** Material UI and Redux.
- **Routing:** React Router with role-aware route configuration and lazy-loaded pages.
- **Backend integration:** The frontend communicates with API services configured using `VITE_API_URL`.
- **AI and external services:** The codebase integrates selected third-party services, including ElevenLabs for voice simulation. The frontend does not establish which underlying model powers the CRM assistant; that implementation is behind the backend API.

This repository is the frontend application, not the complete product backend. Running it against real data requires the appropriate API, credentials, and environment configuration.
