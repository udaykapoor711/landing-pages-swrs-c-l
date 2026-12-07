export type FaqItem = { question: string; answer: string }
export type FaqCategory = { title: string; questions: FaqItem[] }

/**
 * Single source of FAQ content for the /faqs page and the homepage FAQ.
 * Keep answers to what the product flows support. Prices, trials, AI
 * vendors, and security certifications need product sign-off first.
 */
export const faqCategories: FaqCategory[] = [
  {
    title: "About RoofX",
    questions: [
      {
        question: "Who is RoofX built for?",
        answer:
          "RoofX is built for roofing contractors who want leads, projects, field work, and customer updates connected in one workspace, from owner-operators to growing crews with office staff and subcontractors.",
      },
      {
        question: "What can I manage in RoofX?",
        answer:
          "Retail and insurance leads, inspections, proposals and e-signatures, scheduling, work and purchase orders, change orders, invoices, your team and subcontractors, homeowner project links, and team learning, all in one place.",
      },
      {
        question: "Do I need to install anything?",
        answer:
          "No. RoofX runs in your web browser, so there is nothing to install. Your team signs in with their RoofX account.",
      },
      {
        question: "How do I get started?",
        answer:
          "Create your account, verify your email, and choose a plan. You can then add your employees right away or skip that step and invite them later.",
      },
    ],
  },
  {
    title: "Jobs & workflows",
    questions: [
      {
        question: "Does RoofX handle insurance jobs?",
        answer:
          "Yes. Mark a lead as insurance and record the damage type, urgency, and insurance provider from your list. Proposals can include insurance scope details, and you can set up separate payment schedules for retail and insurance work.",
      },
      {
        question: "How do proposals and e-signatures work?",
        answer:
          "Build a proposal from your estimate templates and material and labor catalogs, with quote options and a payment schedule. Send the homeowner a link to review it, choose an option, and sign. You can see whether it has been sent, viewed, accepted, or rejected, and revise it if needed.",
      },
      {
        question: "What happens when the scope changes mid-job?",
        answer:
          "Create a change order on the job and send it to the homeowner. They open it from a link, review the new scope and amount, and sign to accept it.",
      },
      {
        question: "How does scheduling work?",
        answer:
          "The calendar shows appointments, jobs, tasks, and inspections. Book from the calendar, a lead, or a project, then reschedule, record the result, or mark it complete. Each person sees what their role allows.",
      },
    ],
  },
  {
    title: "Homeowners & subcontractors",
    questions: [
      {
        question: "Do homeowners need to sign in to the CRM?",
        answer:
          "No. Homeowners open proposals, change orders, and their project details from links you share. They can review and sign, see schedules and invoices, and send your team a message.",
      },
      {
        question: "How do subcontractors get access?",
        answer:
          "Invite them from Work Force. They set a password from the setup email and sign in to a separate subcontractor portal, where they see the jobs and work orders you assign. If an invitation expires, you can resend it.",
      },
      {
        question: "Can I control what each teammate can see?",
        answer:
          "Yes. Assign each employee a role, and manage what each role can access from Roles & permissions in your settings.",
      },
    ],
  },
  {
    title: "Roof Copilot / AI",
    questions: [
      {
        question: "What is Roof Copilot / AI?",
        answer:
          "Roof Copilot / AI is an assistant built into the CRM. Ask in plain language to find leads, schedule visits, draft proposals, or check invoices, and it can use the record you are viewing as context.",
      },
      {
        question: "Does Roof Copilot act without asking me?",
        answer:
          "When Roof Copilot prepares an action for you, such as creating an appointment, it shows Approve and Cancel so you decide before it runs. The actions available depend on your account and enabled workflows.",
      },
      {
        question: "Can I talk to Roof Copilot or share files with it?",
        answer:
          "Yes. You can dictate your request instead of typing, then review the text before sending. You can also attach files to a conversation.",
      },
      {
        question: "How is my data handled by AI features?",
        answer:
          "AI and voice features may use trusted third-party providers that process data on our behalf. Our Privacy Policy explains how information is collected, used, and shared.",
      },
    ],
  },
  {
    title: "Team & learning",
    questions: [
      {
        question: "Does RoofX include training for my team?",
        answer:
          "Yes. Build courses with modules, videos, files, and assessments, and give trainees a place to work through their assigned courses and assessments.",
      },
      {
        question: "What is voice mock-call practice?",
        answer:
          "Trainees practice a sales or customer conversation by speaking with a voice agent in the browser, using the scenario your team configured. It is a training exercise, not a live customer call.",
      },
      {
        question: "Can AI help build training content?",
        answer:
          "Yes. Course creators can generate quiz questions and module or mock-call scripts, then review and edit them before saving.",
      },
    ],
  },
  {
    title: "Plans & billing",
    questions: [
      {
        question: "What plans are available?",
        answer:
          "There is a plan for owner-operators and a plan for growing teams, billed monthly or yearly. See the pricing page for current plans and what each includes.",
      },
      {
        question: "Can I add users or change my plan later?",
        answer:
          "Yes. Change plans, add or release seats, or cancel from your billing settings.",
      },
    ],
  },
]

/** Questions shown in the short FAQ on the homepage. */
const homeQuestions = [
  "Who is RoofX built for?",
  "Does RoofX handle insurance jobs?",
  "Do homeowners need to sign in to the CRM?",
  "How do subcontractors get access?",
  "Does Roof Copilot act without asking me?",
  "Does RoofX include training for my team?",
]

const allQuestions = faqCategories.flatMap((category) => category.questions)

export const homeFaq: FaqItem[] = homeQuestions.map((question) => {
  const item = allQuestions.find((entry) => entry.question === question)
  if (!item) throw new Error(`Missing FAQ entry: ${question}`)
  return item
})
