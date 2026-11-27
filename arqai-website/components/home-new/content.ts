// Copy for the new homepage, taken word for word from "ArqAI - Homepage
// Content" (final, v2). Layout direction comes from the Nov 26 review call;
// do not edit wording here without a new version of that document.

export const hero = {
  heading: "Enterprise AI. Built to Accelerate Your Business Outcome.",
  paragraphs: [
    "AI is changing how businesses operate. ArqAI turns that change into practical advantage—with intelligent solutions that move beyond experimentation and deliver measurable value in real business environments.",
    "We combine enterprise AI, agentic automation, and deep engineering expertise to help organizations work smarter, respond faster, and make better decisions.",
    "The opportunity is to rethink how work gets done, unlock new efficiencies, improve decision-making, and create room for innovation and growth.",
  ],
  primaryCta: { label: "Explore ArqAI", href: "#introducing-arqai" },
  secondaryCta: { label: "Talk to Our Experts", href: "/engage-us" },
  tagline: "Production-ready. Enterprise-integrated. Governed by design.",
};

export const introducing = {
  eyebrow: "Introducing ArqAI",
  heading: "From AI Possibilities to Business Performance.",
  lead: "ArqAI helps enterprises turn AI ambition into operational reality.",
  paragraphs: [
    "We design, build, integrate, and operate AI-powered solutions around the way your business works. From intelligent agents and automated workflows to industry-specific solutions, we bring together the technology, domain understanding, and engineering needed to solve real business challenges.",
    "Our approach connects AI to your data, applications, processes, and people—so intelligence becomes part of everyday operations, not another disconnected technology layer.",
  ],
  listTitle: "With ArqAI, enterprises can:",
  outcomes: [
    { title: "Work more efficiently", body: "Automate repetitive tasks and streamline complex workflows." },
    { title: "Make better decisions", body: "Turn fragmented data into timely, actionable intelligence." },
    { title: "Respond faster", body: "Use intelligent systems to identify issues, prioritize actions, and manage exceptions." },
    { title: "Scale with confidence", body: "Extend AI across business functions while maintaining control, security, and governance." },
  ],
  cta: { label: "Discover What ArqAI Can Do", href: "/use-cases" },
};

export type AcceleratorEntry = { id: string; name: string; description: string; href: string };

export const acceleratorsSection = {
  eyebrow: "AI Accelerators",
  heading: "Start With What Works. Build on What's Proven.",
  lead: "Not every business challenge needs to start from scratch.",
  paragraphs: [
    "ArqAI Accelerators are purpose-built AI frameworks designed around recurring enterprise and industry challenges. They combine reusable AI agents, integrations, business logic, and governance controls into configurable solutions that can be adapted to your systems, data, and operating requirements.",
    "They help reduce development effort, accelerate implementation, and bring proven solution patterns closer to production—without forcing enterprises to replace the systems they already rely on.",
  ],
  approachesTitle: "Two approaches. One adaptable foundation.",
  vertical: {
    title: "Vertical Accelerators",
    body: "Built around the domain knowledge and operational requirements of specific industries.",
    items: [
      { id: "arqfwa", name: "ArqFWA", description: "Healthcare payment integrity and fraud intelligence.", href: "/accelerators/arqfwa" },
      { id: "arqloyalty", name: "ArqLoyalty", description: "Loyalty platform modernization.", href: "/accelerators/arqloyalty" },
      { id: "arqlogistics", name: "ArqLogistics", description: "Supply chain and vendor risk intelligence.", href: "/accelerators/arqlogistics" },
      { id: "arqbanker", name: "ArqBanker", description: "Banking operations and intelligent financial services.", href: "/accelerators/arqbanker" },
    ] as AcceleratorEntry[],
  },
  horizontal: {
    title: "Horizontal Accelerators",
    body: "Designed to address business challenges shared across industries.",
    items: [
      { id: "arqforecast", name: "ArqForecast", description: "Demand and cash flow forecasting.", href: "/accelerators/arqforecast" },
      { id: "arqlaborforecast", name: "ArqLaborForecast", description: "Labor demand forecasting and roster optimization.", href: "/accelerators/arqlaborforecast" },
      { id: "arqsupport", name: "ArqSupport", description: "Agentic ticket and service management.", href: "/accelerators/arqsupport" },
      { id: "arqdataq", name: "ArqDataQ", description: "Data quality monitoring and remediation.", href: "/accelerators/arqdataq" },
      { id: "arqvantage", name: "ArqVantage", description: "Competitive market intelligence and dynamic pricing.", href: "/accelerators/arqvantage" },
      { id: "arqsecops", name: "ArqSecOps", description: "Security operations and incident intelligence.", href: "/accelerators/arqsecops" },
      { id: "arqeye", name: "ArqEye", description: "AI-native data observability and pipeline intelligence.", href: "/accelerators/arqeye" },
    ] as AcceleratorEntry[],
  },
  closing:
    "Each accelerator can be configured to fit your operating environment, deployed in stages, and expanded as business needs evolve.",
  cta: { label: "Explore AI Accelerators", href: "/accelerators" },
};

export const capabilities = {
  eyebrow: "Capabilities and Solutions",
  heading: "The Expertise to Build. The Intelligence to Transform.",
  paragraphs: [
    "Enterprise AI requires more than models and automation tools. It takes the right combination of strategy, engineering, integration, and operational expertise.",
    "ArqAI brings these capabilities together to help organizations identify high-value opportunities, build solutions around them, and scale AI across the enterprise.",
  ],
  items: [
    { title: "Workflow Strategy and Assessment", body: "Identify where AI can make the greatest difference. We assess processes, data, systems, and business priorities to define a practical path to implementation." },
    { title: "Agentic AI Development", body: "Build intelligent agents that can reason, coordinate tasks, use enterprise tools, and act within defined business rules and approval boundaries." },
    { title: "Enterprise Integration", body: "Connect AI solutions with the applications, data platforms, and workflows your business already uses." },
    { title: "Governance and Responsible AI", body: "Build in permissions, policy controls, human oversight, traceability, and auditability from the start." },
    { title: "AI-Powered Automation", body: "Reduce manual effort, improve process consistency, and enable faster execution across business functions." },
    { title: "Managed AI Operations", body: "Monitor, evaluate, optimize, and expand AI solutions after deployment to keep them aligned with changing business needs." },
  ],
  cta: { label: "Explore Our Capabilities", href: "/services" },
};

export const fabric = {
  eyebrow: "The ArqAI Operating Fabric",
  heading: "The Foundation That Makes Enterprise AI Work.",
  intro:
    "AI creates value when intelligence connects seamlessly with business operations. The ArqAI Operating Fabric brings together the architecture, controls, and integrations needed to make that possible.",
  layersLead: "It connects four essential layers:",
  layers: [
    { no: "01", title: "Workflow Intelligence", body: "Understand how work moves across the enterprise—its decisions, handoffs, data, exceptions, and performance measures." },
    { no: "02", title: "Governance Plane", body: "Build permissions, policies, approval paths, human review, and audit trails into the way AI operates." },
    { no: "03", title: "Integration Layer", body: "Connect agents and AI workflows to existing enterprise systems, including CRM, ERP, ITSM, data platforms, identity systems, and knowledge bases." },
    { no: "04", title: "Operating Loop", body: "Continuously monitor, evaluate, refine, and expand AI workflows as business requirements and operating conditions change." },
  ],
  result:
    "The result is an adaptable foundation that helps enterprises move from isolated AI use cases to connected, governed, and continuously improving operations.",
  cta: { label: "Explore the Operating Fabric", href: "/platform" },
};

export const whyArqai = {
  eyebrow: "Why ArqAI",
  heading: "Built Around Your Business. Designed for the Real World.",
  paragraphs: [
    "Enterprise AI is not just about what technology can do. It is about what your organization needs it to do—and how reliably it can perform.",
    "ArqAI brings together practical engineering, reusable solution frameworks, enterprise integration, and governance to make AI work in real operating environments.",
  ],
  items: [
    { title: "Business-First Thinking", body: "We begin with business challenges, not technology trends. Every engagement is shaped around a clear workflow, ownership, and measurable outcomes." },
    { title: "Accelerator-Led Advantage", body: "Our growing library of vertical and horizontal accelerators provides a head start on recurring challenges while allowing solutions to adapt to your enterprise context." },
    { title: "Production-Focused Engineering", body: "We take solutions beyond prototypes and controlled environments into production systems that support everyday business operations." },
    { title: "Integration Without Disruption", body: "We work with your existing technology ecosystem, connecting AI to the systems and processes your teams already depend on." },
    { title: "Governance From Day One", body: "Security, policy enforcement, human oversight, and audit-ready evidence are built into the solution—not added after deployment." },
    { title: "Continuous Improvement", body: "Our engagement does not end at go-live. We monitor performance, refine workflows, and help AI capabilities evolve with your business." },
  ],
};

export const howWeWork = {
  eyebrow: "How We Work",
  heading: "From Business Challenge to Lasting Impact.",
  intro: "We bring strategy, engineering, deployment, and ongoing operations together in one connected approach.",
  steps: [
    { no: "01", title: "Strategy", body: "Understand the business challenge, identify the right workflow, and define the outcomes that matter." },
    { no: "02", title: "Build", body: "Develop the AI solution around your data, systems, technology environment, and governance requirements." },
    { no: "03", title: "Deploy", body: "Integrate the solution into your production environment with the controls, testing, and change management it requires." },
    { no: "04", title: "Run and Evolve", body: "Monitor performance, improve the solution, and expand its capabilities as your business grows." },
  ],
  impact: {
    eyebrow: "Proven Impact",
    heading: "Real Challenges. Meaningful Outcomes.",
    caseTitle: "Finding What Existing Systems Missed",
    paragraphs: [
      "A Blind Spot Assessment for a mid-sized healthcare third-party administrator surfaced previously undetected waste across claims that incumbent tools had already cleared.",
      "The assessment brought forward cases with supporting evidence for investigation—without requiring a platform rollout or migration.",
    ],
    caseHref: "/case-studies/tpa-blind-spot-assessment",
    cta: { label: "Explore Our Case Studies", href: "/case-studies" },
  },
};

export const closing = {
  heading: "Make AI Work for What's Next.",
  paragraphs: [
    "The next phase of enterprise growth will be shaped by how intelligently organizations put AI to work.",
    "Whether you are exploring your first AI workflow or scaling solutions across the enterprise, ArqAI can help you move forward with clarity, confidence, and a focus on outcomes.",
  ],
  kicker: "Let's build what your business needs next.",
  // The secondary CTA ("Explore ArqAI Accelerators") is left out, as agreed in
  // the review call: the accelerators are already shown in full above.
  primaryCta: { label: "Start a Conversation", href: "/engage-us" },
};
