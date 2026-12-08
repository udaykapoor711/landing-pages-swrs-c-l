# Features

RoofX is a CRM and operations platform for roofing and restoration contractors. One project is followed from first lead to final payment, with dedicated experiences for office staff, sales reps, subcontractors, trainees and homeowners. See `PROJECT_OVERVIEW.md` for the product brief.

## Core Workflow

```text
Lead → Appointment / Inspection → Proposal (Retail or Insurance) → Homeowner signs
     → Purchase / Work Orders → Scheduled Job (subcontractor) → Completion Certificate
     → Invoice → Paid in Full → Employee Commission
```

| Area | What it covers |
|------|----------------|
| Projects (CRM) | Leads and projects split into **Retail** and **Insurance**; customer info, jobs, inspections, documents, tasks |
| Calendar | Appointments, scheduled jobs, tasks and inspections in one calendar |
| Proposals | Multi-quote proposals (good / better / best), line items, upgrades, quote settings (profit, overhead, tax, discount, commission, processing fee), payment schedules, PDF and e-signature |
| Job operations | Purchase orders, work orders, change orders, job completion checklist, completion certificates |
| Work Sequence | Pipeline board of every project by stage (Lead → Paid in Full); stages come from the organisation's workflow settings |
| Finance | Invoices, vendor bills, commissions |
| Reports | Project and employee performance reports |
| Work Force | Employees, roles and permissions, subcontractors |
| Resources (LMS) | Courses, assessments and AI voice mock-call training |
| Settings | Company profile and documents, templates, workflows, commission rules, suppliers and materials, billing |
| CRM Assistant | Floating AI chat assistant that uses page context, attachments and voice input, and can trigger CRM actions |

## AI Insurance Proposal Maker

Insurance proposals are built from the insurance carrier's estimate instead of being typed by hand.

1. **Upload the scope.** On an insurance project, the user uploads the carrier's estimate PDF (Insurance Scope Document) using `POST crm/job/:projectId/insurance-work-scope`.
2. **Automatic extraction.** The backend parses the PDF into structured sections, line items and measurements. It then auto-creates a draft proposal marked `fromInsuranceScope: true`. The UI shows a pending state until the extracted sections arrive.
3. **Choose the proposal type.** When an insurance project is picked in *Create proposal*, the user chooses between an **Insurance Scope** proposal and a standard Retail quote.
4. **Review and edit.** The Insurance Scope editor shows the carrier's numbers for every line:
   - **RCV** (replacement cost, including tax), **Depreciation** and **ACV** (actual cash value)
   - The original carrier amounts (**Orig.**) are kept, so edits never lose the source values
   - The original PDF can be opened in a side drawer, and extracted items can be selected or deselected
5. **Adjust for the job.**
   - Mark items as **Work Not Doing**. Only their ACV is deducted, and depreciation stays in the total.
   - Add **Upgrades** that replace a line.
   - Add your own line items and sections.
   - Toggle profit, overhead, line-item tax and other worksheet extras.
6. **Send to the homeowner.** The homeowner sees the quote and a Work Not Doing card that explains that depreciation is only recovered if the work is done.

Full calculation rules: `src/pages/CRM/Proposals/pages/CreateProposal/components/Tabs/QuoteDetails/InsuranceScope/README.md`.

## Homeowner Experience

Homeowners don't need an account. They open public links sent by the contractor:

| Link | What the homeowner can do |
|------|---------------------------|
| `/homeowner-proposal/:id` | View the proposal (quote, inspection report, portfolio photos); pick a quote option (retail); see material drop info and payment schedule; **sign** (draw or upload a signature) and **accept**, or **reject** with a reason; download the PDF (the signed PDF after acceptance) |
| `/change-order/:changeOrderId` | Review a change order and sign it |
| `/client/:id` | Homeowner portal listing all of their projects |
| `/client/:id/project/:projectId` | Project tabs: Proposals, Scheduled Jobs, Change Orders, Payments |
| `/client/invoice/:invoiceId` | Invoice detail and payment information |
| `/client/:id/contact-us` | Contractor contact details |

Proposal status moves through Sent → Viewed → Accepted / Rejected / Expired, and Revised when an accepted proposal is edited and resent. Staff can preview exactly what the homeowner sees from inside the CRM.

## Subcontractors

**Contractor side** (Work Force → Subcontractors):

- Invite subcontractors and record their company details, trade and work types, serving locations, insurance and tax compliance documents.
- Assign them to scheduled jobs through work orders, and track their invoices.

**Subcontractor portal** (separate login at `/sub/login`, invite link → set password):

- **Dashboard / Jobs:** the jobs assigned to them, with status filters.
- **Job detail:** progress tracker, **Start Job** and **Mark Completed** actions, and **upload an invoice** for the job.
- **Work orders:** materials list and inspection photos for each work order.
- **Profile:** company, insurance and tax information.
- **Notifications.**

## Employee Commissions

Sales reps earn commission on projects they sell. The feature is behind `ENABLE_COMMISSIONS_FEATURE`.

1. **Commission rules** (Settings): admins define rules as a **percentage** or **fixed** amount. Each rule can be scoped by lead type (retail or insurance), job source and recipient employees, and is active or inactive.
2. **Calculation:** for each project, the matching rule is applied to the accepted proposal total to get the commission amount.
3. **Apply for commission** (Finance → My Commissions): the employee picks a project and requests either:
   - a **Pre** (advance) commission, or
   - a **Final** commission, which requires the project's **Completion Certificate** to be signed and approved by the homeowner.

   The request can include a note and an attachment.
4. **Review** (Finance → Commissions): admins see every request with totals for applied, approved, paid and unpaid amounts. They **approve, reject or cancel** requests with an admin note, then **record payments**.
5. **Statuses:** Pending → Approved / Rejected / Cancelled → Paid. Each request tracks the total commission, the amount requested and the amount still remaining.

## Navbar

The navbar is generated from the route config in `src/routes/allRoutes.ts` (array order = navbar order). Routes with `hidden: true` are not shown. Every tab and sub-menu is filtered by the user's role and permissions:

- A sub-menu is hidden if the user cannot access it.
- A tab is hidden if none of its sub-menus remain.
- If a tab ends up with a single sub-menu, that sub-menu's children are promoted one level up, unless the sub-menu has `preserveInNavbar` (e.g. LMS).

### Admin / Manager / Staff

| # | Tab | Path | Sub-menus |
|---|-----|------|-----------|
| 1 | Dashboard | `/dashboard` (owner), `/manager/dashboard`, `/staff/dashboard` | – |
| 2 | Projects | `/projects` | Retail, Insurance |
| 3 | Work Force | `/work-force` | Employees, Subcontractors |
| 4 | Calendar | `/calendar` | Appointments, Jobs, Tasks, Inspections |
| 5 | Finance | `/finances` | Invoices, Commissions (admin), My Commissions (manager/staff) |
| 6 | Reports | `/reports` | Projects, Employees |
| 7 | Work Sequence | `/work-sequence` | Lead, Appointment, Proposal, Follow Up, Contract Signed / Down Payment, PreProduction / Material Order, Work In Progress, Completed / Post Supplement, Inspection Scheduled, Inspection Completed, Final Invoice, Paid in Full |
| 8 | Resources | `/resources` | LMS (see below) |

**Finance:** Commissions and My Commissions are behind the `ENABLE_COMMISSIONS_FEATURE` flag.

**Work Sequence:** the sub-menus listed above are the static fallback. At runtime the dropdown is built from the organisation's workflow stages (labels, order and colours), see `src/components/Navbar/WorkSequenceNavItems/`.

**Resources → LMS:**

- Management (requires write access)
  - Courses
  - Assessments → Course, Mock Call
  - Mock calls configuration
  - Mock call assessments (shown only to users with mock calls write but no courses/assessments write)
- My Learning
  - Courses
  - Assessments → Course, Mock Call
  - Mock calls
  - Mock call assessments (shown only to users with mock calls read but no courses/assessments read)

**Right side:**

- Add (+) menu: Add Lead, Add Appointment, Add Estimate/Proposal, Task, Company documents (`src/components/Navbar/addMenuConfig.ts`)
- Settings (`/settings`)
- Notifications
- Profile menu: Profile, Plan & Billing (organisation owner only), Logout

### Trainee

| # | Tab | Path | Sub-menus |
|---|-----|------|-----------|
| 1 | Dashboard | `/trainee/dashboard` | – |
| 2 | Appointments | `/trainee/appointments` | – |
| 3 | Resources | `/resources` | LMS → My Learning → My courses, Assessments (Course, Mock Call), Mock calls, Mock call assessments |
| 4 | Tools | `/trainee/tools` | – |
| 5 | Reports | `/trainee/reports` | – |
| 6 | Announcements | `/trainee/announcements` | – |

Profile menu: Profile, Logout.

### Subcontractor

| # | Tab | Path | Sub-menus |
|---|-----|------|-----------|
| 1 | Dashboard | `/sub/dashboard` | – |
| 2 | Jobs | `/sub/jobs` | – |

Profile menu: Profile, Logout.
