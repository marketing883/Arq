// Copy for the new homepage, taken word for word from "ArqAI - Homepage
// Content - V3". Do not edit wording here without a new version of that
// document. Layout direction comes from the Nov 26 review call.

export const hero = {
  // The first sentence is the title; the second shows at half its size
  // (review call, Dec 11).
  heading: "Enterprise AI with governance built in.",
  subheading: "Trusted by regulated industries, ready for every business.",
  paragraphs: [
    "AI is reshaping how enterprises operate, compete, and create value. ArqAI helps organizations turn this shift into enterprise-wide transformation, with intelligent solutions that move beyond experimentation and create lasting business impact.",
    "We combine enterprise AI, agentic automation, and deep engineering expertise to help organizations transform operations, rethink processes, accelerate innovation, and unlock new opportunities for growth.",
  ],
  primaryCta: { label: "Explore ArqAI", href: "#introducing-arqai" },
  secondaryCta: { label: "Talk to Our Experts", href: "/engage-us" },
  tagline: "Production-ready. Enterprise-integrated. Governed by design.",
};

export const introducing = {
  heading: "From AI Possibilities to Enterprise Transformation.",
  lead: "ArqAI helps enterprises turn AI ambition into meaningful business transformation.",
  // Words picked out in colour in the lead (review call, Dec 11)
  leadBrand: "ArqAI",
  leadHighlight: "meaningful business transformation",
  paragraphs: [
    "Unlike horizontal AI platforms that leave organizations to figure out implementation independently, ArqAI brings together enterprise AI expertise, purpose-built accelerators, and hands-on delivery.",
    "We work alongside your teams to take AI from business challenges to production-ready solutions, integrated into the systems and processes you already depend on.",
  ],
  listTitle: "With ArqAI, enterprises can:",
  outcomes: [
    { title: "Transform operations", body: "Reimagine workflows, reduce manual effort, and create more agile operating models." },
    { title: "Make better decisions", body: "Turn fragmented data into timely, actionable intelligence." },
    { title: "Accelerate innovation", body: "Use AI to rethink existing processes, develop new capabilities, and respond to emerging opportunities." },
    { title: "Unlock enterprise-wide value", body: "Connect AI across business functions while maintaining control, security, and governance." },
    { title: "Governance that accelerates transformation", body: "Built-in controls, security, and accountability help reduce review cycles, simplify approvals, and give enterprises the confidence to scale AI across business functions." },
  ],
  cta: { label: "Discover What ArqAI Can Do", href: "/use-cases" },
};

export type AcceleratorEntry = { id: string; name: string; description: string; href: string };

export const acceleratorsSection = {
  eyebrow: "AI Accelerators",
  heading: "Start With What Works. Build on What’s Proven.",
  lead: "Not every business challenge needs to start from scratch.",
  paragraphs: [
    "ArqAI Accelerators are purpose-built AI frameworks designed around recurring enterprise and industry challenges. They combine reusable AI agents, integrations, business logic, and governance controls into configurable solutions that can be adapted to your systems, data, and operating requirements.",
    "They help reduce development effort, accelerate implementation, and bring proven solution patterns closer to production, giving enterprises a practical starting point for transformation without forcing them to replace the systems they already rely on.",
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
      { id: "arqforecast", name: "ArqForecast", description: "Forecasting accelerator that accelerates development of demand forecasting, lead time forecasting, sales forecasting", href: "/accelerators/arqforecast" },
      { id: "arqlaborforecast", name: "ArqLaborForecast", description: "Labor demand forecasting and roster optimization, scenario planning, capacity planning, and chat with result using AI", href: "/accelerators/arqlaborforecast" },
      // No page yet for the two new accelerators: they link to the catalogue.
      { id: "arqfieldserviceforecast", name: "ArqFieldServiceForecast", description: "field service demand forecasting for high demand skills, capacity planning, Scenario planning, and chat with result using AI", href: "/accelerators" },
      { id: "arqgovernance", name: "ArqGovernance", description: "Assessment across trust, security, data privacy and Compliance, remediation, and governance.", href: "/accelerators" },
      { id: "arqsupport", name: "ArqSupport", description: "Agentic ticket and service management.", href: "/accelerators/arqsupport" },
      { id: "arqdataq", name: "ArqDataQ", description: "Data quality monitoring and remediation.", href: "/accelerators/arqdataq" },
      { id: "arqvantage", name: "ArqVantage", description: "Competitive market intelligence and dynamic pricing.", href: "/accelerators/arqvantage" },
      { id: "arqsecops", name: "ArqSecOps", description: "Security operations and incident intelligence.", href: "/accelerators/arqsecops" },
      { id: "arqeye", name: "ArqEye", description: "AI-native data observability and pipeline intelligence.", href: "/accelerators/arqeye" },
    ] as AcceleratorEntry[],
  },
  deployment: {
    title: "Built for real-world enterprise deployment:",
    body: "Our accelerators are not standalone AI products. They are starting points for hands-on implementation, configured and integrated by ArqAI's delivery teams to address your business requirements, technology environment, and governance needs.",
  },
  closing:
    "Each accelerator can be configured to fit your operating environment, deployed in stages, and expanded as business needs evolve.",
  cta: { label: "Explore AI Accelerators", href: "/accelerators" },
};

export const capabilities = {
  eyebrow: "Capabilities and Solutions",
  heading: "The Expertise to Build. The Intelligence to Transform.",
  paragraphs: [
    "Enterprise transformation requires more than models and automation tools. It takes the right combination of strategy, engineering, integration, and operational expertise.",
    "From strategy and solution design to implementation, integration, and ongoing optimization, ArqAI brings the expertise and delivery capabilities to take AI initiatives beyond proof of concept and into everyday enterprise operations.",
  ],
  items: [
    { title: "Workflow Strategy and Assessment", body: "Identify where AI can make the greatest difference. We assess processes, data, systems, and business priorities to define a practical path to implementation." },
    { title: "Agentic AI Development", body: "Build intelligent agents that can reason, coordinate tasks, use enterprise tools, and act within defined business rules and approval boundaries." },
    { title: "Enterprise Integration", body: "Connect AI solutions with the applications, data platforms, and workflows your business already use." },
    { title: "QA Testing", body: "Validate AI solutions, applications, and workflows through rigorous testing to ensure functionality, reliability, performance, and quality before deployment." },
    { title: "User Acceptance Testing", body: "Ensure solutions meet business requirements and user expectations through real-world scenario testing and stakeholder validation before go-live." },
    { title: "Governance and Responsible AI", body: "Build in permissions, policy controls, human oversight, traceability, and auditability from the start." },
    { title: "AI-Powered Automation", body: "Reduce manual effort, improve process consistency, and enable faster execution across business functions." },
    { title: "Managed AI Operations", body: "Monitor, evaluate, optimize, and expand AI solutions after deployment to keep them aligned with changing business needs." },
  ],
  cta: { label: "Explore Our Capabilities", href: "/services" },
};

export const fabric = {
  eyebrow: "The ArqAI Operating Fabric",
  heading: "The Foundation That Makes Enterprise Transformation Possible.",
  intro:
    "The ArqAI Operating Fabric is our defining differentiator: a unified foundation that connects AI intelligence with enterprise data, applications, workflows, and governance. It brings together the essential components required to build, deploy, manage, and scale AI across complex business environments.",
  layers: [
    { no: "01", title: "Workflow Intelligence", body: "Understand how work moves across the enterprise: its decisions, handoffs, data, exceptions, and performance measures." },
    { no: "02", title: "Governance Plane", body: "Build permissions, policies, approval paths, human review, and audit trails into the way AI operates." },
    { no: "03", title: "Integration Layer", body: "Connect agents and AI workflows to existing enterprise systems, including CRM, ERP, ITSM, data platforms, identity systems, and knowledge bases." },
    { no: "04", title: "Operating Loop", body: "Continuously monitor, evaluate, refine, and expand AI workflows as business requirements and operating conditions change." },
  ],
  result:
    "Unlike a standalone AI platform, the Operating Fabric is backed by ArqAI's hands-on implementation and delivery expertise. It provides the foundation, while our teams ensure that the intelligence, integrations, and workflows work together in the context of your business.",
  cta: { label: "Explore the Operating Fabric", href: "/platform" },
};

export const whyArqai = {
  eyebrow: "Why ArqAI",
  heading: "Built Around Your Business. Designed for Enterprise Transformation.",
  paragraphs: [
    "Enterprise AI is not just about what technology can do. It is about how it can transform the way your organization operates, competes, and creates value.",
    "ArqAI brings together practical engineering, reusable solution frameworks, enterprise integration, and governance to make that transformation real.",
  ],
  items: [
    { title: "Business-First Thinking", body: "We begin with business challenges, not technology trends. Every engagement is shaped around a clear workflow, ownership, and measurable outcomes." },
    { title: "Accelerator-Backed Transformation", body: "Reusable AI frameworks that reduce development effort, accelerate implementation, and bring business solutions closer to production." },
    { title: "Production-Focused Engineering", body: "We take solutions beyond prototypes and controlled environments into production systems that support everyday business operations." },
    { title: "Integration Without Disruption", body: "Direct implementation and integration by ArqAI's own delivery teams, connecting AI capabilities to real business processes, systems, and outcomes." },
    { title: "Governance Built into Every Workflow", body: "Enterprise-grade security, accountability, and governance embedded across AI solutions. Proven in regulated industries, applicable across every sector." },
    { title: "Continuous Improvement", body: "Our engagement does not end at go-live. We monitor performance, refine workflows, and help AI capabilities evolve with your business." },
  ],
};

export const howWeWork = {
  eyebrow: "How We Work",
  heading: "From Business Challenge to Lasting Impact.",
  intro:
    "We bring strategy, engineering, deployment, and ongoing operations together in one connected approach, helping enterprises move from identifying opportunities to implementing and scaling meaningful change.",
  steps: [
    { no: "01", title: "Strategy", body: "Understand the business challenge, identify the right workflow, and define the outcomes that matter." },
    { no: "02", title: "Build", body: "Develop the AI solution around your data, systems, technology environment, and governance requirements." },
    { no: "03", title: "Deploy", body: "Integrate the solution into your production environment with the controls, testing, and change management it requires." },
    { no: "04", title: "Run and Evolve", body: "Monitor performance, improve the solution, and expand its capabilities as your business grows." },
  ],
  assessment: {
    // "Blind-Spot Assessment." sits on its own line and never splits.
    heading: "Start With the ArqAI",
    headingEnd: "Blind-Spot Assessment.",
    subheading: "Identify where AI can transform your business, and what is holding it back.",
    paragraphs: [
      "Before investing in another AI initiative, understand where your enterprise is missing opportunities.",
      "The ArqAI Blind-Spot Assessment helps identify process inefficiencies, disconnected workflows, data limitations, and opportunities where AI can create measurable business value.",
    ],
    listTitle: "Through a focused assessment, we help you:",
    points: [
      "Identify high-value AI opportunities across business functions.",
      "Uncover operational and process inefficiencies.",
      "Evaluate data, application, and integration readiness.",
      "Identify governance and implementation requirements.",
      "Prioritize opportunities based on business impact and feasibility.",
    ],
    closing: "Walk away with a clearer picture of where to begin, what to prioritize, and how to move towards implementation.",
    primaryCta: { label: "Request Your Blind-Spot Assessment", href: "/engage-us" },
    secondaryCta: { label: "Explore Our Case Studies", href: "/case-studies" },
  },
};

export const closing = {
  heading: "Transform What's Possible and Beyond With AI.",
  paragraphs: [
    "The next phase of enterprise growth will be shaped by how intelligently organizations apply AI to transform their business.",
    "With governance built in, accelerators that speed implementation, and the expertise to deliver at enterprise scale, ArqAI helps turn AI ambition into business transformation.",
  ],
  kicker: "Let's transform what's next.",
  primaryCta: { label: "Start a Conversation", href: "/engage-us" },
  secondaryCta: { label: "Explore ArqAI Accelerators", href: "/accelerators" },
};
