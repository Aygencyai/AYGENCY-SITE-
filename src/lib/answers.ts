import type { InsightPost } from "@/lib/insights";

// Answer pages: one clear page per buyer question. They live under /insights
// and flow into the sitemap and llms.txt automatically. The excerpt is the
// direct answer shown under the title. Never add prices or client numbers.

const date = "2 November 2026";

const nextStep = (heading: string, text: string, href: string, label: string) => ({
  heading,
  paragraphs: [text],
  links: [
    { href, label },
    { href: "/contact", label: "Talk to Aygency" },
  ],
});

export const answerPosts: InsightPost[] = [
  {
    slug: "what-is-an-ai-agent-system",
    title: "What is an AI agent system, and how is it different from a chatbot?",
    excerpt:
      "An AI agent system is a team of AI agents that carries out work across your business. An AI agent system is different from a chatbot because the agents take action in your existing tools, while a chatbot answers questions in a conversation. Aygency builds each AI agent system around your real workflows, and you approve every high-impact action in your command centre.",
    metaDescription:
      "An AI agent system does work across your business tools, while a chatbot answers questions. See how Aygency's agents fit into your existing workflows.",
    date,
    updated: "29 December 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "How is an AI agent system different from a chatbot?",
        paragraphs: [
          "A conversational chatbot writes a reply when someone asks a question, and a person usually carries that reply into the next step of the work. The UK National Cyber Security Centre (NCSC) describes agentic AI as able to access data sources, remember context, make decisions, use tools and take actions to pursue a goal, rather than only producing content or predictions. When a customer emails an order, for example, a chatbot can summarise the email for your team. An AI agent can read the order and its attachment, match the customer and products in your existing system, and prepare the sales order, which a person approves before the customer receives confirmation.",
        ],
        links: [
          { href: "https://www.ncsc.gov.uk/blogs/thinking-carefully-before-adopting-agentic-ai", label: "NCSC: Thinking carefully before adopting agentic AI" },
        ],
      },
      {
        heading: "How does an AI agent system work?",
        paragraphs: [
          "Aygency maps your real workflows and builds each agent around one role, as you would brief an employee, so the agent does that work faster and to a better standard. AI agents start when a document arrives or a deadline approaches, and they hand completed steps to the next agent. A CEO Agent reads across the operation and recommends next steps, while every agent uses the Brain, a private knowledge layer about how your business runs.",
        ],
        links: [
          { href: "/insights/whats-included-in-an-ai-agent-system", label: "What's included in an AI agent system?" },
          { href: "/insights/ai-agents-vs-zapier-make-n8n", label: "AI agents vs Zapier, Make or n8n: which does my business need?" },
          { href: "/insights/do-ai-agents-change-how-your-team-works", label: "Do AI agents mean changing how my team works?" },
        ],
      },
      {
        heading: "Where should a business start with an AI agent system?",
        paragraphs: [
          "Aygency starts by removing back-office bottlenecks, such as data entry and invoice processing, which gives your business room to scale. The NCSC recommends starting with a tightly bounded pilot on clearly defined tasks and expanding once you have confidence in the system. With Aygency, a single deployed agent saved a business over 100 hours of work. For supplier invoices, an Aygency agent matches each invoice to its purchase order and delivery note and drafts a query if the details disagree, while you approve every payment in your command centre.",
        ],
      },
      {
        heading: "How do you stay in control of an AI agent system?",
        paragraphs: [
          "Your command centre shows what every agent has done, and high-impact actions wait there until a person approves them. Each Aygency agent has limited access, full logs record every agent's activity, you can pause or stop an agent instantly, and written red lines set boundaries that agents cannot cross. The UK Information Commissioner's Office (ICO) describes an AI agent as combining a language model with tools and memory, and confirms that existing data protection rules apply when agents process personal data.",
        ],
        links: [
          { href: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/the-ico-s-call-for-evidence-on-agentic-ai/about-agentic-ai/", label: "ICO: About agentic AI" },
        ],
      },
      nextStep(
        "Next step",
        "Tell Aygency about the back-office work that takes up the most time, and we will show you how back-office agents would fit into your existing workflow.",
        "/services/back-office-agents",
        "Back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Can we keep using chatbots alongside an AI agent system?",
        a: "Yes. Your team can keep using a chatbot for one-off questions, research and drafting, while an AI agent system handles recurring work that moves between emails, documents and business software.",
      },
      {
        q: "Do we need to change our software to use an AI agent system?",
        a: "No. Aygency slots AI agents into your existing workflows and connects them to the software your team already uses.",
      },
      {
        q: "How does an AI agent system handle personal data?",
        a: "Aygency handles personal data with a privacy-first approach and GDPR-aligned practices, and a data processing agreement (DPA) is available.",
      },
    ],
  },
  {
    slug: "back-office-tasks-ai-agents-can-take-over",
    title: "Which back-office tasks can AI agents take over in a small business?",
    excerpt:
      "AI agents can take over most of the repetitive back-office tasks in a small business: data entry, invoices, bank reconciliation, chasing documents, client onboarding, reporting and scheduling. If your team does it the same way every week, an agent can usually do it faster and more consistently, while you approve anything high-impact. That is where Aygency starts.",
    metaDescription:
      "AI agents can take over repetitive back-office work in a small business: data entry, invoices, reconciliation, document chasing, reporting and scheduling.",
    date,
    updated: "22 December 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "The tasks agents handle best",
        paragraphs: [
          "Document processing and data entry: reading invoices, receipts, forms and contracts, and putting the right details into the right system. Invoice processing and reconciliation: matching payments to invoices, flagging mismatches, and chasing what is overdue. Document chasing and client onboarding: requesting what is missing, following up politely, and filing it when it arrives.",
          "Reporting: pulling numbers from several tools into the weekly or monthly report someone used to build by hand. Scheduling: booking, rebooking and reminding. Inbox triage: sorting what comes in, answering the routine and routing the rest.",
        ],
      },
      {
        heading: "Which task to hand over first",
        paragraphs: [
          "Pick a task that happens every week, takes real hours, follows a pattern your team already knows and is easy to check. The National Cyber Security Centre advises organisations adopting agentic AI to start small, with low-risk tasks. Sorting incoming documents or drafting a weekly report is a strong first step, with payments and commitments staying behind your approval.",
          "The time adds up quickly. With Aygency, a workflow that took about 4 hours a week now runs in about 12 minutes.",
        ],
        links: [
          { href: "https://www.ncsc.gov.uk/blogs/thinking-carefully-before-adopting-agentic-ai", label: "NCSC: Thinking carefully before adopting agentic AI" },
        ],
      },
      {
        heading: "Admin is where UK businesses put AI to work",
        paragraphs: [
          "The government's AI adoption survey of 3,503 UK businesses, published in October 2026, found that 32% were using at least one AI technology, up from 16% in 2025. Among those using or planning to use AI, administration was the most common place for it, at 81%. Skills were the sticking point: 67% of businesses that had adopted AI said limited skills, expertise or knowledge affected them. That is the gap Aygency fills, by building the agents around your workflow and continuing to run and improve them.",
        ],
        links: [
          { href: "https://www.gov.uk/government/publications/ai-adoption-survey-2026/ai-adoption-survey-report-2026-executive-summary", label: "GOV.UK: AI adoption survey report 2026" },
        ],
      },
      {
        heading: "How Aygency decides where to start",
        paragraphs: [
          "We map how the work actually runs, including the handoffs and workarounds nobody writes down. That shows where time really goes and which bottleneck is holding the business back most. We build agents for that first, then add more as the business grows.",
          "Each agent is designed around your existing workflow and connects to the software you already use, so your team keeps working the way it does today. The admin simply stops landing on their desks.",
        ],
        links: [
          { href: "/insights/ai-agents-without-documented-processes", label: "Can AI agents work if our processes are not written down?" },
          { href: "/insights/ai-agent-invoice-processing", label: "Can an AI agent process supplier invoices end to end?" },
          { href: "/insights/ai-agent-credit-control-chasing", label: "Can an AI agent chase unpaid invoices without upsetting my customers?" },
          { href: "/insights/ai-agent-bank-reconciliation", label: "Can an AI agent reconcile our bank transactions every day?" },
          { href: "/insights/ai-agent-crm-updates", label: "Can an AI agent keep our CRM up to date after every call and email?" },
          { href: "/insights/ai-agent-appointment-scheduling", label: "Can an AI agent book and reschedule client appointments for us?" },
          { href: "/insights/ai-agent-payroll-inputs", label: "Can an AI agent prepare our payroll inputs for the accountant?" },
          { href: "/insights/how-ai-agents-help-businesses-scale", label: "How do AI agents help businesses scale?" },
          { href: "/insights/admin-assistant-vs-ai-agents", label: "Should I hire an admin assistant or use AI agents?" },
          { href: "/insights/ai-agent-new-supplier-checks", label: "Can an AI agent check a new supplier's details before we pay them?" },
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "A new client signs. The onboarding agent sends the welcome pack, requests the documents you need, chases them until they arrive, checks they are complete and files them. Your team sees a finished file rather than a to-do list. Anything unusual is flagged in the command centre for a person to look at.",
        ],
      },
      {
        heading: "Where a person still decides",
        paragraphs: [
          "Payments, refunds and anything that commits the business are high-impact, so we build owner approval into those steps. The agent prepares everything; you approve in one click. Strategy and relationships stay with your people, who now have the time for them.",
        ],
      },
      nextStep(
        "Next step",
        "Aygency's back-office agents take on the operations and admin first. Find out what they would take off your team's plate.",
        "/services/back-office-agents",
        "Back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Is my business too small for back-office agents?",
        a: "Fit depends on how much repetitive work your team does, not headcount. If the same tasks eat hours every week, there is usually a strong case to start.",
      },
      {
        q: "Will I need new software?",
        a: "No. Agents connect to the systems you already use, so there is nothing new for your team to learn.",
      },
      {
        q: "Which back-office task should we hand over first?",
        a: "The one that takes the most hours, follows a clear pattern and is easy to check. We map your workflows with you to find it, then add agents as the business grows.",
      },
    ],
  },
  {
    slug: "do-ai-agents-change-how-your-team-works",
    title: "Do AI agents mean changing how my team works?",
    excerpt:
      "No. Aygency designs agents around the way your business already runs, so your team keeps the tools and routines they know. The difference is that the repetitive work stops landing on their desks. Day to day, it feels like gaining a very fast colleague, not learning a new system.",
    metaDescription:
      "No. Aygency designs AI agents around how your business already runs, so your team keeps its tools and routines while the repetitive work leaves their desks.",
    date,
    readTime: "4 min read",
    content: [
      {
        heading: "Why most technology projects disrupt teams",
        paragraphs: [
          "Most software asks the business to change to fit the product. New screens, new processes, new habits, and weeks of retraining before anything gets better. That friction is why so many tools end up half used.",
          "Aygency works the other way round. We fit the agents to the business, not the business to the agents.",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "We start by learning your real workflows: who does what, which tools they use, where work gets handed over, and where it gets stuck. Then we design agents that slot into those exact steps. They read the same inbox, update the same CRM and spreadsheets, and follow the same rules your team already follows.",
          "Your people keep working where they work today. The only new thing is the command centre, one place where you can see what the agents have done and approve anything high-impact.",
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "A team member used to spend each morning sorting enquiries and copying details into the CRM. Now the enquiries arrive already sorted, logged and answered where the answer is routine. Anything that needs a person is waiting for them with the context attached. They do the part of the job that needs them, and skip the rest.",
        ],
        links: [
          { href: "/insights/ai-agent-crm-updates", label: "Can an AI agent keep our CRM up to date after every call and email?" },
          { href: "/insights/what-is-an-ai-agent-system", label: "What is an AI agent system, and how is it different from a chatbot?" },
        ],
      },
      {
        heading: "What does change, for the better",
        paragraphs: [
          "There is a short period at the start where we ask questions and watch how work flows. After that, the main change is time: hours back each week for the work that grows the business. We include training and ongoing support, so the team is confident from the first week.",
        ],
      },
      nextStep(
        "Next step",
        "See how an Aygency system fits around an existing operation, then talk to us about yours.",
        "/system",
        "See the system",
      ),
    ],
    faqs: [
      {
        q: "Will my team need to learn new software?",
        a: "No. Agents work inside the tools you already use. The only addition is a simple command centre for seeing what agents did and approving high-impact actions.",
      },
      {
        q: "Will AI agents replace my staff?",
        a: "Agents take the repetitive work so your people can focus on clients, decisions and growth. Many businesses use them to grow without adding the next admin hire.",
      },
      {
        q: "How much of our time does setup take?",
        a: "We need time with the people who know the workflows at the start. After that, your main input is approving high-impact actions and telling us what to improve.",
      },
    ],
  },
  {
    slug: "how-ai-agents-help-businesses-scale",
    title: "How do AI agents help businesses scale?",
    excerpt:
      "AI agents help businesses scale by removing the bottlenecks that force them to hire before they can grow. They take on the back-office work that grows with every new customer, such as invoices, documents, data entry and reporting, so volume can rise without landing on your team. Aygency builds agents around your real workflows, starting with the back office, so growth is set by ambition rather than headcount.",
    metaDescription:
      "AI agents help businesses scale by clearing the back-office bottlenecks that force a hire before growth. How it works, and where to start.",
    date,
    updated: "1 December 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "Why growth turns into hiring",
        paragraphs: [
          "Every new customer brings more invoices, more documents, more follow-ups and more questions. That work grows in step with the business, so at some point the team is full and growth waits for the next hire to be found, trained and up to speed. The ceiling is rarely demand. It is how much admin your people can carry.",
        ],
      },
      {
        heading: "How AI agents lift the ceiling",
        paragraphs: [
          "Agents take on repeatable work at any volume, to the same standard on the busiest day as the quietest. Each one owns a role, like an employee, but works faster and slots into the tools and steps your team already uses. When the work doubles, the agents absorb it and your people stay on the parts of the job that need a person.",
          "This is where time comes back fastest. In one deployment, a workflow that took about 4 hours a week now runs in about 12 minutes.",
        ],
      },
      {
        heading: "Hiring vs AI agents as volume grows",
        paragraphs: [
          "Adding capacity: a new hire means recruiting, onboarding and training. A new agent is designed around a workflow you already run and joins the system alongside the others.",
          "Handling busy periods: people have fixed hours. Agents keep pace with the volume, so a busy month does not become a backlog.",
          "Keeping know-how: when a person moves on, their knowledge often goes with them. With Aygency, what the system learns about your business stays in your Business Brain.",
          "Staying in control: every agent reports into one command centre, where high-impact actions wait for your approval.",
        ],
      },
      {
        heading: "Why Aygency starts with the back office",
        paragraphs: [
          "The back office is where most bottlenecks live, and UK businesses are already moving the same way. In the UK government's AI adoption survey 2026, administration was the most common area where AI was embedded in day-to-day operations (81% of businesses using or planning to use AI), and automating tasks (57%) and embedding AI into existing systems (54%) were among the main areas of planned investment. The ONS found that, of businesses with 10 or more employees using AI in September 2026, 38% said administrative and clerical roles were the most affected.",
          "Once the back office runs itself, we put agents to work on growth: finding prospects, reaching out in your voice and making sure no enquiry goes unanswered.",
        ],
        links: [
          { href: "https://www.gov.uk/government/publications/ai-adoption-survey-2026/ai-adoption-survey-report-2026-executive-summary", label: "GOV.UK: AI adoption survey 2026" },
          { href: "https://www.ons.gov.uk/businessindustryandtrade/business/businessservices/bulletins/businessinsightsandimpactontheukeconomy/8october2026", label: "ONS: Business insights, 8 October 2026" },
          { href: "/insights/which-department-to-automate-first", label: "Which part of my business should I hand to AI agents first?" },
          { href: "/insights/back-office-tasks-ai-agents-can-take-over", label: "Which back-office tasks can AI agents take over?" },
          { href: "/insights/admin-assistant-vs-ai-agents", label: "Should I hire an admin assistant or use AI agents?" },
        ],
      },
      {
        heading: "Scaling with full control",
        paragraphs: [
          "Growing fast works best when you keep the final say. Every Aygency system has human approval before high-impact actions, limited access for each agent, full logs of what every agent did, the ability to pause or stop any agent instantly, and written red lines agents cannot cross. It is privacy-first and GDPR-aligned, with a DPA available. As the business grows we add agents and keep tuning the system, so it gets better as it gets bigger.",
        ],
      },
      nextStep(
        "Next step",
        "Back-office agents give you the capacity of a bigger team without building one. See what they take on, or talk to us about where your business is capped today.",
        "/services/back-office-agents",
        "Back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Can AI agents help a business grow without hiring?",
        a: "Yes, for the repetitive work that grows with every customer. Agents absorb the extra volume, so the people you do hire can win and serve clients instead of keeping up with admin.",
      },
      {
        q: "Should we start with lead generation or the back office?",
        a: "The back office. Clearing it first means new business lands on an operation that can handle it, then lead generation agents add growth on top.",
      },
      {
        q: "What happens to the system as we keep growing?",
        a: "We add agents as new bottlenecks appear and keep improving the ones already running. A CEO Agent reads across the operation and points to the next constraint before it slows you down.",
      },
    ],
  },
  {
    slug: "ai-agents-vs-zapier-make-n8n",
    title: "AI agents vs Zapier, Make or n8n: which does my business need?",
    excerpt:
      "Use Zapier, Make or n8n when a task follows the same fixed steps every time. Use AI agents when the work needs reading, judgement and follow-up, such as messy invoices, client replies or exceptions. Most growing businesses get the best result from both, and an Aygency agent system puts each tool where it fits, then runs and improves the whole thing for you.",
    metaDescription:
      "Zapier, Make or n8n suit one fixed task. If you want the judgement, exceptions and follow-up handled too, your business needs AI agents. Here is how to choose.",
    date,
    updated: "10 November 2026",
    readTime: "5 min read",
    content: [
      {
        heading: "The short answer",
        paragraphs: [
          "Zapier, Make and n8n move data between apps when something happens. AI agents do the work in between: they read what arrived, decide what it needs, act, and check the result. The question is not which one wins. It is which steps of your process need a rule and which need a capable pair of hands.",
        ],
      },
      {
        heading: "What Zapier, Make and n8n do well",
        paragraphs: [
          "They connect apps with fixed rules. When a form is submitted, add a row. When a deal closes, post a message. For simple, predictable hand-offs they are fast to set up and dependable, and we use n8n ourselves for exactly that kind of step.",
        ],
      },
      {
        heading: "Where fixed rules run out",
        paragraphs: [
          "Real work is rarely that tidy. An invoice arrives in an odd format. A client replies with a question instead of the document you asked for. A supplier changes a price. A rule either stops or quietly does the wrong thing, and someone on your team picks it up. Each exception becomes another rule to build and maintain.",
        ],
      },
      {
        heading: "What AI agents add",
        paragraphs: [
          "Agents handle the messy inputs and the exceptions, follow your policies, and keep a process moving end to end. Each one owns a role, like an employee, and a CEO Agent watches across all of them. Anything high-impact, such as a payment or a message to a customer, waits in your command centre for a person to approve.",
        ],
        links: [
          { href: "/insights/what-is-an-ai-agent-system", label: "What is an AI agent system, and how is it different from a chatbot?" },
        ],
      },
      {
        heading: "How to decide, step by step",
        paragraphs: [
          "Use an automation tool when: the input always looks the same, the steps never change, and nobody needs to read or judge anything. Examples are copying form entries into a CRM, posting a sale to a team channel, or saving attachments to a folder.",
          "Use an AI agent when: the input varies, the right action depends on what it says, or the task needs a follow-up. Examples are processing supplier invoices, chasing missing documents, triaging an inbox, onboarding a new client, or preparing a weekly report from several tools.",
          "Use both when: a process has simple hand-offs and judgement steps mixed together, which is most of them. The automation moves the data and the agent does the thinking.",
        ],
      },
      {
        heading: "Why most businesses end up with both",
        paragraphs: [
          "Keep the automations that already work. Put agents on the steps your team still does by hand because a rule could not cope. That is how the bottlenecks clear without ripping anything out, and it is how Aygency designs every system: around your real workflows and the tools you already use.",
          "The other difference is who looks after it. With Aygency you are not maintaining a web of flows yourself. We operate the system, watch how it performs, and keep improving it as your business changes.",
        ],
      },
      nextStep(
        "Next step",
        "Read how automation and agent systems differ in more depth, then talk to us about which parts of your business need which.",
        "/insights/automation-vs-agent-systems",
        "Automation vs agent systems",
      ),
    ],
    faqs: [
      {
        q: "Can AI agents work alongside our existing Zapier, Make or n8n automations?",
        a: "Yes. We keep the automations that work and put agents on the steps that need judgement, so nothing you have built goes to waste.",
      },
      {
        q: "Is n8n or Zapier with an AI step the same as an AI agent?",
        a: "Not quite. An AI step inside a fixed flow helps with one task. An agent system coordinates specialist agents across a whole process, remembers context, asks for approval on high-impact actions, and is run and improved by Aygency.",
      },
      {
        q: "When is Zapier, Make or n8n enough on its own?",
        a: "When every input looks the same and the steps never change. If your team still fixes exceptions by hand or follows up manually, that is the point where an agent adds real capacity.",
      },
    ],
  },
  {
    slug: "admin-assistant-vs-ai-agents",
    title: "Should I hire an admin assistant or use AI agents?",
    excerpt:
      "Use AI agents for the repetitive admin and hire people for the work that needs a person. Agents take on inbox triage, document chasing, data entry, invoicing and reporting at any volume, slot into the tools you already use, and ask before anything high-impact. Your next hire can then be someone who wins or serves clients, not another pair of hands for admin.",
    metaDescription:
      "Use AI agents for repetitive admin and hire people for work that needs a person. A side-by-side comparison, with the safeguards that keep you in control.",
    date,
    updated: "8 December 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "What does hiring an admin assistant involve?",
        paragraphs: [
          "More than the salary. GOV.UK's step-by-step guide for employing someone for the first time covers checking National Minimum Wage, National Insurance, sick pay and pension contributions, registering with HMRC and setting up PAYE, workplace pension duties and Employers' Liability insurance, before you recruit at all. Then comes onboarding and training, and a role with fixed hours, holidays and a notice period.",
          "Staffing costs are also front of mind for many firms: in November 2026, 36% of UK businesses with 10 or more employees told the ONS they expect staffing costs to rise over the next three months.",
        ],
        links: [
          { href: "https://www.gov.uk/employing-staff", label: "GOV.UK: Get ready to employ someone for the first time" },
          { href: "https://www.ons.gov.uk/businessindustryandtrade/business/businessservices/bulletins/businessinsightsandimpactontheukeconomy/3december2026", label: "ONS: Business insights, 3 December 2026" },
        ],
      },
      {
        heading: "Admin assistant vs AI agents, side by side",
        paragraphs: [
          "Getting started: an assistant is recruited, onboarded and trained. An agent is designed around a workflow you already run and slots into your existing tools.",
          "Capacity: an assistant has a set number of hours. Agents keep pace with the volume, so a busy week does not become a backlog.",
          "Consistency: people vary from day to day. Agents follow your process the same way every time and escalate anything unusual.",
          "Know-how: when an assistant moves on, their knowledge often goes too. With Aygency, what the system learns stays in your Business Brain.",
          "Best at: people win on relationships, judgement and presence. Agents win on structured, repeatable work at any hour.",
        ],
      },
      {
        heading: "What can AI agents take off your desk?",
        paragraphs: [
          "The work an admin hire is usually brought in for: sorting the shared inbox and answering routine messages, chasing missing documents, entering data, processing invoices, booking and confirming appointments, and preparing the weekly report. Anything sensitive or unusual is flagged for a person.",
          "The time adds up. A single deployed agent saved a business over 100 hours of work, and in another deployment a workflow that took about 4 hours a week now runs in about 12 minutes.",
        ],
        links: [
          { href: "/insights/back-office-tasks-ai-agents-can-take-over", label: "Which back-office tasks can AI agents take over?" },
          { href: "/insights/which-department-to-automate-first", label: "Which part of my business should I hand to AI agents first?" },
          { href: "/insights/how-ai-agents-help-businesses-scale", label: "How do AI agents help businesses scale?" },
          { href: "/insights/ai-agent-appointment-scheduling", label: "Can an AI agent book and reschedule client appointments for us?" },
        ],
      },
      {
        heading: "When is a person the right answer?",
        paragraphs: [
          "When the role is built on relationships and judgement, like greeting clients or handling a difficult conversation. Agents support those people by clearing the admin around them, and where a decision needs a human, the approval is built into the workflow.",
        ],
      },
      {
        heading: "How do you stay in control?",
        paragraphs: [
          "Every agent reports into one command centre. Aygency builds in human approval before high-impact actions, limited access for each agent, full logs of what every agent did, the ability to pause or stop any agent instantly, and written red lines agents cannot cross. It is privacy-first and GDPR-aligned, with a DPA available, and Aygency runs and improves the system for you.",
        ],
      },
      nextStep(
        "Next step",
        "See how Aygency's back-office agents take on the admin, then talk to us before you post the job advert.",
        "/services/back-office-agents",
        "Back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Should a small business hire an admin assistant or use AI agents?",
        a: "Use AI agents for repetitive admin such as inbox triage, document chasing, data entry and invoicing, and hire people for work built on relationships and judgement. Many businesses do both, with agents clearing the admin so people focus on clients.",
      },
      {
        q: "Can AI agents work alongside an existing assistant?",
        a: "Yes. Agents slot into the tools and steps your team already uses, take the repetitive work, and hand anything that needs a person to your assistant with the context attached.",
      },
      {
        q: "Do AI agents need managing like an employee?",
        a: "No. Aygency runs, monitors and improves the system. Your part is approving high-impact actions in the command centre and telling us what to improve.",
      },
    ],
  },
  {
    slug: "how-to-stay-in-control-of-ai-agents",
    title: "How do I stay in control of what AI agents do?",
    excerpt:
      "You stay in control of what AI agents do by deciding up front what each agent may do on its own, approving every high-impact action before it happens, and seeing every action in one command centre. With Aygency, each agent gets only the access its job needs, every action is logged, written red lines set what agents can never do, and any agent can be paused or stopped instantly.",
    metaDescription:
      "Stay in control of AI agents: approve high-impact actions first, limit each agent's access, log every action, set red lines and pause any agent instantly.",
    date,
    updated: "15 December 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "The five controls that keep you in charge",
        paragraphs: [
          "Human approval before high-impact actions: payments, refunds, messages to important clients and anything that commits the business are prepared by the agent and wait for a person to approve, edit or decline.",
          "Limited access per agent: each agent is set up like a new employee with a clear role, and gets only the tools and data that role needs.",
          "Full logs: every action is recorded, so you can see what each agent did, why, and what it is waiting on.",
          "Written red lines: before anything goes live, we agree with you in writing what agents can do alone, what needs approval, and what they must never do.",
          "Pause or stop instantly: any agent can be paused or stopped the moment you choose.",
          "Every system is also privacy-first, with GDPR-aligned data handling and a DPA available.",
        ],
        links: [
          { href: "/insights/ai-agent-permissions-for-small-business", label: "What should an AI agent be allowed to do without asking?" },
          { href: "/insights/are-ai-agents-safe-with-business-data", label: "Is it safe to give AI agents access to my business data?" },
        ],
      },
      {
        heading: "How the command centre works",
        paragraphs: [
          "Every Aygency system runs from one command centre: a single home for your people and your agents. The agents slot into the tools your team already uses, and the command centre brings their work into one view. Routine work runs on its own. Anything high-impact lands there for the right person to check.",
        ],
      },
      {
        heading: "What UK guidance says about oversight",
        paragraphs: [
          "The UK National Cyber Security Centre's blog on managing the cyber risk of agentic AI (20 August 2026) describes three levels of oversight: human in the loop, where people approve actions before they happen; human on the loop, where people monitor and can step in; and human out of the loop. It advises documenting red lines, making sure approvals are guaranteed and gated, logging agent activity, and always being able to halt an agent immediately. Every Aygency system is built on those controls.",
          "The ICO's guidance on AI and data protection adds a test: if a reviewer just agrees with the system without judgement or challenge, the decisions are effectively solely automated, so reviewers need the authority to override the AI's output. That is why our agents attach their reasoning and context to each high-impact action, so the person approving can genuinely check, change or decline it.",
        ],
        links: [
          { href: "https://www.ncsc.gov.uk/blogs/managing-the-cyber-risk-of-agentic-ai", label: "Read the NCSC blog on agentic AI" },
          { href: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/how-do-we-ensure-individual-rights-in-our-ai-systems/", label: "Read the ICO guidance on human oversight" },
          { href: "/insights/human-in-the-loop-vs-on-the-loop-ai-agents", label: "Human in the loop or human on the loop: which do my AI agents need?" },
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "An Outreach agent drafts follow-ups to warm leads. Routine ones go out under the rules you agreed. The note to your largest prospect waits in the command centre until you approve it.",
          "Control does not have to cost the time you are trying to save. In one deployment, a workflow that took about 4 hours a week now runs in about 12 minutes.",
        ],
      },
      {
        heading: "Start careful, then hand over more",
        paragraphs: [
          "Most businesses start with tighter approvals and widen them for low-risk, reversible work once an agent has proved itself. You decide the pace, and high-impact actions can stay with a person for good. Where a situation is new or unclear, agents escalate rather than guess.",
        ],
        links: [
          { href: "/insights/what-happens-after-ai-agents-go-live", label: "What happens after an AI agent goes live?" },
        ],
      },
      nextStep(
        "Next step",
        "Read how Aygency keeps every system safe and in your hands, then talk to us about the controls your business needs.",
        "/trust",
        "How we keep you in control",
      ),
    ],
    faqs: [
      {
        q: "Will AI agents send emails or make payments without my approval?",
        a: "Not unless you have agreed they can. Payments, refunds and messages to important clients are high-impact, so the agent prepares them and a person approves them in the command centre first.",
      },
      {
        q: "Can I stop an AI agent straight away?",
        a: "Yes. Any Aygency agent can be paused or stopped instantly, and full logs show exactly what it did up to that point.",
      },
      {
        q: "How do I make sure approving is a real check and not a rubber stamp?",
        a: "Each high-impact action arrives with the agent's reasoning and context attached, so the person approving can check it, edit it or decline it. The ICO says reviewers need the authority to override an AI system's output for human oversight to be meaningful.",
      },
    ],
  },
  {
    slug: "are-ai-agents-safe-with-business-data",
    title: "Is it safe to give AI agents access to my business data?",
    excerpt:
      "Yes, when the system is built privacy-first and every agent is set up like a new employee with a clear role. With Aygency, each agent gets only the access its job needs, your data never trains external models, and data handling is GDPR-aligned with a DPA available. Anything high-impact waits for a person to approve, so you keep the final say.",
    metaDescription:
      "Yes, when built privacy-first. Aygency agents get only the access their role needs, your data never trains external models, and a DPA is available.",
    date,
    updated: "17 November 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "What makes it safe",
        paragraphs: [
          "Safety comes from design, not from keeping agents away from your data. An agent that cannot see the work cannot take it off your team, so each agent gets exactly what its role needs, with clear rules around what it can do.",
          "Aygency builds every system privacy-first. Your system and data are kept separate from every other client's. Your data is used only to run your system and never trains external AI models. Data handling is GDPR-aligned, with a data processing agreement (DPA) available.",
        ],
      },
      {
        heading: "Five safeguards in every system",
        paragraphs: [
          "Limited access per agent: each agent reaches only the tools and data its role requires, the way you would set up a new starter.",
          "Human approval before high-impact actions: payments, refunds, client messages and anything hard to undo wait in the command centre for a person to sign off.",
          "Full logs: every action is recorded, so you can see what each agent did.",
          "Written red lines: we agree with you, in writing, what agents must never do, and the system stays inside them.",
          "Pause or stop instantly: any agent can be paused or stopped the moment you choose.",
        ],
      },
      {
        heading: "How this lines up with NCSC guidance",
        paragraphs: [
          "The UK's National Cyber Security Centre (NCSC) advises businesses adopting agentic AI to match autonomy to risk, limit each agent's access, log what agents do, write down red lines and keep the ability to halt an agent at once. Those are the controls Aygency builds in from day one, so following the guidance is the default rather than an extra project.",
        ],
        links: [
          { href: "https://www.ncsc.gov.uk/blogs/managing-the-cyber-risk-of-agentic-ai", label: "Read the NCSC guidance" },
          { href: "/trust#ncsc-guidance", label: "How we line up with it" },
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "Say an accountancy firm wants an agent to chase client documents. The agent can read the shared inbox and the documents folder, and send requests from an approved template. It has no access to payroll and cannot move money, and both are written down as red lines. Replies that need a judgement call wait in the command centre for a person, and every request the agent sends is logged.",
        ],
      },
      {
        heading: "Your part in it",
        paragraphs: [
          "The strongest setups are built together. We work with you on which systems each agent should touch and who approves what, and we document it. If your sector has its own rules, we design around them from the start.",
          "Privacy-first shapes every Aygency system from the first conversation, which is why businesses can hand real work to agents with confidence.",
        ],
      },
      {
        heading: "Related questions",
        paragraphs: [
          "Go deeper on permissions, oversight and human review.",
        ],
        links: [
          { href: "/insights/ai-agent-permissions-for-small-business", label: "What should an AI agent be allowed to do without asking?" },
          { href: "/insights/how-to-stay-in-control-of-ai-agents", label: "How do I stay in control of AI agents?" },
          { href: "/insights/human-in-the-loop-vs-on-the-loop-ai-agents", label: "Human in the loop or on the loop?" },
        ],
      },
      nextStep(
        "Next step",
        "Read how Aygency keeps every system safe and in your hands, then talk to us about your data and the workflows you want to hand over first.",
        "/trust",
        "Trust and security",
      ),
    ],
    faqs: [
      {
        q: "Will my business data be used to train AI models?",
        a: "No. With Aygency, your data is used only to run your system and is never used to train external AI models. Each client's system and data are kept separate from every other client's.",
      },
      {
        q: "How do AI agents handle GDPR?",
        a: "Aygency follows GDPR-aligned data handling, offers a data processing agreement (DPA), and gives each agent only the access its role needs. We work with you on your own responsibilities as data controller.",
      },
      {
        q: "What stops an AI agent doing something it shouldn't?",
        a: "Written red lines agreed with you before go-live, limited access per agent, and human approval before any high-impact action. Every action is logged, and you can pause or stop any agent instantly.",
      },
    ],
  },
  {
    slug: "how-long-to-deploy-ai-agents",
    title: "How long does it take to deploy AI agents in a business?",
    excerpt:
      "With Aygency, the first AI agents are deployed and doing real work within weeks, not months. We start with the one workflow holding the business back most, test it on your real work, and switch it on with human approval in place. More agents follow in phases, and the system keeps improving every month after that.",
    metaDescription:
      "With Aygency, the first AI agents are live within weeks, not months: one workflow first, tested on your real work, then more agents added in phases.",
    date,
    updated: "24 November 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "Weeks, not months, because you start narrow",
        paragraphs: [
          "Deploying AI agents is fast when you do not build everything at once. The first agent takes on one high-value workflow, proves itself on real work, and the next one follows.",
          "Agents also slot into the inbox, CRM, spreadsheets and accounting tools your team already uses, so there is no software migration to finish first.",
        ],
      },
      {
        heading: "The four stages from first call to live agent",
        paragraphs: [
          "Discover: we learn how the work really runs, including the handoffs and workarounds nobody has written down, and find the bottleneck worth removing first.",
          "Design: you see a clear plan of what each agent will do, what it can reach and where approvals sit, and you sign it off before anything is built.",
          "Build and test: we connect the agent to your tools and run it on real work, checking its output before it goes live.",
          "Go live: the agent switches on in the command centre, with high-impact steps waiting for a person to approve. From there we monitor it, tune it and plan the next agent.",
        ],
        links: [
          { href: "/insights/which-department-to-automate-first", label: "Which part of my business should I hand to AI agents first?" },
          { href: "/insights/ai-agents-without-documented-processes", label: "Can AI agents work if our processes are not written down?" },
        ],
      },
      {
        heading: "What decides how fast you go live",
        paragraphs: [
          "The number of workflows, how many systems need connecting, and how quickly the right people can share how things work today. Clear access to tools and a decision-maker who can approve the plan keep things moving fastest.",
        ],
      },
      {
        heading: "Why testing before go-live matters, and what UK guidance says",
        paragraphs: [
          "The Competition and Markets Authority's guidance on using AI agents (GOV.UK, updated 30 October 2026) says a business is responsible for what its AI agent does in the same way as for an employee, even when someone else built it. It asks businesses to test agents before deploying them, keep a human in the loop checking their work, and refine workflows quickly when something is not right. Every Aygency deployment already runs that way: tested on real work first, human approval before high-impact actions, full logs, and the ability to pause or stop any agent instantly.",
          "That is also why a partner who builds and runs the agents shortens the path. In the UK government's AI adoption research (DSIT, 2025), around a third of businesses (32%) reported significant barriers implementing agentic AI, more than for any other type of AI the survey asked about. With Aygency that work sits with us: we design, build, test and operate the agents, and your team approves the plan.",
        ],
        links: [
          { href: "https://www.gov.uk/government/publications/complying-with-consumer-law-when-using-ai-agents/complying-with-consumer-law-when-using-ai-agents", label: "Read the CMA guidance on AI agents" },
          { href: "https://www.gov.uk/government/publications/ai-adoption-research/ai-adoption-research", label: "Read the GOV.UK AI adoption research" },
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "In the first stage, one high-value workflow such as invoice processing or client onboarding goes live in the command centre, with high-impact steps waiting for approval. In one deployment, a workflow that took about 4 hours a week now runs in about 12 minutes. Over the following months more agents join, and the CEO Agent starts reading across all of them.",
        ],
        links: [
          { href: "/insights/ai-agent-invoice-processing", label: "Can an AI agent process supplier invoices end to end?" },
        ],
      },
      {
        heading: "Live is the starting line",
        paragraphs: [
          "Going live is where the value starts, not where our work ends. We keep tuning every system, so it gets better the longer it runs.",
        ],
        links: [
          { href: "/insights/what-happens-after-ai-agents-go-live", label: "What happens after an AI agent goes live?" },
          { href: "/insights/whats-included-in-an-ai-agent-system", label: "What's included in an AI agent system?" },
        ],
      },
      nextStep(
        "Next step",
        "Back-office agents are usually the first to go live, because clearing the back office is what frees a business to scale. See what they take on, or talk to us about your first workflow.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "How long does it take to deploy an AI agent?",
        a: "With Aygency, the first agent is live within weeks, not months. We start with one high-value workflow, test it on your real work, and switch it on with human approval before any high-impact action.",
      },
      {
        q: "Do we have to deploy everything at once?",
        a: "No. We deploy in phases, starting with the biggest bottleneck, and add agents as each one proves itself.",
      },
      {
        q: "What do you need from us to get started?",
        a: "Time with the people who know the workflows, access to the tools involved, and someone who can approve the plan and high-impact actions. You do not need written process documents, because we map the workflow with your team.",
      },
    ],
  },
  {
    slug: "whats-included-in-an-ai-agent-system",
    title: "What's included in an AI agent system from Aygency?",
    excerpt:
      "Everything your business needs for agents to take real work off your team and keep getting better at it. That means discovery of your workflows, a system design you approve, specialist agents, the CEO Agent, your private Brain, a command centre with human approval, connections to the tools you already use, team training, and ongoing running and improvement. You get extra capacity built around how you already work, not another piece of software to manage.",
    metaDescription:
      "An Aygency AI agent system includes discovery, design, specialist agents, the CEO Agent, your Brain, a command centre with approvals, and ongoing improvement.",
    date,
    updated: "3 November 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "Before anything is built",
        paragraphs: [
          "Discovery: we learn how your business really runs, including the handoffs and workarounds nobody writes down, and find the bottlenecks worth removing first. For most businesses that is the back office. Design: you see a clear plan of which agents we will build, what each one does, and where approvals sit, before any work starts.",
        ],
      },
      {
        heading: "The system itself",
        paragraphs: [
          "Specialist agents, each built around one role in your workflow, the way you would brief a new employee. The CEO Agent, included in every system, reading across the operation and telling you what is working, what needs attention and what to do next. Your Brain, a private knowledge layer of how your business runs, which is yours to keep.",
          "A command centre where you see everything the agents have done and approve high-impact actions before they happen. Connections to the tools you already use, so agents slot into existing workflows and nobody has to change how they work.",
        ],
        links: [
          { href: "/insights/what-is-an-ai-agent-system", label: "What is an AI agent system, and how is it different from a chatbot?" },
        ],
      },
      {
        heading: "Once it is live",
        paragraphs: [
          "We run the system for you. That covers monitoring, fixing anything that breaks, handling new edge cases, updating workflows as your business changes, and regular tuning so the agents keep getting better. Your team gets training and a direct line to us for support, and new agents can be added whenever the next bottleneck appears.",
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "A business starts with one back-office workflow, such as client onboarding. The onboarding agent goes live in the command centre, with anything unusual flagged for a person. Once it has proved itself, the next agent follows, perhaps invoicing or reporting, and the CEO Agent begins reading across both. The system grows one bottleneck at a time, always under your approval.",
        ],
      },
      {
        heading: "What shapes the scope",
        paragraphs: [
          "Every system is built for one business, so scope depends on how many workflows you want handled, how complex they are, and how many tools need connecting. Your own software subscriptions stay with you. We agree all of it with you on a call, clearly and up front.",
        ],
      },
      {
        heading: "Why it is built this way",
        paragraphs: [
          "A script is finished the day it ships. An agent system becomes more valuable the longer it runs, because it keeps learning how your business works. That is why running and improving it is part of what you get, not an optional extra.",
        ],
      },
      nextStep(
        "Next step",
        "See how the pieces fit together, then talk to us about what your system would include.",
        "/system",
        "See the system",
      ),
    ],
    faqs: [
      {
        q: "Is the CEO Agent an extra?",
        a: "No. The CEO Agent is included in every system Aygency builds, reading across all of your agents and telling you what to do next.",
      },
      {
        q: "Will my team need to learn new software?",
        a: "No. Agents connect to the tools you already use. The only addition is the command centre, where you see what agents have done and approve high-impact actions.",
      },
      {
        q: "Can we add more agents as we grow?",
        a: "Yes. We start with the biggest bottleneck, usually in the back office, then add agents as the business grows and new work comes into view.",
      },
    ],
  },
  {
    slug: "which-department-to-automate-first",
    title: "Which part of my business should I hand to AI agents first?",
    excerpt:
      "Start with the back office. The repetitive admin, finance and operations work is where most businesses lose the most time, and it is the work that caps how fast you can grow. Clear that bottleneck first and the next one, usually lead generation, gets far easier to take on.",
    metaDescription:
      "Start with the back office. Repetitive admin, finance and operations work is where most businesses lose the most time, so clear it before lead generation.",
    date: "5 November 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "Why the back office comes first",
        paragraphs: [
          "In most growing businesses the back office sets the pace. Every new customer brings more data to key in, more invoices to process, more documents to chase and more reports to pull together. That work grows in step with the business, so growth quietly turns into hiring just to keep up.",
          "It is also the work agents handle best. It is repeatable, it follows rules, and it lives in the tools you already use. That makes it the fastest place to see a return, and the safest place to build trust in the system before agents take on anything customer-facing.",
        ],
      },
      {
        heading: "How to find your biggest bottleneck",
        paragraphs: [
          "The right first step is rarely a whole department. It is the one workflow that costs the most time or holds everything else up. A few questions usually find it:",
          "Where do people do the same task the same way every week? Where does work wait for someone to have a spare hour? Which job would you need to hire for next if the business doubled? Where do small mistakes cost the most to fix? The workflow that appears in more than one answer is usually the place to start.",
        ],
        links: [
          { href: "/insights/ai-agents-without-documented-processes", label: "Can AI agents work if our processes are not written down?" },
          { href: "/insights/how-long-to-deploy-ai-agents", label: "How long does it take to deploy AI agents?" },
          { href: "/insights/how-ai-agents-help-businesses-scale", label: "How do AI agents help businesses scale?" },
          { href: "/insights/admin-assistant-vs-ai-agents", label: "Should I hire an admin assistant or use AI agents?" },
        ],
      },
      {
        heading: "Then lead generation",
        paragraphs: [
          "Once the back office runs itself, lead generation is the natural next step. Agents find the right prospects, write to them in your voice and hand warm conversations to your team. Doing it in this order matters: new demand lands on an operation that can absorb it, instead of piling more work onto the people who were already stretched.",
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "A professional services firm maps how its week really runs and finds that client onboarding is the bottleneck. Forms, document chasing and setting clients up in three systems take up hours that should go on client work. An onboarding agent goes live first, with anything unusual flagged in the command centre for a person to approve. Once it has proved itself, invoicing follows, then reporting, and the CEO Agent starts reading across all three. The system grows one bottleneck at a time.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "Starting small is a strength, not a compromise. One well-built agent around a real workflow does more for a business than a broad rollout that nobody trusts yet. Your team keeps working the way it does today, and each new agent builds on what the system has already learned.",
        ],
      },
      nextStep(
        "Next step",
        "Aygency maps how your business actually runs, starts with the agents that remove the biggest bottleneck, then adds more as you grow. See what back-office agents take on, or talk to us about where your time goes.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Should I start with sales or the back office?",
        a: "Usually the back office. It is where repetitive work piles up fastest and it is what limits growth. Once it runs itself, adding lead generation means new customers land on an operation that can handle them.",
      },
      {
        q: "Do I need to hand over a whole department at once?",
        a: "No. Aygency starts with the single workflow that removes the biggest bottleneck, proves it, then adds agents one step at a time as the business grows.",
      },
      {
        q: "How do I know which workflow to start with?",
        a: "Look for work your team repeats every week, work that waits for someone to be free, and the role you would hire for next. Aygency maps your real workflows on the first call to find it with you.",
      },
    ],
  },
  {
    slug: "ai-agent-permissions-for-small-business",
    title: "What should an AI agent be allowed to do without asking in a small business?",
    excerpt:
      "An AI agent should handle routine, reversible work on its own, prepare anything high-impact for a person to approve, and only have access to the tools its job needs. In practice that means agents read, sort, draft and update freely, while anything that reaches a customer, moves money or deletes data waits for sign-off. Aygency agrees those rules with you before anything goes live, and you can widen them as trust builds.",
    metaDescription:
      "Let AI agents read, sort, draft and update on their own. Anything that reaches a customer, moves money or deletes data should wait for a person to approve.",
    date: "9 November 2026",
    updated: "16 November 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "Three levels of permission",
        paragraphs: [
          "The simplest way to set permissions is to sort every action an agent takes into one of three groups.",
          "Does on its own: reading and sorting incoming email, logging data into your CRM or spreadsheets, matching invoices to orders, drafting replies, preparing reports and chasing internal tasks. This is repeatable work that is easy to check and easy to undo.",
          "Asks first: sending a message to a customer or an important contact, approving a payment or refund, changing a price or a contract, and anything outside the usual pattern. The agent prepares the work in full, with its reasoning attached, so approving takes seconds.",
          "Stays with your team: decisions that rest on judgement, relationships or policy, such as hiring, pricing strategy or a sensitive complaint. Agents bring you the context and you make the call.",
        ],
      },
      {
        heading: "Give each agent only the access its job needs",
        paragraphs: [
          "Agents are built like employees with a clear role, and access follows the role. An Operations agent that processes invoices needs your accounts inbox and accounting tool, not your sales pipeline. A Front-Desk agent that answers enquiries needs your FAQs and booking calendar, not your bank. Separating read, draft and act access keeps every agent focused and every action easy to trace.",
        ],
        links: [
          { href: "/insights/are-ai-agents-safe-with-business-data", label: "Is it safe to give AI agents your business data?" },
          { href: "/insights/how-to-stay-in-control-of-ai-agents", label: "How do I stay in control of what AI agents do?" },
        ],
      },
      {
        heading: "How it works in the command centre",
        paragraphs: [
          "Every Aygency system runs from one command centre, a single home for your people and your agents. Routine work flows through on its own. Anything in the asks-first group lands there for the right person to approve, edit or decline, and every action is recorded, so you can see what each agent did and why.",
          "When an agent meets something new or unclear, it escalates rather than guesses, and that decision becomes part of how it handles the next one.",
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "An agent reads a supplier invoice, matches it to the purchase order and records it in your accounts. That runs on its own. The same invoice has a line that does not match, so the agent drafts a query to the supplier and holds the payment. Both wait in the command centre. Your finance lead checks them, approves the query, and the payment goes once the corrected invoice arrives.",
        ],
        links: [
          { href: "/insights/ai-agent-invoice-processing", label: "Can an AI agent process supplier invoices end to end?" },
          { href: "/insights/ai-agent-credit-control-chasing", label: "Can an AI agent chase unpaid invoices without upsetting my customers?" },
          { href: "/insights/ai-agent-crm-updates", label: "Can an AI agent keep our CRM up to date after every call and email?" },
        ],
      },
      {
        heading: "Start careful, then hand over more",
        paragraphs: [
          "The best systems start with tighter approvals and loosen them where the agent has proved itself on low-risk, reversible work. You decide the pace. High-impact actions can stay with a person for good, and every system can be paused or rolled back whenever you choose.",
          "These controls also line up with the UK NCSC's guidance on agentic AI.",
        ],
        links: [
          { href: "/trust#ncsc-guidance", label: "How we line up with NCSC guidance" },
        ],
      },
      nextStep(
        "Next step",
        "See how Aygency keeps every system safe and in your hands, then talk to us about the rules that fit how your business runs.",
        "/trust",
        "How we keep you in control",
      ),
    ],
    faqs: [
      {
        q: "Will an AI agent send emails to my customers without approval?",
        a: "Only if you have agreed it can. Messages to customers sit in the asks-first group by default, so the agent drafts them and a person approves them in the command centre.",
      },
      {
        q: "Should an AI agent have access to all my business systems?",
        a: "No. Each agent gets only the access its role needs, the same way you would set up a new employee. That keeps every action focused, traceable and easy to review.",
      },
      {
        q: "Can I give agents more freedom later?",
        a: "Yes. Most businesses start with tighter approvals and widen them for low-risk, reversible work once the agent has proved itself. High-impact actions can stay with a person for as long as you like.",
      },
    ],
  },
  {
    slug: "what-happens-after-ai-agents-go-live",
    title: "What happens after an AI agent goes live?",
    excerpt:
      "Going live is where the real value starts. Aygency operates every agent for you, monitors and tunes it, remembers each correction your team makes, and finds the next bottleneck to clear, so the system gets better the longer it runs. Your team keeps working as normal and approves anything high-impact from the command centre.",
    metaDescription:
      "After go-live, Aygency operates and tunes every agent, remembers each correction and finds the next bottleneck, so the system improves the longer it runs.",
    date: "12 November 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "Built once, then it compounds",
        paragraphs: [
          "Most software is at its best on launch day and slowly drifts out of step with the business. An Aygency system works the other way round. It is built once around your real workflows, then it compounds: every week it handles more of the work, sees more of the edge cases and learns more about how your business runs.",
          "That only happens because someone keeps running it. We stay on as your AI growth partner and operate the system for as long as you use it.",
        ],
      },
      {
        heading: "What we do every month",
        paragraphs: [
          "Monitor: we watch every agent, check the quality of its work and catch anything unusual before it becomes a problem.",
          "Tune: as your processes, tools and customers change, we adjust the agents to match, so they never fall behind the way the business actually works.",
          "Remember: when your team corrects or edits something in the command centre, that decision is kept in the Brain and shapes how the agent handles the next one.",
          "Expand: the CEO Agent reads across the whole operation and shows where time is still being lost. We use that to find the next bottleneck and add the agent that clears it.",
        ],
      },
      {
        heading: "What your team does",
        paragraphs: [
          "Very little changes day to day. Agents slot into the tools you already use, routine work flows through on its own, and anything high-impact waits in the command centre for the right person to approve, edit or decline. Your people spend less time on repetitive admin and more on the work that needs their judgement.",
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "An invoicing agent goes live in a growing services business. In the first weeks the finance lead approves most of its work and corrects a handful of unusual supplier formats. Each correction is remembered, so approvals get quicker and exceptions get rarer. Meanwhile the CEO Agent shows that client onboarding is now the slowest part of the week, so an onboarding agent is designed next, building on everything the system already knows.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "The early weeks after launch are the most hands-on, because that is when the agent meets the full variety of your real work. That is a good thing. Every question it asks and every edit your team makes turns into a sharper system, and you can widen what an agent does on its own as it proves itself.",
        ],
        links: [
          { href: "/insights/how-long-to-deploy-ai-agents", label: "How long does it take to deploy AI agents?" },
          { href: "/insights/how-to-stay-in-control-of-ai-agents", label: "How do I stay in control of what AI agents do?" },
        ],
      },
      nextStep(
        "Next step",
        "See how the full Aygency system fits together, from specialist agents to the CEO Agent, the Brain and the command centre, or talk to us about where your time goes today.",
        "/system",
        "See how the system works",
      ),
    ],
    faqs: [
      {
        q: "Do I have to manage my AI agents myself once they are live?",
        a: "No. Aygency operates every agent for you: monitoring, tuning, handling edge cases and adding agents as the business grows. Your team approves high-impact actions from the command centre and carries on working as normal.",
      },
      {
        q: "Do AI agents get better after launch?",
        a: "Yes. Every correction your team makes is remembered in the Brain, and we tune the agents as your business changes, so the system handles more of the work, more accurately, the longer it runs.",
      },
      {
        q: "What happens when the business changes or grows?",
        a: "The system grows with it. We adjust agents when your processes or tools change, and the CEO Agent highlights the next bottleneck so we can add the agent that clears it.",
      },
    ],
  },
  {
    slug: "human-in-the-loop-vs-on-the-loop-ai-agents",
    title: "Human in the loop or human on the loop: which do my AI agents need?",
    excerpt:
      "Most businesses need both, matched to the task. Keep a human in the loop, approving before the agent acts, for anything that reaches a customer, moves money or is hard to undo, and put a human on the loop, watching and stepping in when needed, for routine back-office work. Aygency builds that split into every system from day one, so agents clear the bottleneck while your team keeps the final say on what matters.",
    metaDescription:
      "In the loop means approving before an AI agent acts. On the loop means watching and stepping in. Most businesses need both, matched to the risk of each task.",
    date: "16 November 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "What the two terms mean",
        paragraphs: [
          "The UK's National Cyber Security Centre (NCSC) sets out three levels of oversight in its guidance on agentic AI. Human in the loop: a person approves actions before they happen. Human on the loop: a person monitors actions and can step in if needed. Human out of the loop: the AI acts with no human review.",
          "For a growing business the useful question is not which level to pick for the whole system. It is which level fits each task.",
        ],
        links: [
          { href: "https://www.ncsc.gov.uk/blogs/managing-the-cyber-risk-of-agentic-ai", label: "Read the NCSC guidance" },
        ],
      },
      {
        heading: "Which tasks need which",
        paragraphs: [
          "In the loop: sending a message to a customer or an important contact, approving a payment or refund, changing a price or a contract, deleting data, and anything outside the usual pattern. The agent prepares the work in full and a person signs it off.",
          "On the loop: reading and sorting email, logging data into your CRM or spreadsheets, matching invoices to orders, drafting replies, preparing reports and chasing internal tasks. The agent gets on with it and a person reviews what was done.",
          "A simple test works for almost every task. If the action reaches someone outside the business, moves money or is hard to undo, keep a person in the loop. If it is routine, easy to check and easy to reverse, on the loop is enough.",
        ],
      },
      {
        heading: "Why on the loop is where the time comes back",
        paragraphs: [
          "If every action waited for sign-off, the owner would simply become the new bottleneck. The value of agents comes from routine work flowing through on its own, with approvals saved for the decisions that deserve them. That is how agents clear the back office and let the business grow without hiring just to keep up.",
        ],
      },
      {
        heading: "How it works in the command centre",
        paragraphs: [
          "Every Aygency system runs both modes from one command centre, a single home for your people and your agents. In-the-loop work lands there with the agent's reasoning attached, so the right person can approve, edit or decline it in seconds. On-the-loop work is recorded as it happens, so you can see what each agent did and why.",
          "Before anything goes live, we agree with you which actions sit in which group and who approves them, built around how your business already works.",
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "An accounts agent goes live in a growing services business. For the first few weeks, the finance lead approves every invoice it matches and records. Once the work has proved reliable, routine matching moves on the loop: the agent handles it, and the finance lead reviews the record and steps in on anything unusual. Supplier payments and messages to clients stay in the loop for good.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "Starting in the loop and widening over time is the strongest way to build trust in a system. You set the pace, autonomy grows only where an agent has proved itself on low-risk, reversible work, and high-impact actions can stay with a person for as long as you like. Every system can also be paused whenever you choose.",
        ],
        links: [
          { href: "/insights/are-ai-agents-safe-with-business-data", label: "Is it safe to give AI agents your business data?" },
        ],
      },
      nextStep(
        "Next step",
        "See how the Aygency command centre puts approvals and oversight in one place, or talk to us about which of your workflows suit each level.",
        "/services/command-centre",
        "See the command centre",
      ),
    ],
    faqs: [
      {
        q: "What is the difference between human in the loop and human on the loop?",
        a: "In the loop means a person approves an action before the AI agent carries it out. On the loop means the agent acts on its own while a person monitors the work and can step in. The NCSC uses the same definitions in its agentic AI guidance.",
      },
      {
        q: "Which tasks should always keep a human in the loop?",
        a: "Anything that reaches a customer or important contact, moves money, changes a price or contract, or deletes data. Aygency agents prepare that work in full and it waits in the command centre for a person to approve.",
      },
      {
        q: "Can an agent move from in the loop to on the loop later?",
        a: "Yes. Most businesses start with tighter approvals and move routine, reversible work on the loop once the agent has proved itself. You decide the pace, and high-impact actions can stay in the loop for good.",
      },
    ],
  },
  {
    slug: "ai-agents-without-documented-processes",
    title: "Can AI agents work if our processes are not written down?",
    excerpt:
      "Yes. AI agents can work even if your processes are not written down, and many growing businesses start exactly there. Aygency learns how the work really runs from the people who do it and from your own past work, builds each agent around that, and the system keeps the process written down for you from then on.",
    metaDescription:
      "Yes. Aygency learns how the work really runs from your team and past work, builds agents around it, and the system keeps the process written down for you.",
    date: "19 November 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "You do not need a manual first",
        paragraphs: [
          "A lot of advice says to document every process before you go near AI. That puts a project most small firms never finish in front of the one that would give them their time back. In a growing business the real process lives in people's heads, inboxes and spreadsheets.",
          "Not knowing what to hand over is normal. The UK government's 2025 AI adoption survey of 3,500 businesses found the most common barriers to adopting AI were a lack of identified need (71%) and limited AI skills, expertise and knowledge (60%). Finding the right workflow and capturing how it runs is the first thing we do, so neither has to be solved before you start.",
        ],
        links: [
          { href: "https://www.gov.uk/government/publications/ai-adoption-research/ai-adoption-research", label: "Read the GOV.UK AI adoption survey" },
        ],
      },
      {
        heading: "How Aygency captures the way work really runs",
        paragraphs: [
          "We map each workflow with the people who do it, including the handoffs, workarounds and exceptions nobody writes down, and look at real examples from your own documents, data and history.",
          "That becomes the agent's brief, held in your Brain, a private knowledge layer of how your business runs, which is yours to keep. Every agent is then built and tested against your own historical data, so it learns the job as it is really done, not as a manual says it should be.",
        ],
      },
      {
        heading: "Writing a manual first vs starting with discovery",
        paragraphs: [
          "Writing a manual first: time spent documenting before any time comes back, a record of the process as intended rather than as it runs, and a file that drifts out of date.",
          "Starting with Aygency discovery: the process is captured from real work, the agent is built around it, and the record stays current because every correction your team makes in the command centre is kept in the Brain.",
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "An office manager has handled supplier invoices the same way for years. Some suppliers always need an order number and anything over a set amount goes to the director, but none of it is written down. We walk through recent invoices with her, the invoicing agent is built around exactly that, and anything outside the pattern waits in the command centre for her approval. The process is written down for the first time, and followed every time.",
          "Copying how the best people already work is where the time comes back. In one deployment, a workflow that took about 4 hours a week now runs in about 12 minutes.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "What helps most is time with the people who know the work and access to the tools where it happens. If two people do a task differently, discovery brings it to light, a chance to pick the best version.",
          "When past work includes personal data, the ICO's data minimisation principle applies: personal data should be adequate, relevant and limited to what is necessary for the purpose. Aygency is privacy-first and GDPR-aligned, with a DPA available.",
        ],
        links: [
          { href: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/", label: "Read the ICO guidance" },
        ],
      },
      {
        heading: "Related questions",
        paragraphs: [
          "Go deeper on where to start and how quickly agents go live.",
        ],
        links: [
          { href: "/insights/which-department-to-automate-first", label: "Which part of my business should I hand to AI agents first?" },
          { href: "/insights/back-office-tasks-ai-agents-can-take-over", label: "Which back-office tasks can AI agents take over?" },
          { href: "/insights/how-long-to-deploy-ai-agents", label: "How long does it take to deploy AI agents?" },
          { href: "/insights/ai-agent-invoice-processing", label: "Can an AI agent process supplier invoices end to end?" },
        ],
      },
      nextStep(
        "Next step",
        "Aygency's back-office agents start with the workflow that holds the business back most, built around how your team already works. See what they take on, or talk to us about yours.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Do we need to document our processes before using AI agents?",
        a: "No. Aygency captures how the work really runs during discovery, with the people who do it and real examples of the work, then builds each agent around that. You do not need a manual first.",
      },
      {
        q: "What if different people do the same task in different ways?",
        a: "Discovery shows where the approaches differ, you choose the best version, and the agent follows it every time, with anything unusual sent to a person.",
      },
      {
        q: "Will our processes be written down afterwards?",
        a: "Yes. The workflow each agent follows is held in your Brain, which is yours to keep, and it stays current as your team approves and corrects work in the command centre.",
      },
    ],
  },
  {
    slug: "ai-agent-invoice-processing",
    title: "Can an AI agent process supplier invoices end to end?",
    excerpt:
      "Yes. An AI agent can process supplier invoices end to end, from the moment an invoice lands in your accounts inbox to a checked, matched bill ready in your accounting tool. Aygency builds the agent around how your team already handles invoices, and payment always waits for a person to approve it in the command centre.",
    metaDescription:
      "Yes. An Aygency agent reads, checks and matches supplier invoices and prepares the bill in your accounts, while payment waits for your approval.",
    date: "23 November 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "What end to end looks like",
        paragraphs: [
          "Collect: the agent watches your accounts inbox and picks out invoices and credit notes, setting statements and marketing emails aside. Read: it captures the supplier, invoice number, date, line items, VAT and totals. Check: it matches each invoice to the order and delivery, and spots duplicates and price changes. Query: when a line does not agree, it drafts a message to the supplier. Record: it creates the bill in your accounting tool with the invoice attached. Approve: payment waits for a person.",
          "Nobody retypes anything, and every invoice is handled the same careful way, however busy the month gets.",
        ],
      },
      {
        heading: "By hand vs with an Aygency agent",
        paragraphs: [
          "By hand: someone opens each email, keys the details into the accounts, hunts for the matching order, chases mismatches when they find time, and the pile grows with every new customer.",
          "With an Aygency agent: invoices are read, checked and matched as they arrive, mismatches are queried straight away, and your team opens one screen to approve what is ready. The work scales with the business without another admin hire.",
        ],
      },
      {
        heading: "Working with HMRC's VAT invoice rules",
        paragraphs: [
          "HMRC's VAT guide (Notice 700, section 16.3) lists what a VAT invoice must show, including a sequential number, the time of supply, the supplier's name, address and VAT registration number, and the total VAT chargeable. An invoice agent can check each invoice for those details and flag anything missing before it is recorded.",
          "HMRC's record-keeping notice (VAT Notice 700/21) says that if your software scans invoices into your ledger and the image is retained with all the detail VAT needs, you do not need to keep the original. It also says VAT records should generally be kept for at least 6 years. So we set the agent up to keep the invoice image with each bill it records, and your accountant still decides the VAT treatment.",
        ],
        links: [
          { href: "https://www.gov.uk/guidance/vat-guide-notice-700", label: "Read HMRC VAT Notice 700" },
          { href: "https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021", label: "Read HMRC VAT Notice 700/21" },
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "A supplier invoice arrives by email. The agent reads it, matches it to the purchase order, and sees that one line is priced above the order. It drafts a query to the supplier and holds the bill. Your finance lead checks both in the command centre, approves the query, and the bill moves to payment once the corrected invoice arrives.",
          "This is the kind of repetitive back-office work where the time comes back fastest. A single deployed agent saved a business over 100 hours of work.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "Results are strongest when invoices come into one accounts inbox, so we usually start there and with the suppliers you hear from most. Anything outside the pattern waits in the command centre for a person, so nothing is guessed.",
          "Your team stays in control throughout: human approval before high-impact actions such as paying a supplier, limited access so the invoicing agent only touches the inbox and accounts it needs, full logs of everything it did, the ability to pause or stop it instantly, and written red lines it cannot cross, for example changing a supplier's bank details.",
        ],
      },
      {
        heading: "Related questions",
        paragraphs: [
          "Go deeper on back-office work and how much an agent should do on its own.",
        ],
        links: [
          { href: "/insights/back-office-tasks-ai-agents-can-take-over", label: "Which back-office tasks can AI agents take over?" },
          { href: "/insights/ai-agent-permissions-for-small-business", label: "What should an AI agent be allowed to do without asking?" },
          { href: "/insights/ai-agents-without-documented-processes", label: "Can AI agents work if our processes are not written down?" },
          { href: "/insights/ai-agent-credit-control-chasing", label: "Can an AI agent chase unpaid invoices without upsetting my customers?" },
          { href: "/insights/ai-agent-bank-reconciliation", label: "Can an AI agent reconcile our bank transactions every day?" },
          { href: "/insights/ai-agent-month-end-close", label: "Can an AI agent do our month-end close?" },
          { href: "/insights/ai-agent-expense-claims", label: "Can an AI agent handle staff expense claims?" },
          { href: "/insights/ai-agent-new-supplier-checks", label: "Can an AI agent check a new supplier's details before we pay them?" },
          { href: "/insights/ai-agent-supplier-statement-reconciliation", label: "Can an AI agent match supplier statements to our ledger?" },
        ],
      },
      nextStep(
        "Next step",
        "Invoice processing is often the first job Aygency's back-office agents take on, because it clears a bottleneck that grows with every customer. See what they take on, or talk to us about your invoices.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Can an AI agent pay supplier invoices on its own?",
        a: "No. The agent prepares and checks the bill, and payment waits for a person to approve it in the command centre. Moving money is a high-impact action, so it always needs your sign-off.",
      },
      {
        q: "What happens when an invoice does not match the order?",
        a: "The agent flags the line that does not agree, drafts a query to the supplier and holds the bill. Both wait in the command centre for a person to check and approve.",
      },
      {
        q: "Do we need new accounting software for an invoice agent?",
        a: "No. The agent works inside the accounts inbox and accounting tool you already use, with access limited to what the invoicing job needs.",
      },
    ],
  },
  {
    slug: "ai-agent-credit-control-chasing",
    title: "Can an AI agent chase unpaid invoices without upsetting my customers?",
    excerpt:
      "Yes. An AI agent can chase unpaid invoices without upsetting your customers, because every reminder is written in your tone, timed to your payment terms and stopped the moment a customer pays or replies. Aygency builds the agent around how your team already chases payment, and every message waits for a person to approve it in the command centre before it is sent.",
    metaDescription:
      "Yes. An Aygency agent drafts payment reminders in your tone, stops when a customer pays or replies, and sends nothing until a person approves it.",
    date: "26 November 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "How the agent chases politely",
        paragraphs: [
          "Spot: the agent watches your accounting tool and picks out invoices that have passed their due date. Check: before writing anything, it looks for a payment on the way, a credit note, an open query or an extension someone already agreed, so nobody gets chased for something that is already sorted. Draft: it writes the reminder in your voice, with the invoice number, amount, due date and an easy way to pay. Approve: the draft waits in the command centre for a person. Send and log: once approved, it goes out from your own inbox and is recorded against the customer. Stop: chasing ends the moment the customer pays or replies.",
          "Customers get the same friendly, consistent reminder every time, however busy the month gets, which is exactly what keeps relationships good.",
        ],
      },
      {
        heading: "Chasing by hand vs with an Aygency agent",
        paragraphs: [
          "By hand: someone exports the aged debt list when they find time, writes each email from scratch, forgets who was chased last week, and the tone shifts with how stretched they are.",
          "With an Aygency agent: overdue invoices are spotted the day they fall due, every draft follows the wording and steps you set, replies are matched to the right invoice, and your team approves a short queue in one place. Credit control keeps pace as the customer list grows, without another admin hire.",
        ],
      },
      {
        heading: "Timed to UK payment rules and your own terms",
        paragraphs: [
          "GOV.UK explains that if no payment date is agreed, a payment between businesses is late 30 days after the customer gets the invoice, or after you deliver the goods or service if that is later. Agreed payment dates must usually be within 60 days for business transactions. We set the agent's timing from the terms on your invoices, so reminders only start when a payment is genuinely due.",
          "GOV.UK also sets out statutory interest on late business payments, at 8% plus the Bank of England base rate unless your contract sets a different rate, added by sending a new invoice. Whether and when to use it stays your decision: the agent can prepare the figures, and nothing is added without your approval.",
        ],
        links: [
          { href: "https://www.gov.uk/late-commercial-payments-interest-debt-recovery", label: "Read GOV.UK: when a payment becomes late" },
          { href: "https://www.gov.uk/late-commercial-payments-interest-debt-recovery/charging-interest-commercial-debt", label: "Read GOV.UK: interest on late commercial payments" },
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "An invoice passes its due date on a Monday. The agent checks the inbox, finds no query from the customer, and drafts a short, warm reminder. Your finance lead approves it in the command centre over coffee. On Wednesday the customer replies that payment is going out on Friday, so the agent pauses chasing, notes the promise and checks the account on Friday.",
          "This is the kind of repetitive back-office work where time comes back fastest. In one deployment, a workflow that took about 4 hours a week now runs in about 12 minutes.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "The best results come when you agree the wording and the steps up front, for example a friendly nudge, then a firmer follow-up, then a call from the account owner. Anything outside that pattern, such as a dispute or a request to talk, goes straight to a named person with the full history attached.",
          "Your team stays in control throughout: human approval before high-impact actions such as messaging a customer, limited access so the agent only touches the inbox and accounts it needs, full logs of every message, the ability to pause or stop it instantly, and written red lines it cannot cross, for example never threatening action or adding charges on its own.",
        ],
      },
      {
        heading: "Related questions",
        paragraphs: [
          "Go deeper on finance work and how much an agent should do on its own.",
        ],
        links: [
          { href: "/insights/ai-agent-invoice-processing", label: "Can an AI agent process supplier invoices end to end?" },
          { href: "/insights/back-office-tasks-ai-agents-can-take-over", label: "Which back-office tasks can AI agents take over?" },
          { href: "/insights/ai-agent-permissions-for-small-business", label: "What should an AI agent be allowed to do without asking?" },
          { href: "/insights/ai-agent-bank-reconciliation", label: "Can an AI agent reconcile our bank transactions every day?" },
          { href: "/insights/ai-agent-month-end-close", label: "Can an AI agent do our month-end close?" },
        ],
      },
      nextStep(
        "Next step",
        "Credit control is one of the back-office jobs Aygency's agents take on first, because faster, steadier chasing frees up time and cash for growth. See what back-office agents do, or talk to us about how you chase payment today.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Will the AI agent send reminders without my approval?",
        a: "No. Every reminder waits in the command centre for a person to approve it. Messaging a customer is a high-impact action, so you always see it before it goes.",
      },
      {
        q: "What happens when a customer disputes an invoice?",
        a: "The agent stops chasing that invoice, attaches the customer's message and the full history, and passes it to the person you name in the command centre.",
      },
      {
        q: "Do we need new software for an AI credit control agent?",
        a: "No. The agent works inside the accounting tool and inbox you already use, with access limited to what the chasing job needs.",
      },
    ],
  },
  {
    slug: "ai-agent-bank-reconciliation",
    title: "Can an AI agent reconcile our bank transactions every day?",
    excerpt:
      "Yes. An AI agent can reconcile your bank transactions every day, matching each new bank line to the right invoice, bill or receipt and handing anything that does not fit to a person. Aygency builds the agent around how your books are kept today, so the accounts stay current every morning and nothing is posted or changed without the approval you set in the command centre.",
    metaDescription:
      "Yes. An Aygency agent matches each day's bank lines to invoices, bills and receipts, flags what does not fit and posts nothing without your approval.",
    date: "30 November 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "How daily reconciliation works with an agent",
        paragraphs: [
          "Collect: each morning the agent picks up the new lines from your bank feed. Match: it pairs each line with the invoice, bill, payment or receipt it belongs to, using the references, amounts, dates and the way your team has coded similar lines before. Check: it looks in the accounts inbox for the missing piece, such as a remittance advice or a receipt, before calling anything unmatched. Queue: confident matches and suggested entries wait in the command centre, grouped so a person can approve them in one pass. Flag: anything that does not fit, such as a part payment or an unknown payee, goes to a named person with the evidence attached.",
          "The result is a short daily review instead of a month-end catch-up, and figures you can trust whenever you open the accounts.",
        ],
      },
      {
        heading: "Reconciling by hand vs with an Aygency agent",
        paragraphs: [
          "By hand: lines pile up until someone has a free afternoon, receipts are hunted down weeks later, and cash position is a guess between sessions.",
          "With an Aygency agent: every line is looked at the day it lands, the paperwork is gathered while it is fresh, and your team only deals with the exceptions. Reconciliation keeps pace as transaction volume grows, without another admin hire.",
        ],
      },
      {
        heading: "It builds on what your accounting tool already does",
        paragraphs: [
          "Accounting software is already moving this way. Xero describes its JAX feature as reconciling bank transactions automatically when it is highly confident they match, and otherwise suggesting a match and leaving the transaction for you to reconcile manually. An Aygency agent works alongside tools like this and covers the steps around them: finding the remittance in the inbox, drafting a request to a supplier for a missing receipt, and preparing the explanation your accountant needs.",
          "Good records also matter beyond the books. GOV.UK says a limited company must keep accounting records of all money received and spent, including documents such as bank statements, and keep them for 6 years from the end of the last company financial year they relate to. A daily agent keeps that trail complete as you go.",
        ],
        links: [
          { href: "https://www.xero.com/uk/accounting-software/reconcile-bank-transactions/", label: "Read Xero: automatic bank reconciliation with JAX" },
          { href: "https://www.gov.uk/running-a-limited-company/company-and-accounting-records", label: "Read GOV.UK: company and accounting records" },
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "Forty new lines arrive overnight. By the time your finance lead logs in, most are matched and waiting for approval, two card payments have their receipts attached from the inbox, and one transfer from a customer is flagged because it covers three invoices at once. Approving the queue is quick, and the flagged payment is split correctly by the person who knows the account.",
          "This is the repetitive back-office work where time comes back fastest. In one deployment, a single agent saved a business over 100 hours of work.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "The strongest results come when bank rules, account codes and who approves what are agreed at the start. We capture those during discovery and write them into the agent, so it reconciles the way your bookkeeper or accountant already expects.",
          "Your team stays in control throughout: human approval before high-impact actions such as posting or changing an entry, limited access so the agent only reaches the bank feed, accounts and inbox it needs, full logs of every match, the ability to pause or stop it instantly, and written red lines it cannot cross, for example never moving money or deleting a transaction.",
        ],
      },
      {
        heading: "Related questions",
        paragraphs: [
          "Go deeper on finance work agents can take on.",
        ],
        links: [
          { href: "/insights/ai-agent-invoice-processing", label: "Can an AI agent process supplier invoices end to end?" },
          { href: "/insights/ai-agent-credit-control-chasing", label: "Can an AI agent chase unpaid invoices without upsetting my customers?" },
          { href: "/insights/back-office-tasks-ai-agents-can-take-over", label: "Which back-office tasks can AI agents take over?" },
          { href: "/insights/ai-agent-month-end-close", label: "Can an AI agent do our month-end close?" },
          { href: "/insights/ai-agent-expense-claims", label: "Can an AI agent handle staff expense claims?" },
          { href: "/insights/ai-agent-new-supplier-checks", label: "Can an AI agent check a new supplier's details before we pay them?" },
          { href: "/insights/ai-agent-supplier-statement-reconciliation", label: "Can an AI agent match supplier statements to our ledger?" },
        ],
      },
      nextStep(
        "Next step",
        "Daily reconciliation is one of the back-office jobs Aygency's agents take on first, because current books free up time and make every growth decision clearer. See what back-office agents do, or talk to us about how your books are kept today.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Will the AI agent post entries to our accounts without approval?",
        a: "No. Matches and new entries wait in the command centre until a person approves them, in line with the approval rules you set. Changing your books is a high-impact action, so you always see it first.",
      },
      {
        q: "What happens with a payment the agent cannot match?",
        a: "It looks in the inbox for the missing remittance or receipt first. If it still cannot match the line, it passes it to the person you name with the evidence attached.",
      },
      {
        q: "Do we need new accounting software for a reconciliation agent?",
        a: "No. The agent works with the accounting tool, bank feed and inbox you already use, with access limited to what the reconciliation job needs.",
      },
    ],
  },
  {
    slug: "ai-agent-month-end-close",
    title: "Can an AI agent do our month-end close?",
    excerpt:
      "Yes. An AI agent can do most of the work in your month-end close: checking every account is reconciled, gathering missing bills and receipts, preparing accruals and drafting the month-end pack. Aygency builds it around the checklist your bookkeeper already follows, so the month closes faster and the same way every time, with nothing posted without the approval you set in the command centre.",
    metaDescription:
      "Yes. An Aygency agent runs your month-end checklist, prepares reconciliations, accruals and the pack, and posts nothing without your approval.",
    date: "3 December 2026",
    updated: "3 December 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "What the agent does at month end",
        paragraphs: [
          "Reconcile: it confirms every bank and card line for the month is matched and lists anything still open. Gather: it checks sales invoices, supplier bills and receipts against the month and drafts requests for anything missing, ready for your team to approve. Prepare: it lists costs that belong to the month but are not billed yet, plus prepayments and the adjustments your bookkeeper normally makes, each with its working shown. Check: it compares the profit and loss and balance sheet with last month and flags any unexpected movement. Report: it drafts the month-end pack and an open-items list for your accountant.",
          "Your bookkeeper reviews finished workings instead of building them from scratch.",
        ],
      },
      {
        heading: "Closing by hand vs with an Aygency agent",
        paragraphs: [
          "By hand: the close starts when someone finds the time, missing paperwork is chased well into the new month, and checks vary each time.",
          "With an Aygency agent: the checklist runs the same way every month, chasing starts on day one, and your people focus on the judgement calls. The close keeps pace as the business grows, without adding finance headcount.",
        ],
      },
      {
        heading: "Why a steady monthly close pays off",
        paragraphs: [
          "Section 386 of the Companies Act 2006 requires every company to keep accounting records sufficient to disclose with reasonable accuracy, at any time, its financial position. GOV.UK adds that records such as receipts, invoices and bank statements must be kept for 6 years from the end of the last company financial year they relate to.",
          "An agent-run monthly close keeps those records complete as you go, so the VAT return, the year end and every growth decision start from figures you can trust.",
        ],
        links: [
          { href: "https://www.legislation.gov.uk/ukpga/2006/46/section/386", label: "Read the Companies Act 2006, section 386" },
          { href: "https://www.gov.uk/running-a-limited-company/company-and-accounting-records", label: "Read GOV.UK: company and accounting records" },
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "On the first working day of the month, your finance lead opens the command centre. The bank is matched, two missing supplier bills have already arrived, a draft accrual for an unbilled subscription waits with its working, and one cost line is flagged because it doubled against last month. Approving the queue is quick, and the flag goes to the person who knows the account.",
          "Repetitive back-office work is where time comes back fastest. In one deployment, a workflow that took about 4 hours a week now runs in about 12 minutes.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "The strongest results come when your close checklist, account codes and sign-offs are agreed at the start. We capture those during discovery and write them into the agent, so it closes the month the way your bookkeeper expects, and your accountant keeps the final say on tax and the accounts.",
          "You stay in control throughout: human approval before high-impact actions such as posting a journal, limited access to only the accounts, bank feed and inbox it needs, full logs, the ability to pause or stop it instantly, and written red lines it cannot cross, such as never moving money or changing a closed period.",
        ],
      },
      {
        heading: "Related questions",
        paragraphs: [
          "Go deeper on finance work agents can take on.",
        ],
        links: [
          { href: "/insights/ai-agent-bank-reconciliation", label: "Can an AI agent reconcile our bank transactions every day?" },
          { href: "/insights/ai-agent-invoice-processing", label: "Can an AI agent process supplier invoices end to end?" },
          { href: "/insights/ai-agent-credit-control-chasing", label: "Can an AI agent chase unpaid invoices without upsetting my customers?" },
          { href: "/insights/ai-agent-expense-claims", label: "Can an AI agent handle staff expense claims?" },
          { href: "/insights/ai-agent-vat-return-preparation", label: "Can an AI agent prepare our VAT return figures?" },
          { href: "/insights/ai-agent-year-end-accounts-pack", label: "Can an AI agent prepare our year-end accounts information for the accountant?" },
          { href: "/insights/ai-agent-supplier-statement-reconciliation", label: "Can an AI agent match supplier statements to our ledger?" },
        ],
      },
      nextStep(
        "Next step",
        "Month-end close is one of the back-office jobs Aygency's agents take on first, because current books free up time and make scaling decisions clearer. See what back-office agents do, or talk to us about your month end.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Will the AI agent post journals or close the month without approval?",
        a: "No. Accruals, adjustments and other entries wait in the command centre until a person approves them. Signing off the month stays with your team and your accountant.",
      },
      {
        q: "Does a month-end agent replace our bookkeeper or accountant?",
        a: "No. The agent does the gathering, checking and preparation, so your bookkeeper and accountant spend their time reviewing, advising and making the judgement calls.",
      },
      {
        q: "Do we need new accounting software for a month-end agent?",
        a: "No. The agent works with the accounting tool, bank feed and inbox you already use, with access limited to what the job needs.",
      },
    ],
  },
  {
    slug: "ai-agent-expense-claims",
    title: "Can an AI agent handle staff expense claims?",
    excerpt:
      "Yes. An AI agent can handle staff expense claims from receipt to sign-off: reading each receipt, checking the claim against your expenses policy, spotting duplicates and preparing a tidy batch for a manager to approve. Aygency builds the agent around the policy and approvals you already use, so every claim is checked the same way and nothing is paid without the approval you set in the command centre.",
    metaDescription:
      "Yes. An Aygency agent reads receipts, checks each claim against your policy, flags exceptions for a manager and pays nothing without your approval.",
    date: "7 December 2026",
    updated: "7 December 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "How an agent handles an expense claim",
        paragraphs: [
          "Collect: the agent picks up claims and receipts from wherever your team already sends them, such as an expenses app, a shared inbox or a card feed. Read: it captures the date, supplier, amount and VAT from each receipt. Check: it compares the claim with the receipt and your expenses policy, and spots duplicates, including a receipt claimed twice or already paid on a company card. Code: it suggests the category and VAT treatment the way your bookkeeper normally codes them. Route: claims within policy go to the approving manager as one batch, and anything outside it is flagged with the reason and the receipt attached. Record: once approved, it prepares the entries for your accounting tool.",
          "Managers approve a clear queue instead of checking every receipt by hand.",
        ],
      },
      {
        heading: "Checking claims by hand vs with an Aygency agent",
        paragraphs: [
          "By hand: claims arrive in a monthly rush, receipts are chased one by one, and how closely each claim is checked depends on who has time.",
          "With an Aygency agent: every claim is checked against the same rules the day it arrives, missing receipts are requested straight away, and managers only spend time on the exceptions. Expenses keep pace as the team grows, without another admin hire.",
        ],
      },
      {
        heading: "It follows what HMRC expects from an expenses process",
        paragraphs: [
          "HMRC's guidance on VAT compliance controls for employee expenses lists the checks a good process runs. It says duplicate entries should be detected and queried, that manager authorisation should be required before posting to ledgers, and that a valid VAT invoice or VAT receipt must be held to claim input tax. It also notes that 100% computer-aided checks will gain more assurance than sampling.",
          "An agent makes those checks routine on every claim rather than a sample, and keeps the receipt with each entry so your accountant has the full trail at the VAT return and the year end.",
        ],
        links: [
          { href: "https://www.gov.uk/government/publications/help-with-vat-compliance-controls-guidelines-for-compliance-gfc8/employee-expenses-part-5", label: "Read HMRC on GOV.UK: employee expenses controls" },
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "At the end of the month, twelve people submit claims. By the next morning the approving manager has a batch of checked claims ready to sign off, two people have already been asked for a missing receipt, and one hotel claim is flagged because it sits above the policy limit. The manager approves the batch, decides on the hotel, and the entries are ready for the books.",
          "Repetitive back-office work is where time comes back fastest: a single deployed agent saved a business over 100 hours of work.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "The strongest results come when your expenses policy, limits and approvers are agreed at the start. We capture those during discovery and write them into the agent, so it applies your rules exactly, and your accountant keeps the final say on tax treatment.",
          "You stay in control throughout: human approval before high-impact actions such as approving or paying a claim, limited access to only the expenses, accounts and inbox it needs, full logs of every check, the ability to pause or stop it instantly, and written red lines it cannot cross, such as never moving money.",
        ],
      },
      {
        heading: "Related questions",
        paragraphs: [
          "Go deeper on finance work agents can take on.",
        ],
        links: [
          { href: "/insights/ai-agent-invoice-processing", label: "Can an AI agent process supplier invoices end to end?" },
          { href: "/insights/ai-agent-bank-reconciliation", label: "Can an AI agent reconcile our bank transactions every day?" },
          { href: "/insights/ai-agent-month-end-close", label: "Can an AI agent do our month-end close?" },
          { href: "/insights/ai-agent-vat-return-preparation", label: "Can an AI agent prepare our VAT return figures?" },
          { href: "/insights/ai-agent-payroll-inputs", label: "Can an AI agent prepare our payroll inputs for the accountant?" },
        ],
      },
      nextStep(
        "Next step",
        "Expense claims are one of the back-office jobs Aygency's agents take on first, because they repeat every month and grow with every hire. See what back-office agents do, or talk to us about how expenses run today.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Will the AI agent approve or pay expense claims on its own?",
        a: "No. The agent checks and prepares each claim, and approval and payment wait for the manager you name in the command centre. Paying money out is a high-impact action, so it always needs your sign-off.",
      },
      {
        q: "What happens when a claim breaks our expenses policy?",
        a: "The agent flags it to the right manager with the reason and the receipt attached, so the decision is quick and stays with a person.",
      },
      {
        q: "Do we need new expenses software for an AI agent?",
        a: "No. The agent works with the expenses app, accounting tool and inbox you already use, with access limited to what the job needs.",
      },
    ],
  },
  {
    slug: "ai-agent-vat-return-preparation",
    title: "Can an AI agent prepare our VAT return figures?",
    excerpt:
      "Yes. An AI agent can prepare your VAT return figures every quarter: keeping your sales and purchase records complete, flagging missing receipts and unusual VAT codes, checking the figures against earlier quarters and handing your bookkeeper or accountant a return ready to review. Aygency builds the agent around the Making Tax Digital software and the accountant you already use, and nothing is submitted to HMRC without a person's approval.",
    metaDescription:
      "Yes. An Aygency agent keeps VAT records complete, flags missing receipts and odd codes, and prepares the figures for review. Nothing goes to HMRC unapproved.",
    date: "10 December 2026",
    updated: "10 December 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "How an agent prepares your VAT return figures",
        paragraphs: [
          "Collect: the agent makes sure every sale, bill, receipt and bank line reaches your accounting software. Check: it looks for missing receipts, purchases with no VAT invoice, invoices still in draft and VAT codes that do not fit the supplier or the sale. Chase: it asks the right person for anything missing while the quarter is still open. Compare: it sets each figure against earlier quarters and explains any big swing. Prepare: it hands your bookkeeper or accountant a clean return with a short note of what changed and what still needs a decision.",
        ],
      },
      {
        heading: "Preparing VAT by hand vs with an Aygency agent",
        paragraphs: [
          "By hand: receipts and coding questions pile up until the deadline, then someone clears them in a rush.",
          "With an Aygency agent: records are checked every day, gaps are chased as they appear, and every quarter gets the same checks. The return is ready early, and VAT keeps pace as transactions grow, without another admin hire.",
        ],
      },
      {
        heading: "It works with Making Tax Digital, not around it",
        paragraphs: [
          "HMRC's notice on Making Tax Digital for VAT says all VAT-registered businesses must keep records digitally and file their VAT returns using software. If the digital records are up to date, the software can prepare the return, then asks you to declare the information is correct and confirm you want it submitted. HMRC also says copy and paste between programs does not count as a digital link.",
          "So the agent works inside your existing software to keep the records complete, rather than retyping figures into a separate sheet. Your Making Tax Digital software still works out the return, and the declaration stays with a person.",
        ],
        links: [
          { href: "https://www.gov.uk/government/publications/vat-notice-70022-making-tax-digital-for-vat/vat-notice-70022-making-tax-digital-for-vat", label: "Read HMRC VAT Notice 700/22: Making Tax Digital for VAT" },
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "The quarter closes on a Friday. By Monday the agent has confirmed every bank line is explained, asked two colleagues for missing receipts and flagged one bill coded at the wrong VAT rate. Your accountant settles the coding and approves the return days before the deadline.",
          "Repetitive back-office work is where time comes back fastest. In one deployment, a workflow that took about 4 hours a week now runs in about 12 minutes.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "We agree your VAT scheme, usual coding and who reviews the return during discovery, and write them into the agent. Your accountant keeps the final say on VAT treatment, special schemes and adjustments.",
          "You stay in control throughout: human approval before high-impact actions such as submitting a return or paying HMRC, limited access to only the records and inbox the job needs, full logs of every check, the ability to pause or stop the agent instantly, and written red lines it cannot cross, such as never filing with HMRC on its own.",
        ],
      },
      {
        heading: "Related questions",
        paragraphs: [
          "Go deeper on finance work agents can take on.",
        ],
        links: [
          { href: "/insights/ai-agent-month-end-close", label: "Can an AI agent do our month-end close?" },
          { href: "/insights/ai-agent-invoice-processing", label: "Can an AI agent process supplier invoices end to end?" },
          { href: "/insights/ai-agent-expense-claims", label: "Can an AI agent handle staff expense claims?" },
          { href: "/insights/ai-agent-payroll-inputs", label: "Can an AI agent prepare our payroll inputs for the accountant?" },
          { href: "/insights/ai-agent-year-end-accounts-pack", label: "Can an AI agent prepare our year-end accounts information for the accountant?" },
        ],
      },
      nextStep(
        "Next step",
        "VAT preparation is one of the back-office jobs Aygency's agents take on first: it repeats every quarter and grows with every sale. See what back-office agents do, or talk to us about how your VAT return comes together.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Will the AI agent submit our VAT return to HMRC?",
        a: "No. The agent prepares and checks the figures, and the declaration and submission stay with you or your accountant. Filing a return is a high-impact action, so it always waits for a person's approval.",
      },
      {
        q: "Do we need new software for an AI agent to prepare VAT?",
        a: "No. The agent works with the Making Tax Digital software, bank feed and inbox you already use, with access limited to what the job needs.",
      },
      {
        q: "Does our accountant still review the return?",
        a: "Yes. They get a checked return with a note of anything unusual, so their time goes on the decisions that need their expertise.",
      },
    ],
  },
  {
    slug: "ai-agent-crm-updates",
    title: "Can an AI agent keep our CRM up to date after every call and email?",
    excerpt:
      "Yes. An AI agent can keep your CRM up to date after every call and email: logging each conversation against the right contact, updating deal stages and next steps, flagging records that disagree and drafting follow-ups for your approval. Aygency builds the agent around the CRM, inbox and phone tools your team already uses, so the pipeline stays current without anyone typing up notes at the end of the day.",
    metaDescription:
      "Yes. An Aygency agent logs every call and email to the right CRM record, updates deals and next steps, and drafts follow-ups for your approval.",
    date: "14 December 2026",
    updated: "14 December 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "What the agent does after every call and email",
        paragraphs: [
          "Log: the agent records each email, call and meeting against the right contact, company and deal. Update: it moves deal stages, next steps and key dates in line with what was actually said. Tidy: it spots duplicates, missing details and records that disagree with each other. Follow up: it creates tasks for the right person and drafts the follow-up email, ready for approval. Report: the pipeline stays accurate, so sales meetings start from facts.",
        ],
      },
      {
        heading: "Updating the CRM by hand vs with an Aygency agent",
        paragraphs: [
          "By hand: notes get typed up late, if at all, and the CRM shows only part of the picture.",
          "With an Aygency agent: every conversation is logged within minutes, each update points back to its source, and records stay complete as deals grow, without another admin hire.",
        ],
      },
      {
        heading: "It works inside the CRM you already use",
        paragraphs: [
          "HubSpot's help guide explains that some activities are logged on records automatically, while activities outside HubSpot, such as a meeting not booked through it or a LinkedIn message, can be logged on the record to show the full relationship. That logging is the job that usually slips, and exactly where the agent helps.",
          "The agent uses the fields and stages your team already has. Nobody learns a new system.",
        ],
        links: [
          { href: "https://knowledge.hubspot.com/records/manually-log-activities-on-records", label: "HubSpot: Create or log activities on a record" },
        ],
      },
      {
        heading: "Accurate records support good data protection",
        paragraphs: [
          "A CRM holds personal data, so accuracy matters beyond sales. The ICO's guidance on the UK GDPR accuracy principle says personal data must be accurate and, where necessary, kept up to date, and its checklist asks organisations to record the source of the data they collect.",
          "Every update the agent makes is linked to its source, and a changed phone number or job title is corrected as soon as it appears.",
        ],
        links: [
          { href: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/accuracy/", label: "ICO: Principle (d), accuracy" },
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "A prospect emails to say they want a proposal and a March start. Within minutes the agent logs the email, moves the deal to proposal, sets the date, creates a task and drafts a reply. The account owner approves it in the command centre with one click.",
          "Repetitive admin like this is where time comes back fastest: a single deployed agent saved a business over 100 hours of work.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "In discovery we agree which fields the agent updates on its own and which wait for a person, such as deal value. For calls, it works from the notes or transcript your tools already produce.",
          "You stay in control throughout: human approval before high-impact actions such as sending an email to a customer, limited access to only the records and inbox the job needs, full logs of every update, the ability to pause or stop the agent instantly, and written red lines it cannot cross, such as never deleting a contact.",
        ],
      },
      {
        heading: "Related questions",
        paragraphs: [
          "Go deeper on back-office work and how much an agent should do on its own.",
        ],
        links: [
          { href: "/insights/back-office-tasks-ai-agents-can-take-over", label: "Which back-office tasks can AI agents take over?" },
          { href: "/insights/ai-agent-permissions-for-small-business", label: "What should an AI agent be allowed to do without asking?" },
          { href: "/insights/do-ai-agents-change-how-your-team-works", label: "Do AI agents mean changing how my team works?" },
          { href: "/insights/ai-agent-appointment-scheduling", label: "Can an AI agent book and reschedule client appointments for us?" },
        ],
      },
      nextStep(
        "Next step",
        "CRM upkeep is one of the back-office jobs Aygency's agents take on first: it follows every conversation and grows with every customer. See what back-office agents do, or talk to us about your CRM.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Will the AI agent email our customers without asking?",
        a: "No. The agent drafts follow-ups and they wait for a person's approval. Contacting a customer is a high-impact action, so it always goes through the command centre first.",
      },
      {
        q: "Do we need a new CRM for an AI agent to keep it updated?",
        a: "No. The agent works with the CRM, inbox and calendar you already use, with access limited to the records the job needs.",
      },
      {
        q: "Can the agent fix duplicates and out-of-date records?",
        a: "Yes. It flags duplicates, gaps and details that have changed, corrects routine ones under the rules you set, and leaves anything uncertain, such as merging two records, for a person to confirm.",
      },
    ],
  },
  {
    slug: "ai-agent-appointment-scheduling",
    title: "Can an AI agent book and reschedule client appointments for us?",
    excerpt:
      "Yes. An AI agent can book and reschedule client appointments for you: reading requests from email and web forms, offering free slots from your shared calendar, moving bookings when plans change and sending reminders, all under the rules your business sets. Aygency builds the agent around the calendar, inbox and booking tools your team already uses, so nobody spends the day agreeing times by email.",
    metaDescription:
      "Yes. An Aygency agent books and reschedules client appointments from email and forms, checks your calendar and sends reminders, under your rules.",
    date: "17 December 2026",
    updated: "17 December 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "What the agent does with every booking request",
        paragraphs: [
          "Read: the agent picks up booking requests from email, web forms and messages, and works out what the client needs. Offer: it checks the shared calendar and proposes times that fit, with the right person. Confirm: once the client picks a slot, it books it, sends the confirmation and logs it against the client record. Reschedule: when a client asks to move, it offers new times and updates every calendar involved. Remind: it sends a reminder before the appointment, so clients arrive with the details they need.",
        ],
      },
      {
        heading: "Booking by hand vs with an Aygency agent",
        paragraphs: [
          "By hand: requests wait in the inbox until someone is free, and agreeing one time can take a chain of emails.",
          "With an Aygency agent: every request gets real free times within minutes, at any hour, and changes land in the calendar at once, without another admin hire.",
        ],
      },
      {
        heading: "It works with the calendar you already use",
        paragraphs: [
          "Google Calendar's help guide on appointment schedules covers buffer time between appointments, a daily booking limit, checks against your calendars to avoid double-booking, and up to five reminders per appointment. The agent follows settings like these and adds what a booking page cannot: reading an email that says \"can we move Thursday to next week?\" and acting on it.",
          "It uses the calendars, booking rules and tools your team already has. Nobody learns a new system.",
        ],
        links: [
          { href: "https://support.google.com/calendar/answer/10729749", label: "Google Calendar Help: Create an appointment schedule" },
        ],
      },
      {
        heading: "Reminders that clients welcome",
        paragraphs: [
          "The ICO explains that an appointment reminder is a service message, not direct marketing, as long as it is for information only and contains nothing promotional. The agent keeps confirmations and reminders factual and clear, just as clients want.",
        ],
        links: [
          { href: "https://ico.org.uk/for-organisations/advice-for-small-organisations/direct-marketing-and-data-protection/marketing-and-data-protection-in-detail/", label: "ICO: Marketing and data protection in detail" },
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "A client emails on Sunday evening asking to move Tuesday's 10am meeting to later in the week. Within the rules you set, the agent checks the adviser's calendar, offers two free slots, books the one the client picks and updates the invite for everyone. On Monday morning the adviser sees the change in the command centre, already done.",
          "Repetitive admin like this is where time comes back fastest: a workflow that took about 4 hours a week now runs in about 12 minutes.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "In discovery we agree the rules: which appointment types the agent books on its own, how much notice a change needs, and which requests go straight to a named person, such as a complaint or an urgent same-day request.",
          "You stay in control throughout: human approval before high-impact actions such as cancelling a client's appointment, limited access to only the calendars and inbox the job needs, full logs of every booking and change, the ability to pause or stop the agent instantly, and written red lines it cannot cross, such as never booking outside the hours you set.",
        ],
      },
      {
        heading: "Related questions",
        paragraphs: [
          "Go deeper on back-office work.",
        ],
        links: [
          { href: "/insights/back-office-tasks-ai-agents-can-take-over", label: "Which back-office tasks can AI agents take over?" },
          { href: "/insights/admin-assistant-vs-ai-agents", label: "Should I hire an admin assistant or use AI agents?" },
          { href: "/insights/ai-agent-crm-updates", label: "Can an AI agent keep our CRM up to date after every call and email?" },
        ],
      },
      nextStep(
        "Next step",
        "Scheduling is one of the back-office jobs Aygency's agents take on first: it runs every day and grows with every new client. See what back-office agents do, or talk to us about your diary.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Will the AI agent cancel client appointments without asking?",
        a: "No. Cancelling a client's appointment is a high-impact action, so it waits for a person's approval in the command centre. Routine moves to another free slot follow the rules you agree with us.",
      },
      {
        q: "Do we need new booking software for an AI agent?",
        a: "No. The agent works with the calendar, inbox and booking tools you already use, with access limited to the calendars the job needs.",
      },
      {
        q: "Can the agent book appointments for a whole team?",
        a: "Yes. It checks each person's availability, books the right person for each appointment type and keeps every calendar in step when something moves.",
      },
    ],
  },
  {
    slug: "ai-agent-payroll-inputs",
    title: "Can an AI agent prepare our payroll inputs for the accountant?",
    excerpt:
      "Yes. An AI agent can prepare your payroll inputs for the accountant: gathering hours, leave, sickness, starters, leavers and approved pay changes from the tools you already use, checking them against the last pay period, flagging anything unusual and putting everything in the format your accountant or payroll bureau asks for. Aygency builds the agent around your existing timesheets, HR records and payroll provider, and a person approves the inputs before anything is sent.",
    metaDescription:
      "Yes. An Aygency agent gathers hours, leave, starters, leavers and pay changes, checks them and prepares payroll inputs for your accountant to approve.",
    date: "21 December 2026",
    updated: "21 December 2026",
    readTime: "4 min read",
    content: [
      {
        heading: "What the agent does before every payroll run",
        paragraphs: [
          "Gather: the agent collects hours from timesheets, leave and sickness from HR records, starter and leaver details, expense claims and approved pay changes from email, spreadsheets and your HR or payroll tools. Check: it compares each figure with the last pay period and flags anything that stands out, such as a sudden jump in overtime, leave that does not match what was approved, or a starter with no details yet. Chase: where a manager still owes an approval, it sends that manager a reminder before the cut-off. Prepare: it puts everything into the format your accountant or payroll bureau asks for, with a short note of what changed since last time and what still needs a decision.",
        ],
      },
      {
        heading: "Payroll inputs by hand vs with an Aygency agent",
        paragraphs: [
          "By hand: someone chases timesheets and leave forms, copies figures between spreadsheets and checks them against last month in the days before the deadline.",
          "With an Aygency agent: inputs are collected through the pay period, every change is checked as it arrives, and the accountant receives one clean, checked file. As the team grows, payroll inputs keep pace without another admin hire.",
        ],
      },
      {
        heading: "Clean records for every payroll",
        paragraphs: [
          "GOV.UK's guidance on keeping payroll records says employers must keep records of what they pay employees and the deductions they make, employee leave and sickness absences, and taxable expenses or benefits, and must keep them for 3 years from the end of the tax year they relate to. The agent helps here: every input it gathers is logged with where it came from, so the records behind each pay period are complete and easy to find.",
          "GOV.UK's running payroll guide explains that every time employees are paid, payroll software records their pay, calculates deductions such as tax and National Insurance, produces payslips and reports pay and deductions to HMRC. The agent prepares the inputs that go into that process. Your accountant or payroll provider still runs the payroll and makes the submissions.",
        ],
        links: [
          { href: "https://www.gov.uk/paye-for-employers/keeping-records", label: "GOV.UK: PAYE and payroll for employers, keeping records" },
          { href: "https://www.gov.uk/running-payroll", label: "GOV.UK: Running payroll" },
        ],
      },
      {
        heading: "Payroll data handled with care",
        paragraphs: [
          "Payroll inputs are personal data about your staff, so we treat them carefully. Our work is privacy-first and GDPR-aligned, with a data processing agreement available, and the agent gets limited access to only the timesheets, HR records and inbox the job needs.",
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "The payroll cut-off is Tuesday. On Monday the agent has collected every timesheet, added two new starters, recorded a week of approved leave and flagged one overtime figure that is well above the usual level. A manager confirms the overtime, the office manager approves the file in the command centre, and the accountant receives it a day early with a note of every change.",
          "Repetitive back-office work is where time comes back fastest. In one deployment, a single agent saved a business over 100 hours of work.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "In discovery we agree the cut-off dates, the format your accountant wants and which items always go to a named person, such as a bonus, a backdated pay change or a leaver's final pay. Pay decisions stay with you, and payroll calculations and submissions stay with your accountant or provider.",
          "You stay in control throughout: human approval before high-impact actions such as sending the payroll inputs, limited access to only the payroll data the job needs, full logs of every figure and change, the ability to pause or stop the agent instantly, and written red lines it cannot cross, such as never changing an employee's pay on its own.",
        ],
      },
      {
        heading: "Related questions",
        paragraphs: [
          "Go deeper on back-office and finance work agents can take on.",
        ],
        links: [
          { href: "/insights/back-office-tasks-ai-agents-can-take-over", label: "Which back-office tasks can AI agents take over?" },
          { href: "/insights/ai-agent-expense-claims", label: "Can an AI agent handle staff expense claims?" },
          { href: "/insights/ai-agent-vat-return-preparation", label: "Can an AI agent prepare our VAT return figures?" },
          { href: "/insights/ai-agent-year-end-accounts-pack", label: "Can an AI agent prepare our year-end accounts information for the accountant?" },
        ],
      },
      nextStep(
        "Next step",
        "Payroll inputs are one of the back-office jobs Aygency's agents take on first: they repeat every pay period and grow with every new hire. See what back-office agents do, or talk to us about how your payroll inputs come together.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Will the AI agent run our payroll or send anything to HMRC?",
        a: "No. The agent prepares and checks the inputs. Your accountant or payroll provider still runs the payroll, produces payslips and makes the submissions to HMRC.",
      },
      {
        q: "Do we need new payroll software for an AI agent to prepare the inputs?",
        a: "No. The agent works with the timesheets, HR records, spreadsheets and payroll tools you already use, with access limited to what the job needs.",
      },
      {
        q: "Who approves the payroll inputs before they go to the accountant?",
        a: "A person you choose. Sending the payroll inputs is treated as a high-impact action, so the checked file waits for approval in the command centre first.",
      },
    ],
  },
  {
    slug: "ai-agent-new-supplier-checks",
    title: "Can an AI agent check a new supplier's details before we pay them?",
    excerpt:
      "Yes. An AI agent can check a new supplier's details before you pay them: gathering what the supplier has sent, comparing it with the Companies House register and GOV.UK's VAT number checker, and flagging anything that does not agree. Aygency builds the agent around your existing inbox and accounting software, and a person approves before a supplier is added or paid.",
    metaDescription:
      "Yes. An Aygency agent checks new supplier details against Companies House and GOV.UK VAT records, flags mismatches and waits for your approval.",
    date: "24 December 2026",
    updated: "24 December 2026",
    readTime: "3 min read",
    content: [
      {
        heading: "What the agent does when a new supplier arrives",
        paragraphs: [
          "Gather: the agent collects the supplier's name, address, company number, VAT number and payment details from their email, form or first invoice. Check: it compares them with the official records and with each other. Chase: if something is missing, it drafts a short request to the supplier. Present: it puts one summary in front of the person who decides, showing what matched, what did not and where each detail came from.",
        ],
      },
      {
        heading: "What gets checked, and against what",
        paragraphs: [
          "Company details: GOV.UK's Get information about a company service gives free details including the registered address, date of incorporation, officers, previous company names and insolvency information. The agent compares these with what the supplier sent.",
          "VAT number: GOV.UK's Check a UK VAT number service shows whether a number is valid, plus the name and address of the business it is registered to. UK VAT-registered businesses can also use it to prove when they checked.",
          "Payment details: the agent compares them with the invoice and anything already on file, and asks a named person to confirm them with a contact you already trust.",
        ],
        links: [
          { href: "https://www.gov.uk/get-information-about-a-company", label: "GOV.UK: Get information about a company" },
          { href: "https://www.gov.uk/check-uk-vat-number", label: "GOV.UK: Check a UK VAT number" },
        ],
      },
      {
        heading: "Supplier set-up by hand vs with an Aygency agent",
        paragraphs: [
          "By hand: someone searches two websites, copies details into the accounting system and remembers to ask for whatever is missing, in between other work.",
          "With an Aygency agent: every new supplier gets the same checks, the evidence is saved with the record, and your team only spends time on the decision. As you add suppliers, the standard stays the same without more admin.",
        ],
      },
      {
        heading: "What it looks like in practice",
        paragraphs: [
          "A new packaging supplier emails their first invoice. The agent finds the company on the register, confirms the VAT number is valid, and notes that the invoice address differs from the registered office. It drafts a question to the supplier for your approval, then presents the reply so the office manager can approve the new record in the command centre.",
        ],
      },
      {
        heading: "Worth knowing",
        paragraphs: [
          "Official records are a strong starting point, and your judgement completes the picture. In discovery we agree which suppliers need extra checks, who approves them and what the agent must always hand to a person. Companies House also offers free email alerts when a company changes details such as a director or address.",
          "You stay in control throughout: human approval before high-impact actions such as adding or paying a supplier, limited access to only what the job needs, full logs of every check, the ability to pause or stop the agent instantly, and written red lines it cannot cross, such as never changing bank details on its own. Our work is privacy-first and GDPR-aligned, with a data processing agreement available.",
        ],
      },
      {
        heading: "Related questions",
        paragraphs: ["Go deeper on back-office and finance work agents can take on."],
        links: [
          { href: "/insights/ai-agent-invoice-processing", label: "Can an AI agent process supplier invoices end to end?" },
          { href: "/insights/ai-agent-bank-reconciliation", label: "Can an AI agent reconcile our bank transactions every day?" },
          { href: "/insights/back-office-tasks-ai-agents-can-take-over", label: "Which back-office tasks can AI agents take over?" },
        ],
      },
      nextStep(
        "Next step",
        "Supplier checks are a natural back-office job for an agent: the same steps every time, with a clear decision at the end. See what back-office agents do, or talk to us about how new suppliers reach your books today.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Can the AI agent add a supplier or pay them on its own?",
        a: "No. Adding and paying a supplier are high-impact actions, so the agent prepares the checks and a person you choose approves.",
      },
      {
        q: "What if a supplier is a sole trader with no company number?",
        a: "Not every supplier is a registered company. The agent records that there is no company number, runs the VAT check where there is a VAT number, and passes the supplier to a person with the details it has.",
      },
      {
        q: "Do we need new accounting software for this?",
        a: "No. The agent works with the inbox, spreadsheets and accounting software you already use, with access limited to what the job needs.",
      },
    ],
  },
  {
    slug: "ai-agent-year-end-accounts-pack",
    title: "Can an AI agent prepare our year-end accounts information for the accountant?",
    excerpt: "Yes. An AI agent can prepare your year-end accounts information for the accountant by gathering a full financial year's records, checking them against the accountant's list and drafting an organised pack. Aygency builds the agent around the accounting software and files your business already uses, and a person approves the pack in the command centre before it goes to your accountant.",
    metaDescription: "Yes. An Aygency agent gathers your full year's records and drafts the year-end pack, ready for your approval before it goes to your accountant.",
    date: "28 December 2026",
    updated: "28 December 2026",
    readTime: "3 min read",
    content: [
      {
        heading: "What goes into a year-end pack",
        paragraphs: [
          "GOV.UK says a company's statutory accounts are prepared from its financial records at the end of its financial year. For a private limited company, GOV.UK lists accounting records including money received and spent, assets, debts owed by or to the company, and stock at the end of the financial year.",
          "Aygency starts with the checklist your accountant already sends. The agent then collects bank statements, sales invoices, supplier bills, receipts, payroll summaries, loan statements and stock records for that financial year, and organises each item under the heading your accountant expects."
        ],
        links: [
          {
            href: "https://www.gov.uk/annual-accounts",
            label: "GOV.UK: Prepare annual accounts for a private limited company"
          },
          {
            href: "https://www.gov.uk/running-a-limited-company/company-and-accounting-records",
            label: "GOV.UK: Company and accounting records"
          }
        ]
      },
      {
        heading: "How the agent checks the year's records",
        paragraphs: [
          "The agent compares the documents it finds with the entries in your accounting software, then lists any missing statement, unreconciled transaction or unsupported figure. It drafts a request for each missing item to the colleague who holds it, and your team approves those requests before they are sent.",
          "Each figure in the draft year-end pack links back to its source document, so your accountant can follow the trail quickly. The agent also notes annual items for the accountant to review, such as equipment bought during the year or loans taken out, without changing the books."
        ]
      },
      {
        heading: "Year-end preparation by hand vs with an Aygency agent",
        paragraphs: [
          "By hand: someone searches email threads, shared folders and accounting reports after the financial year ends, and the accountant waits while further documents are found.",
          "With an Aygency agent: the agent follows the same year-end checklist every time, keeps the outstanding items in one list and prepares the pack for review. It works like a member of your team, but faster and to a better standard, which leaves your people free to grow the business."
        ]
      },
      {
        heading: "Keeping you and your accountant in charge",
        paragraphs: [
          "Your accountant remains responsible for preparing the annual accounts and making accounting and tax judgements, and a complete pack gives them more time for advice. During discovery, we agree the checklist, the reviewer and the folder your accountant uses.",
          "You approve high-impact actions, including sending the year-end pack to your accountant. The agent has limited access to the records it needs, keeps full logs of its activity and follows written red lines it cannot cross, and you can pause or stop it instantly. Aygency is privacy-first and GDPR-aligned, with a data processing agreement available.",
          "Repetitive back-office work is the best place to start removing bottlenecks. In one deployment, a single deployed agent saved a business over 100 hours of work."
        ]
      },
      {
        heading: "Related questions",
        paragraphs: [
          "See how agents prepare other finance work for your bookkeeper and accountant."
        ],
        links: [
          {
            href: "/insights/ai-agent-month-end-close",
            label: "Can an AI agent do our month-end close?"
          },
          {
            href: "/insights/ai-agent-vat-return-preparation",
            label: "Can an AI agent prepare our VAT return figures?"
          },
          {
            href: "/insights/ai-agent-payroll-inputs",
            label: "Can an AI agent prepare our payroll inputs for the accountant?"
          }
        ]
      },
      nextStep(
        "Next step",
        "Year-end preparation is a clear back-office task to hand to an agent, and the same approach can take on more admin as your business scales. See how our back-office agents work, or talk to us about the records your accountant asks for.",
        "/services/back-office-agents",
        "See back-office agents",
      )
    ],
    faqs: [
      {
        q: "Will the AI agent file our annual accounts?",
        a: "The agent prepares the information your accountant needs, and your accountant prepares the annual accounts. Sending the year-end pack to your accountant requires approval from a person in your business."
      },
      {
        q: "What happens if some year-end records are missing?",
        a: "The agent lists each missing year-end record with the person likely to have it and drafts a request for your approval. Your reviewer can see every outstanding item before approving the pack."
      },
      {
        q: "Can the agent work with our existing accountant's checklist?",
        a: "Yes. Aygency builds the agent around your accountant's existing checklist and the accounting software, email and shared folders your business already uses."
      }
    ]
  },
  {
    slug: "ai-agent-supplier-statement-reconciliation",
    title: "Can an AI agent match supplier statements to our ledger?",
    excerpt: "Yes. An AI agent can match supplier statements to your ledger by checking each invoice, credit note and payment against your purchase records. Aygency, a UK AI agency, builds the agent around the inbox and accounting software you already use. Every proposed ledger change and every message to a supplier waits for a person to approve it in the command centre.",
    metaDescription: "Yes. An Aygency AI agent matches supplier statements to your ledger and prepares any changes or supplier queries for your approval.",
    date: "31 December 2026",
    updated: "31 December 2026",
    readTime: "3 min read",
    content: [
      {
        heading: "How does an AI agent check a supplier statement?",
        paragraphs: [
          "The agent collects supplier statements from your accounts inbox, finds each supplier in your accounting software and compares the statement with your purchase ledger.",
          "HMRC's VAT Notice 700/21 encourages businesses to record individual supplies digitally, because this lowers the chance of invoices being missed or entered twice. The agent links each matched statement line to its recorded invoice and flags any line that appears twice.",
          "GOV.UK includes debts a limited company owes among the accounting records it must keep. Matching supplier statements gives your bookkeeper a clear view of those debts before month end.",
        ],
        links: [
          { href: "https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021", label: "GOV.UK: HMRC VAT Notice 700/21 on record keeping" },
          { href: "https://www.gov.uk/running-a-limited-company/company-and-accounting-records", label: "GOV.UK: Company and accounting records" },
        ],
      },
      {
        heading: "What happens when the statement and ledger differ?",
        paragraphs: [
          "When a supplier statement line has no matching ledger entry, the agent searches your accounts inbox for the invoice or credit note and prepares the missing entry for a person to approve. If the document is still missing, the agent drafts a request asking the supplier for a copy.",
          "Your bookkeeper keeps responsibility for accounting and VAT decisions, with the agent's explanation and supporting documents beside each difference. For example, the agent can show that a payment left your bank after the supplier issued its statement.",
        ],
      },
      {
        heading: "Supplier statement matching by hand vs with an Aygency agent",
        paragraphs: [
          "By hand: someone opens each supplier statement, ticks off ledger entries and searches email for missing documents before month end.",
          "With an Aygency agent: supplier statements are checked as they arrive, and your finance team reviews a prepared summary. The agent works like a member of your team, but faster and to a better standard, helping your business scale.",
        ],
      },
      {
        heading: "How do you stay in control of the agent?",
        paragraphs: [
          "We design the agent around your real workflow, starting with the suppliers that send you the most statements and following the steps your bookkeeper uses today.",
          "Changing the ledger, contacting a supplier and paying a supplier all need human approval before the agent acts. The agent has limited access to the inbox and accounting records it needs, and full logs record its activity. Written red lines that agents cannot cross keep supplier bank details unchanged, and you can pause or stop the agent instantly.",
          "Aygency is privacy-first and GDPR-aligned, with a data processing agreement (DPA) available. Removing back-office bottlenecks like this gives your team time to grow the business. In one deployment, a single deployed agent saved a business over 100 hours of work.",
        ],
      },
      {
        heading: "Related questions",
        paragraphs: [
          "See how Aygency agents handle the finance work around supplier statements.",
        ],
        links: [
          { href: "/insights/ai-agent-invoice-processing", label: "Can an AI agent process supplier invoices end to end?" },
          { href: "/insights/ai-agent-bank-reconciliation", label: "Can an AI agent reconcile our bank transactions every day?" },
          { href: "/insights/ai-agent-month-end-close", label: "Can an AI agent do our month-end close?" },
        ],
      },
      nextStep(
        "Next step",
        "Supplier statement matching is a practical first step for Aygency's back-office agents. See how our back-office agents work, or talk to us about the statements your suppliers send.",
        "/services/back-office-agents",
        "See back-office agents",
      ),
    ],
    faqs: [
      {
        q: "Does an AI agent need a particular supplier statement format?",
        a: "An Aygency agent reads the supplier statements your suppliers already send, such as PDF attachments and emails. Any supplier statement the agent cannot read clearly goes to a person in the command centre.",
      },
      {
        q: "Will the AI agent change our ledger on its own?",
        a: "The AI agent prepares each proposed ledger change with the supporting document, and a person approves every ledger change in the command centre before the agent records it.",
      },
      {
        q: "How often can the AI agent match supplier statements to our ledger?",
        a: "The AI agent can match supplier statements to your ledger as each statement arrives or on a monthly schedule, following the timing your bookkeeper already uses.",
      },
    ],
  },
];
