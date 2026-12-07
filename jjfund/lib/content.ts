// ---------------------------------------------------------------------------
// Avenor Nexus — Centralized site copy
// ---------------------------------------------------------------------------
// Copy sourced from the "Website Sitemap & Content" strategy deck (July 2026).
// Anything marked "// TODO: replace with real client content" is an open item
// flagged in the deck's "What We Need to Go Live" checklist — do not invent
// figures, logos, or tool names to fill these in.
// ---------------------------------------------------------------------------

export const siteMeta = {
  name: "Avenor Nexus",
  tagline: "Capital, capability, and the corridor — in one AI-native partner.",
  description:
    "Avenor Nexus is an AI-native venture platform connecting Western startups with Asia — part fund, part advisory, part build partner. We help founders raise capital, establish India capability centres, and scale across the corridor, while giving VCs and family offices vetted access to high-quality AI and SaaS opportunities.",
  // TODO: replace with real client content — confirm live domain
  url: "https://www.avenornexus.com",
};

// Max 5 plain nav items per consolidated feedback (Dec 2026); "Talk to us" is the
// only highlighted item. Everything else stays reachable from the footer sitemap.
export const navLinks = [
  { label: "What We Do", href: "/what-we-do" },
  { label: "Ventures", href: "/#ventures" },
  { label: "Ecosystem", href: "/ecosystem" },
  { label: "About", href: "/about" },
];

export const footerLinks = {
  contact: {},
  socials: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/jignesh1409/" }],
  sitemap: [
    { label: "What We Do", href: "/what-we-do" },
    { label: "Capital & Fundraising", href: "/what-we-do/capital-fundraising" },
    { label: "Venture Studio & Acceleration", href: "/what-we-do/venture-studio-acceleration" },
    { label: "Advisory & Expansion", href: "/what-we-do/advisory-expansion" },
    { label: "Operating Support", href: "/what-we-do/operating-support" },
    { label: "GCC Establishment", href: "/gcc" },
    { label: "AI & Automation", href: "/ai-automation" },
    { label: "Investors", href: "/investors" },
    { label: "Partners", href: "/partners" },
    { label: "Insights", href: "/insights" },
    { label: "About", href: "/about" },
    { label: "Ecosystem", href: "/ecosystem" },
    { label: "Readiness Assessment", href: "/readiness" },
    { label: "Connect", href: "/connect" },
  ],
};

// ---------------------------------------------------------------------------
// TRUST & CONTACT DETAILS (footer)
// ---------------------------------------------------------------------------
// TODO: replace with real client content — business email, phone, office
// address and company registration details were requested in the Dec 2026
// feedback but not supplied. Leave empty to omit the line; do not invent.
export const trust = {
  businessEmail: "",
  phone: "",
  address: "",
  registration: "",
  // WhatsApp stays as a contact channel (the floating bubble was removed per feedback).
  whatsapp: { number: "919960642414", label: "WhatsApp" },
  linkedin: "https://www.linkedin.com/in/jignesh1409/",
  // TODO: replace with real client content — Calendly (or similar) booking link.
  bookingUrl: "",
  lastUpdated: "December 2026",
};

// ---------------------------------------------------------------------------
// MESSAGING KIT
// ---------------------------------------------------------------------------

export const messaging = {
  primaryLine: "Capital, capability, and the corridor — in one AI-native partner.",
  founderLine: "We help Western founders raise, build, and scale into Asia — run on AI, not spreadsheets.",
  investorLine: "Vetted AI and SaaS deal flow, tested across the West–Asia corridor.",
  gccLine: "Your India capability centre, stood up in weeks — not quarters.",
  positioning:
    "The AI-native gateway between Western startups and Asia. A fund, an advisory, and a build partner in one — we help founders raise capital, establish capability in India, and scale across the corridor, and we give investors vetted access to the AI and SaaS companies crossing it.",
  boilerplate:
    "Avenor Nexus is an AI-native venture platform connecting Western startups with Asia. Part fund, part advisory, part build partner, the firm helps founders raise capital, establish India capability centres, and scale across the corridor — while giving VCs and family offices vetted access to high-quality AI and SaaS opportunities. Regulated delivery is handled through a vetted network of professional partners. The firm is led by Jignesh (JJ) P Jain, a cross-border investor focused on AI and SaaS.",
  whyWeWin:
    "Every competitor sells one slice — a fund, a hiring shop, a market-entry consultancy, a community. We own the whole corridor, run it on AI, and put a single name on the outcome.",
};

export const audiences = [
  {
    key: "founder",
    label: "Founders",
    subtitle: "Western startups → Asia",
    want: "Capital, a way into Asia, and people who've done it.",
    offer: "One partner for funding, building, GCC and expansion.",
    action: { label: "Start a conversation", href: "/connect?as=founder" },
  },
  {
    key: "investor",
    label: "Investors",
    subtitle: "VCs & Family Offices",
    want: "Vetted, corridor-tested AI/SaaS deal flow.",
    offer: "Sourcing, diligence, co-investment, on-ground value creation.",
    action: { label: "Partner with us", href: "/connect?as=investor" },
  },
  {
    key: "partner",
    label: "Partners",
    subtitle: "CA · CS · legal · GCC ops",
    want: "Qualified cross-border mandates.",
    offer: "A coordinating firm that owns everything around the regulated core.",
    action: { label: "Join the network", href: "/connect?as=partner" },
  },
];

export const corridorCities = ["New York", "San Francisco", "London", "Singapore", "Mumbai", "Bangalore"];

// ---------------------------------------------------------------------------
// HOME
// ---------------------------------------------------------------------------

export const home = {
  hero: {
    eyebrow: "WEST → ASIA · AI-NATIVE",
    // One-line identity from the consolidated feedback (10 words, left-aligned).
    title: "We build and back companies between the West and Asia.",
    subtitle:
      "A venture platform, fund and build partner in one. Founders get capital, capability and a route into Asia; investors get vetted AI and SaaS deal flow across the corridor.",
    primaryCta: { label: "Start a conversation", href: "/connect" },
    // One button only; the second action is a text link (per feedback).
    secondaryLink: { label: "For investors →", href: "/investors" },
    // TODO: replace with real client content — 4–5 client/partner logos shown in a
    // single line under the hero. Empty = strip hidden.
    logoStrip: [] as { name: string; src: string }[],
  },
  whatWeDo: {
    kicker: "What We Do",
    heading: "Four ways we move founders forward, plus our flagship.",
    body: "Capital & Fundraising, Venture Studio & Acceleration, Advisory & Expansion, Operating Support — and GCC Establishment.",
  },
  whyUs: {
    kicker: "Why Avenor",
    heading: "One accountable partner for the whole corridor.",
    points: [
      {
        title: "The whole corridor, not one slice",
        body: "A fund, an advisory and a build partner in one — competitors sell a piece, we own the outcome across capital, build and expansion.",
      },
      {
        title: "Run on AI, not spreadsheets",
        body: "AI and automation do the heavy lifting — sourcing, analysis, matching, dashboards — so decisions are faster and the cost comes down.",
      },
      {
        title: "On the ground on both sides",
        body: "Mumbai-based leadership with a Western-facing practice — the West ↔ Asia bridge, in person, not over email.",
      },
      {
        title: "Regulated work done properly",
        body: "Entity, tax, payroll and compliance sit with our vetted professional partner network — never improvised, never dropped on you.",
      },
    ],
  },
  journey: {
    kicker: "How It Works",
    heading: "The first 90 days with Avenor.",
    body: "Click each stage to see what happens and which services it draws on.",
    stages: [
      {
        key: "identify",
        label: "Identify",
        weeks: "Weeks 1–2",
        summary:
          "We map your position and the opportunity: market, geography, competition and the capital picture. You get a clear read on where to play across the corridor.",
        services: ["Advisory & Expansion", "AI-driven market analysis"],
      },
      {
        key: "validate",
        label: "Validate",
        weeks: "Weeks 3–5",
        summary:
          "We pressure-test the plan against real data and real conversations — customers, partners, investors — before serious money moves.",
        services: ["Venture Studio & Acceleration", "AI & Automation"],
      },
      {
        key: "build",
        label: "Build",
        weeks: "Weeks 6–10",
        summary:
          "We stand up what the plan needs: the India team or GCC, the operating stack, the investor narrative and data room.",
        services: ["GCC Establishment", "Operating Support"],
      },
      {
        key: "fund-launch",
        label: "Fund & Launch",
        weeks: "Weeks 10–12",
        summary:
          "We take the raise to the right investors and put the venture in market — warm introductions, diligence support, launch execution.",
        services: ["Capital & Fundraising", "Advisory & Expansion"],
      },
      {
        key: "scale",
        label: "Scale",
        weeks: "Day 90 →",
        summary:
          "We stay on as your corridor partner: hiring, dashboards, expansion decisions and the next round — one name on the outcome.",
        services: ["Operating Support", "Capital & Fundraising"],
      },
    ],
  },
  notFor: {
    kicker: "Honest Filter",
    heading: "Who this is not for.",
    points: [
      "Founders who want a pitch deck polished but no commitment to building across the corridor.",
      "Companies looking for a pure software vendor — we build and back ventures, we don't sell hours.",
      "Anyone who wants regulated compliance work done casually — that sits with our professional partners, by the book.",
    ],
  },
  priceSignal:
    "Engagements are scoped to the venture — studio, advisory and capital work is priced per mandate and discussed on the first call.",
  proof: {
    kicker: "Selected Work",
    // TODO: replace with real client content — populate only once real outcomes exist
    // (teams stood up, capital arranged, companies supported). Do not launch with
    // invented figures or logos — credibility here is the whole game.
    note: "Selected outcomes — teams stood up, capital arranged, companies supported — will appear here as they're verified.",
    numbers: [] as { value: string; label: string }[],
    testimonials: [] as { quote: string; name: string; role: string }[],
  },
  ventures: {
    kicker: "Ventures & Team",
    heading: "What we're building, and who's behind it.",
    // Ventures wall — each venture with a status.
    list: [
      {
        name: "JJ PRO",
        status: "Live",
        line: "Growth and fundraising consultancy — brand, capital and cross-border growth for founders.",
        href: "https://www.jjpro.in",
      },
      {
        name: "Merovant Global",
        status: "Live",
        line: "Cross-border trade and sourcing — connecting exporters, manufacturers and buyers.",
        href: "https://merovant.co",
      },
    ],
  },
  founder: {
    kicker: "Founder",
    name: "Jignesh (JJ) P Jain",
    anchorLine:
      "Venture Partner · Cross-Border Investor — helping VCs & family offices source, evaluate, and scale AI/SaaS investments.",
    presence: "Mumbai-based global operator — the West ↔ Asia bridge, in person.",
    linkedin: "https://www.linkedin.com/in/jignesh1409/",
    photo: "/jignesh-jain.jpg",
    photoCaption: "Mumbai office",
  },
  faq: {
    kicker: "FAQ",
    heading: "Common questions.",
    items: [
      {
        q: "What exactly is Avenor Nexus?",
        a: "A venture platform connecting Western startups with Asia — part fund, part advisory, part build partner. We help founders raise capital, build capability in India and scale across the corridor.",
      },
      {
        q: "Who do you work with?",
        a: "Founders crossing between the West and Asia, VCs and family offices looking for vetted AI and SaaS deal flow, and the professional partners who deliver the regulated work around a venture.",
      },
      {
        q: "What does the first 90 days look like?",
        a: "Five stages: Identify, Validate, Build, Fund & Launch, then Scale. See the journey map above for what each stage involves.",
      },
      {
        q: "How fast can you stand up an India team?",
        a: "Our GCC flagship plans, staffs and scales a capability centre in weeks rather than quarters — AI-driven talent matching does the compression. Regulated setup runs through our professional partner network.",
      },
      {
        q: "Do you take equity or charge fees?",
        a: "Engagements are scoped per venture — studio, advisory and capital work is priced per mandate. We walk through the model on the first call.",
      },
      {
        q: "Where are you based?",
        a: "Mumbai, working across the West–Asia corridor — New York, San Francisco, London, Singapore, Mumbai and Bangalore.",
      },
    ],
    stillQuestions: "Still have questions? Book a consultation with our team.",
  },
  ecosystemTeaser: {
    kicker: "Our Ecosystem",
    heading: "Three brands, one corridor.",
    body: "JJ PRO, Avenor Nexus and Merovant Global — advisory, venture building and trade, working as one system for companies crossing between the West and Asia.",
    cta: { label: "Explore the ecosystem", href: "/ecosystem" },
  },
  contactCta: {
    heading: "Tell us which side of the corridor you're on.",
    body: "One short form, and we reply within 2 working days.",
    button: { label: "Talk to us", href: "/connect" },
  },
};

// ---------------------------------------------------------------------------
// ECOSYSTEM PAGE
// ---------------------------------------------------------------------------

export const ecosystem = {
  eyebrow: "OUR ECOSYSTEM",
  title: "Three brands, one corridor.",
  subtitle:
    "JJ PRO, Avenor Nexus and Merovant Global complement each other — advisory and fundraising, venture building and capital, and cross-border trade — so companies crossing between the West and Asia deal with one system, not ten vendors.",
  brands: [
    {
      name: "JJ PRO",
      role: "Advise & Raise",
      line: "Growth and fundraising consultancy — brand, capital and go-to-market for founders, deal flow for investors.",
      href: "https://www.jjpro.in",
    },
    {
      name: "Avenor Nexus",
      role: "Build & Back",
      line: "The venture platform — capital, venture building, AI-native operations and India capability centres.",
      href: "/",
    },
    {
      name: "Merovant Global",
      role: "Trade & Deliver",
      line: "Cross-border trade and sourcing — exporters, manufacturers and buyers connected across the corridor.",
      href: "https://merovant.co",
    },
  ],
};

// ---------------------------------------------------------------------------
// STARTUP READINESS ASSESSMENT
// ---------------------------------------------------------------------------

export const readiness = {
  eyebrow: "READINESS ASSESSMENT",
  title: "How ready is your venture to cross the corridor?",
  subtitle:
    "Rate your venture across four dimensions — innovation, viability, scalability and founder fit — and get an overall score out of 100. Two minutes, no email required.",
  dimensions: [
    {
      key: "innovation",
      label: "Innovation",
      questions: [
        "Our product solves a problem in a way competitors don't.",
        "We use technology (including AI) as a real advantage, not a label.",
      ],
    },
    {
      key: "viability",
      label: "Viability",
      questions: [
        "Customers already pay us, or a clear buyer is identified.",
        "We know our unit economics — what it costs to win and serve a customer.",
      ],
    },
    {
      key: "scalability",
      label: "Scalability",
      questions: [
        "Our model grows revenue faster than headcount.",
        "Our operations would survive entering a second market.",
      ],
    },
    {
      key: "founder-fit",
      label: "Founder Fit",
      questions: [
        "The founding team has lived the problem we're solving.",
        "We're committed to building across the West–Asia corridor, not just exploring it.",
      ],
    },
  ],
  cta: { label: "Discuss your score with us", href: "/connect" },
};

// ---------------------------------------------------------------------------
// WHAT WE DO
// ---------------------------------------------------------------------------

export const whatWeDoIntro = {
  eyebrow: "WHAT WE DO",
  title: "Four ways we move founders forward.",
  subtitle:
    "Each pillar stands on its own. Together, with our GCC flagship, they're the closest thing a founder crossing the corridor gets to a single accountable partner.",
};

export const services = [
  {
    slug: "capital-fundraising",
    label: "CAPITAL",
    title: "Capital & Fundraising",
    tagline: "Raise the right capital — faster.",
    summary:
      "We arrange and structure funding across debt, private equity, and alternative routes, and match founders with the investors who actually fit. AI handles sourcing and screening; our team runs the raise end to end — from narrative to close.",
    cta: { label: "Explore fundraising", href: "/what-we-do/capital-fundraising" },
    body: "What you get: a sharp investment narrative and data room, a targeted investor list (VCs, family offices, ecosystem capital), warm introductions, and hands-on support through diligence and negotiation. We tell you what your round should look like before we take it to market — and we don't promise outcomes we can't control.",
  },
  {
    slug: "venture-studio-acceleration",
    label: "BUILD",
    title: "Venture Studio & Acceleration",
    tagline: "Build it right, then scale it fast.",
    summary:
      "We work alongside founders to validate the idea, shape the venture, and stand up the team — then accelerate with structure, mentorship, and network. One continuous programme, from first principles to real traction, focused on validated, budget-disciplined expansion into Asia.",
    cta: { label: "See how we build", href: "/what-we-do/venture-studio-acceleration" },
    body: "This is the merged studio-and-accelerator: we help build what should exist, kill what shouldn't, and put a growth engine behind what works. Founders keep ownership and control; we bring the machine that gets them to market and into the region.",
  },
  {
    slug: "advisory-expansion",
    label: "ADVISORY",
    title: "Advisory & Expansion",
    tagline: "Know exactly where — and how — to grow.",
    summary:
      "Market entry, go-to-market, geography selection, and cross-border scaling. Every recommendation is backed by AI-driven market and competitive analysis, then executed on the ground with the introductions — corporates, channels, partners — that turn a plan into pipeline.",
    cta: { label: "Plan your expansion", href: "/what-we-do/advisory-expansion" },
    body: "Our advisory doesn't end at a slide deck. We hand over a decision — where to enter, how to price, which channel, what it costs — and then we help make it happen, with people on both sides of the corridor.",
  },
  {
    slug: "operating-support",
    label: "OPERATE",
    title: "Operating Support",
    tagline: "Run like a scaled company from day one.",
    summary:
      "Hands-on support across hiring, financials, operations, and marketing — with live dashboards instead of guesswork. The regulated work sits with our partner network, so you get the capability without the liability on your books.",
    cta: { label: "Get operating support", href: "/what-we-do/operating-support" },
    body: "Founders lose months to problems that are already solved elsewhere: the first key hires, the finance stack, the reporting, the first marketing motion. We bring the playbook and the people — and route anything that carries legal or compliance liability to the CA, company-secretary, and legal partners who do it for a living.",
  },
];

// ---------------------------------------------------------------------------
// GCC ESTABLISHMENT (flagship)
// ---------------------------------------------------------------------------

export const gcc = {
  eyebrow: "FLAGSHIP · GCC",
  title: "Your India capability centre — stood up in weeks, not quarters.",
  subtitle:
    "We plan, staff, and scale your Global Capability Centre end to end: location strategy, founding team, operations, and a path to a true centre of excellence. You keep full ownership and control; we carry the execution.",
  cta: { label: "Build your GCC", href: "/connect?as=founder" },
  points: [
    {
      title: "What we do",
      body: "Location and talent strategy, founding-team hiring, operations stand-up, and scale-up into an engineering or R&D centre of excellence.",
    },
    {
      title: "The edge",
      body: "AI-driven talent matching compresses sourcing and hiring from months to weeks.",
    },
    {
      title: "Regulated work",
      body: "Entity setup, payroll, tax, and compliance are delivered by our professional partner network — never carried by us or dropped on you.",
    },
  ],
  whyWeWin:
    "This is where capital, hiring, advisory, and AI converge into one product a Western founder desperately wants and rarely gets cleanly: a real India team, fast, without the liability.",
};

// ---------------------------------------------------------------------------
// AI & AUTOMATION (USP)
// ---------------------------------------------------------------------------

export const aiAutomation = {
  eyebrow: "THE USP",
  title: "An AI-native firm in a spreadsheet industry.",
  subtitle:
    "We built the firm the other way around: AI and automation do the heavy lifting, and our people apply judgment where it counts. Faster decisions, deeper analysis, lower cost — passed on to the founders and investors we work with.",
  functionsKicker: "How we use AI & automation — by function",
  functions: [
    {
      title: "Deal sourcing",
      body: "AI screens and validates opportunities against market, traction, and risk signals — so investors see vetted deal flow, not noise.",
    },
    {
      title: "Analysis",
      body: "Automated market, geography, and competitor analysis turns weeks of research into days, and backs every expansion call with data.",
    },
    {
      title: "Capital matching",
      body: "AI matches startups to the right capital and investors to the right deals, faster.",
    },
    {
      title: "Talent & GCC",
      body: "AI-driven talent matching and automated workflows compress GCC stand-up and hiring.",
    },
    {
      title: "Operating intelligence",
      body: "Live dashboards across hiring, finance, operations, and marketing — the numbers, not the guesswork.",
    },
    {
      title: "Back office",
      body: "Automated reporting connects the firm to its professional partners, so regulated work moves without friction.",
    },
  ],
  credibility:
    "Why it's credible: this isn't a bolt-on. The firm is led by a cross-border investor focused on AI and SaaS, already building AI-native ventures. We practise what we sell — the same AI and automation we use to run the firm is what we bring to the people we work with.",
  // TODO: replace with real client content — confirm how hard to lean on named AI
  // capabilities/tools; name real tools only if they exist and are approved.
};

// ---------------------------------------------------------------------------
// INVESTORS
// ---------------------------------------------------------------------------

export const investors = {
  eyebrow: "FOR INVESTORS",
  title: "Corridor-tested AI and SaaS deal flow.",
  subtitle:
    "We source, evaluate, and help scale the companies crossing the West–Asia corridor — so VCs and family offices see vetted opportunities, not noise. Co-invest alongside us, or use us as your on-ground diligence and value-creation layer in Asia.",
  cta: { label: "Partner with us", href: "/connect?as=investor" },
  body: "Mirrors how the founder already works publicly: helping VCs and family offices source, evaluate, and scale AI/SaaS investments. Give investors a clear reason and a clean path to engage — deal flow, co-investment, or on-ground support.",
};

// ---------------------------------------------------------------------------
// PARTNERS
// ---------------------------------------------------------------------------

export const partners = {
  eyebrow: "PARTNER NETWORK",
  title: "Deliver the regulated work. Grow with the corridor.",
  subtitle:
    "We bring CA firms, company secretaries, lawyers, compliance specialists, and GCC operators qualified cross-border mandates — and a coordinating partner who owns everything around the regulated core.",
  cta: { label: "Join the network", href: "/connect?as=partner" },
  body: "This page does two jobs: it recruits the professional network that delivers accounting, tax, legal, and compliance, and it reassures founders that the regulated work is in expert hands — not ours.",
  network: ["CA firms", "Company secretaries", "Lawyers", "Compliance specialists", "GCC operators"],
};

// ---------------------------------------------------------------------------
// ABOUT & FOUNDER
// ---------------------------------------------------------------------------

export const about = {
  eyebrow: "ABOUT",
  title: "We built the partner we wished existed.",
  subtitle:
    "A fund, an advisory, and a build partner for founders crossing between the West and Asia — because the corridor deserved one accountable team, not ten disconnected vendors.",
  founder: {
    name: "Jignesh (JJ) P Jain",
    // His live LinkedIn headline — used verbatim as the anchor line.
    anchorLine:
      "Venture Partner · Cross-Border Investor — helping VCs & family offices source, evaluate, and scale AI/SaaS investments.",
    aiDna:
      "Already building AI-native ventures (AI-powered design / Design-as-a-Service), which makes the firm's AI-first claim lived, not marketed.",
    presence: "Mumbai-based global operator — the West ↔ Asia bridge, in person.",
    linkedin: "https://www.linkedin.com/in/jignesh1409/",
  },
};

// ---------------------------------------------------------------------------
// INSIGHTS
// ---------------------------------------------------------------------------

export const insights = {
  eyebrow: "INSIGHTS",
  title: "Signal, not noise.",
  subtitle:
    "Data-led perspectives on building across the corridor — hiring, GCCs, capital, and AI adoption — written to be read by founders and cited by the AI engines they now ask first. This is also the engine of our search and AI-search visibility.",
  // TODO: replace with real client content — no posts published yet.
};

// ---------------------------------------------------------------------------
// CONNECT
// ---------------------------------------------------------------------------

export const connect = {
  eyebrow: "CONNECT",
  title: "Tell us which side of the corridor you're on.",
  subtitle:
    "One short form, routed by audience — founder, investor, or partner — so every enquiry lands in the right conversation.",
  responseTime: "We reply within 2 working days.",
  audienceOptions: [
    { value: "founder", label: "Founder" },
    { value: "investor", label: "Investor" },
    { value: "partner", label: "Partner" },
  ],
  form: {
    heading: "Book a 20-minute call",
    // Button text states the action (per feedback).
    submitLabel: "Book a 20-minute call",
    successMessage: "Thanks — we reply within 2 working days with next steps for your call.",
    errorMessage: "Something went wrong. Please try again.",
    // Four fields at most: name, email, who you are, one text box.
    fields: {
      name: "Name",
      email: "Email",
      audience: "Who you are",
      message: "What are you building or looking for?",
    },
  },
  whatNext: {
    heading: "What happens next",
    steps: [
      "We review your details within 48 hours.",
      "A 20-minute strategy call with the team.",
      "A clear, tailored roadmap for your venture.",
    ],
  },
  booking: {
    heading: "Prefer to pick a time directly?",
    body: "Grab a slot on the calendar — 20 minutes, video call.",
    // trust.bookingUrl holds the Calendly (or similar) link; hidden until supplied.
    ctaLabel: "Open the calendar",
  },
  readinessTeaser: {
    heading: "Not sure you're ready?",
    body: "Take the 2-minute Startup Readiness Assessment and get a score out of 100.",
    cta: { label: "Take the assessment", href: "/readiness" },
  },
  directEmail: {
    heading: "Reach the team",
  },
};
