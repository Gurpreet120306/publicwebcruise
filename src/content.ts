export const services = [
  ["Custom website development", "A site shaped around your business, content and audience."],
  ["Full-stack web applications", "Purpose-built interfaces, APIs and data workflows."],
  ["E-commerce development", "Online stores with clear product journeys and checkout."],
  ["UI/UX design", "Accessible interfaces grounded in what people need to do."],
  ["Landing page development", "Focused pages for campaigns, products and launches."],
  ["Website redesign", "Refresh the structure, visuals and usability of an existing site."],
  ["Website maintenance", "Keep dependencies, content and releases up to date."],
  ["Domain, hosting and deployment", "Set up domains, hosting and a repeatable release process."],
  ["SEO and performance optimisation", "Improve crawlability, delivery and page responsiveness."],
  ["API integrations", "Connect the services and tools your team already uses."],
  ["AI integrations", "Add AI features where they help with a defined task."],
  ["Business automation", "Reduce repetitive work across your existing systems."],
  ["Website security and vulnerability assessment", "Review configuration and application code for defensive improvements."],
  ["Portfolio and personal websites", "Present your work, experience and point of view."],
  ["CMS and admin dashboards", "Give your team practical tools to manage content and operations."],
] as const;

export const scenes = [
  ["island", "Island opening", "Navigate Beyond Ordinary.", "We’re a passionate team creating websites that bring your ideas to life. From your first concept to the final launch, we’re here to build something extraordinary with you."],
  ["ocean", "Ocean crossing", "Open water.", "The galleon waits beyond the shallows."],
  ["approach", "Galleon approach", "A closer look.", "Follow the shoreline out to the galleon."],
  ["boarding", "Boarding", "Come aboard.", "The voyage continues on the Main Deck."],
  ["main-deck", "Main Deck", "Welcome to WebCruise", "We design and develop websites around your business, from the first idea to the final launch."],
  ["captains-cabin", "Captain’s Cabin", "Captain’s Cabin", "Three founders brought design and full-stack development together. Our aim is to make the web more useful, approachable and expressive."],
  ["crew-quarters", "Crew Quarters", "Crew Quarters", "WebCruise was founded by three collaborators."],
  ["cargo-hold", "Cargo Hold", "Cargo Hold", "Explore the design, development and maintenance services we offer."],
  ["treasure-room", "Treasure Room", "Treasure Room", "Take a look at BriefReady, a live WebCruise demonstration."],
  ["ship-workshop", "Ship Workshop", "Ship Workshop", "Change the filter and viewport to see how an interface adapts."],
  ["engine-room", "Engine Room", "Engine Room", "Our work spans semantic HTML, responsive interfaces, backend APIs, databases and deployment."],
  ["navigation-room", "Navigation Room", "Navigation Room", "A project moves through seven stages, with regular conversations along the way."],
  ["trading-room", "Trading Room", "Trading Room", "Tell us what you want to build. We prepare a proposal around your scope, priorities and timeline."],
  ["hall-of-honour", "Hall of Honour", "Hall of Honour", "Approved testimonials will appear here."],
  ["observation-deck", "Observation Deck", "Observation Deck", "Verified milestones will appear here."],
  ["captains-log", "Captain’s Log", "Captain’s Log", "Read about design, accessibility and building for the web."],
  ["map-room", "Map Room", "Map Room", "Answers to common questions about working with WebCruise."],
  ["communication-room", "Communication Room", "Start Your Voyage", "Tell us what you are working on and where you would like to take it."],
  ["return", "Return crossing", "Back to shore.", "The island comes back into view."],
  ["docking", "Island docking", "See you on the next voyage.", "Return to the island and find your next destination."],
] as const;

export const processSteps = ["Discovery", "Planning", "Design", "Development", "Testing", "Launch", "Maintenance"];
export const founders: { name: string; role: string; bio: string; photo?: string }[] = [
  { name: "Founder 1", role: "Co-founder", bio: "" },
  { name: "Founder 2", role: "Co-founder", bio: "" },
  { name: "Founder 3", role: "Co-founder", bio: "" },
];
export const faqs = [
  ["How do projects begin?", "We start by discussing your goals, audience and the work you need."],
  ["How long will it take?", "We estimate a schedule once we agree on the scope and dependencies."],
  ["How are quotes prepared?", "Quotes reflect the agreed scope, integrations and level of ongoing support."],
  ["Can you help with domain and hosting?", "Yes. We can help you select and configure both."],
  ["Do you offer maintenance?", "Yes. We can discuss ongoing updates and support during planning."],
  ["Who owns the website?", "Ownership and any third-party licences are set out in the project agreement."],
  ["How do revisions work?", "We agree on review points and revisions before work starts."],
  ["How will we communicate?", "We agree on a direct channel and a schedule for project updates."],
] as const;
export const contacts = [
  { label: "WhatsApp", href: process.env.WEBCRUISE_WHATSAPP },
  { label: "Email", href: process.env.WEBCRUISE_EMAIL ? "mailto:" + process.env.WEBCRUISE_EMAIL : undefined },
  { label: "Phone", href: process.env.WEBCRUISE_PHONE ? "tel:" + process.env.WEBCRUISE_PHONE : undefined },
];
export const links = [
  { label: "Social", href: process.env.WEBCRUISE_SOCIAL },
  { label: "Privacy policy", href: process.env.WEBCRUISE_PRIVACY },
  { label: "Terms of service", href: process.env.WEBCRUISE_TERMS },
];
