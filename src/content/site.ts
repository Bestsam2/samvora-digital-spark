/**
 * ============================================================================
 *  THE SAMVORA — EDITABLE SITE CONTENT
 * ============================================================================
 *  Everything in square brackets [like this] is a PLACEHOLDER.
 *  Replace placeholders only with real, verified, approved information:
 *   - contact details, social links, booking URL
 *   - stats (only numbers you can stand behind)
 *   - testimonials (only real quotes, with client permission)
 *   - projects / case studies and their results
 *   - team members
 *  Do not invent results, clients, logos or endorsements.
 *  Placeholders render in a muted style automatically (see isPlaceholder()).
 * ============================================================================
 */

export const isPlaceholder = (v: string) => /^\[.*\]$/.test(v.trim()) || v.trim() === "#";

export const company = {
  name: "The Samvora",
  tagline: "Digital growth partner for ambitious businesses",
  email: "[hello@yourdomain.com]",
  phone: "[+000 000 0000]",
  location: "[City, Country]",
  responseTime: "We reply to every enquiry within two working days.",
  /** Calendly / Cal.com URL. Leave "" to show the styled fallback. */
  bookingUrl: "",
  social: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "X / Twitter", href: "#" },
    { label: "Dribbble", href: "#" },
  ],
};

export const stats = [
  { value: "[00]+", label: "[Projects delivered — edit]" },
  { value: "[00]", label: "[Countries served — edit]" },
  { value: "[00]%", label: "[Client retention — edit]" },
  { value: "[0] yrs", label: "[Years in practice — edit]" },
];

export const testimonials = [
  { quote: "[Client testimonial placeholder — replace with a real, approved quote]", name: "[Client name]", role: "[Role, Company]" },
  { quote: "[Client testimonial placeholder — replace with a real, approved quote]", name: "[Client name]", role: "[Role, Company]" },
];

export const team = [
  { name: "[Team member name]", role: "[Founder & Strategy]" },
  { name: "[Team member name]", role: "[Design Lead]" },
  { name: "[Team member name]", role: "[Engineering Lead]" },
  { name: "[Team member name]", role: "[Growth & Performance]" },
];

export type ServiceSlug = "web" | "shopify" | "branding" | "seo" | "cro" | "paid" | "content" | "ai";
export const services: {
  slug: ServiceSlug; title: string; short: string; deliverables: string[];
  forWho: string; outcomes: string;
}[] = [
  { slug: "web", title: "Website Development", short: "Fast, accessible websites built to explain clearly and convert visitors.", deliverables: ["UX & information architecture", "Custom design system", "Responsive build", "CMS setup", "Performance & accessibility"], forWho: "Businesses whose site no longer reflects how good they are, or no longer brings in enquiries.", outcomes: "A site that loads quickly, reads clearly and gives every visitor an obvious next step." },
  { slug: "shopify", title: "Shopify & E-commerce", short: "Stores designed around how your customers actually shop.", deliverables: ["Shopify theme build", "Product page design", "Checkout & app review", "Migrations", "Subscriptions & bundles"], forWho: "Product brands launching, replatforming, or stuck at a plateau.", outcomes: "Smoother paths from product discovery to checkout, and a store your team can run." },
  { slug: "branding", title: "Branding", short: "Identity systems that make you recognisable and trusted.", deliverables: ["Positioning & messaging", "Logo & identity", "Typography & colour", "Brand guidelines", "Launch assets"], forWho: "New ventures and established businesses that have outgrown their look.", outcomes: "A consistent, distinctive brand that's easy to apply across every touchpoint." },
  { slug: "seo", title: "SEO & AI Search", short: "Get found on Google and in AI answers by people ready to buy.", deliverables: ["Technical SEO audit", "Keyword & intent mapping", "On-page optimisation", "Structured data", "AI search visibility"], forWho: "Businesses that are hard to find, or found for the wrong things.", outcomes: "Steady, compounding visibility for the searches that matter to your revenue." },
  { slug: "cro", title: "Conversion Optimisation", short: "Turn the traffic you already have into more leads and sales.", deliverables: ["Analytics & funnel review", "Heatmaps & session review", "Hypothesis backlog", "A/B testing", "Landing pages"], forWho: "Teams with traffic that isn't turning into enough customers.", outcomes: "Evidence-led improvements to the pages and steps that drive revenue." },
  { slug: "paid", title: "Paid Marketing", short: "Ad campaigns with clear goals, honest reporting and real accountability.", deliverables: ["Google & Meta Ads", "Campaign structure", "Creative testing", "Tracking setup", "Monthly reporting"], forWho: "Businesses spending on ads without confidence in the return.", outcomes: "Spend directed at what works, measured against goals agreed up front." },
  { slug: "content", title: "Content Creation", short: "Useful content that builds authority and supports sales.", deliverables: ["Content strategy", "Articles & guides", "Product & landing copy", "Social content", "Photo & video direction"], forWho: "Brands with expertise to share but no time or system to share it.", outcomes: "A content engine that earns attention and answers buyers' questions." },
  { slug: "ai", title: "AI Automation", short: "Remove repetitive work with practical, reliable automations.", deliverables: ["Process mapping", "Workflow automation", "AI assistants", "CRM & tool integration", "Team training"], forWho: "Teams losing hours to copy-paste, follow-ups and manual admin.", outcomes: "Hours returned to your team, with fewer dropped leads and errors." },
];

export type ProjectCategory = "Websites" | "Shopify" | "Branding" | "Growth";
export const projectCategories: ("All" | ProjectCategory)[] = ["All", "Websites", "Shopify", "Branding", "Growth"];
export const projects: {
  slug: string; name: string; client: string; category: ProjectCategory; summary: string;
  challenge: string; approach: string; delivered: string[]; results: string;
}[] = [
  { slug: "project-one", name: "[Project name]", client: "[Client name]", category: "Websites", summary: "[One-line project summary — edit]", challenge: "[Describe the client's challenge in their words — edit]", approach: "[Describe the approach and key decisions — edit]", delivered: ["[Deliverable]", "[Deliverable]", "[Deliverable]"], results: "[Add verified results]" },
  { slug: "project-two", name: "[Project name]", client: "[Client name]", category: "Shopify", summary: "[One-line project summary — edit]", challenge: "[Describe the client's challenge — edit]", approach: "[Describe the approach — edit]", delivered: ["[Deliverable]", "[Deliverable]", "[Deliverable]"], results: "[Add verified results]" },
  { slug: "project-three", name: "[Project name]", client: "[Client name]", category: "Branding", summary: "[One-line project summary — edit]", challenge: "[Describe the client's challenge — edit]", approach: "[Describe the approach — edit]", delivered: ["[Deliverable]", "[Deliverable]", "[Deliverable]"], results: "[Add verified results]" },
  { slug: "project-four", name: "[Project name]", client: "[Client name]", category: "Growth", summary: "[One-line project summary — edit]", challenge: "[Describe the client's challenge — edit]", approach: "[Describe the approach — edit]", delivered: ["[Deliverable]", "[Deliverable]", "[Deliverable]"], results: "[Add verified results]" },
  { slug: "project-five", name: "[Project name]", client: "[Client name]", category: "Shopify", summary: "[One-line project summary — edit]", challenge: "[Describe the client's challenge — edit]", approach: "[Describe the approach — edit]", delivered: ["[Deliverable]", "[Deliverable]"], results: "[Add verified results]" },
  { slug: "project-six", name: "[Project name]", client: "[Client name]", category: "Websites", summary: "[One-line project summary — edit]", challenge: "[Describe the client's challenge — edit]", approach: "[Describe the approach — edit]", delivered: ["[Deliverable]", "[Deliverable]"], results: "[Add verified results]" },
];

export const problems = [
  { problem: "Traffic, but no sales", solution: "We find where visitors drop off and fix the pages and steps that lose them.", services: ["cro", "web"] },
  { problem: "A site that feels out of date", solution: "A rebuilt site that reflects the quality of your work and loads in a blink.", services: ["web", "branding"] },
  { problem: "Invisible on Google and AI search", solution: "Technical fixes, structured content and authority building that get you surfaced.", services: ["seo", "content"] },
  { problem: "Ad spend without return", solution: "Clean tracking, tighter targeting and creative testing tied to real goals.", services: ["paid", "cro"] },
  { problem: "An inconsistent brand", solution: "One clear identity system, applied everywhere your customers meet you.", services: ["branding", "content"] },
  { problem: "Drowning in manual busywork", solution: "Automations that handle follow-ups, data entry and routine admin.", services: ["ai"] },
] as const;

export const process = [
  { title: "Audit", body: "We review your site, search presence, funnels and tools by hand to find what's holding growth back." },
  { title: "Strategy", body: "A prioritised plan with clear goals, scope and costs — focused on what will move the needle first." },
  { title: "Build", body: "Design, development and campaigns delivered in focused sprints, with you involved at every review." },
  { title: "Optimise", body: "We measure, learn and refine. Growth compounds when the work keeps improving after launch." },
];

export const principles = [
  { title: "One accountable team", body: "Strategy, design, build and marketing under one roof. No hand-offs, no finger-pointing." },
  { title: "Transparent reporting", body: "You see what we see. Plain-language reports tied to the goals we agreed." },
  { title: "No lock-in contracts", body: "We earn the next month by delivering this one. Your accounts and assets stay yours." },
  { title: "Measurable goals", body: "Every engagement starts with targets we can track, so progress is never a matter of opinion." },
];

export const faqs = [
  { q: "Who do you work with?", a: "Ambitious small and mid-sized businesses — e-commerce brands, service firms, startups and local businesses — that want their digital presence to drive real revenue." },
  { q: "How long does a typical project take?", a: "A focused website or Shopify build usually takes 6–10 weeks. Branding takes 4–8 weeks. SEO, CRO and paid marketing are ongoing, with a first round of improvements in the opening month." },
  { q: "How do you price your work?", a: "We scope each project against agreed goals and give you a fixed quote for builds, or a clear monthly fee for ongoing work. No hidden extras." },
  { q: "Do you have Shopify experience?", a: "Yes. We design and build custom Shopify themes, handle migrations, and optimise existing stores for speed and conversion." },
  { q: "What does the free growth audit include?", a: "A hand-reviewed look at your website UX, speed, SEO, AI search visibility, conversion paths, brand consistency, marketing and automation opportunities — delivered as personalised findings by email." },
  { q: "Do you work internationally?", a: "Yes. We work remotely with clients across time zones and schedule calls at times that suit you." },
  { q: "Do you offer ongoing support?", a: "Yes. Most clients stay on for optimisation, SEO, campaigns or maintenance. It's optional and there's no lock-in." },
];

export const solutionsByGoal = [
  { title: "Launch a new brand", body: "From positioning and identity to a launch-ready website.", services: ["branding", "web", "content"] },
  { title: "Grow an online store", body: "Faster stores, better product pages and campaigns that scale.", services: ["shopify", "cro", "paid"] },
  { title: "Get found on Google & AI search", body: "Technical SEO, content and structured data that earn visibility.", services: ["seo", "content"] },
  { title: "Turn traffic into leads & sales", body: "Clear messaging, focused pages and continuous testing.", services: ["cro", "web", "paid"] },
  { title: "Automate operations", body: "Connect your tools and remove repetitive manual work.", services: ["ai"] },
] as const;

export const solutionsByType = [
  { title: "E-commerce brands", body: "Shopify builds, conversion work and paid acquisition.", services: ["shopify", "cro", "paid", "content"] },
  { title: "Service businesses", body: "Websites and search strategies that generate qualified enquiries.", services: ["web", "seo", "cro", "ai"] },
  { title: "Startups", body: "A brand and site that make you credible from day one.", services: ["branding", "web", "paid"] },
  { title: "Local businesses", body: "Local search, a dependable site and simple automations.", services: ["seo", "web", "ai"] },
] as const;

export const insightCategories = ["All", "Growth", "Design", "SEO", "E-commerce", "Automation"] as const;
export const insights: { slug: string; title: string; category: (typeof insightCategories)[number]; excerpt: string; readTime: string; date: string; body: string[] }[] = [
  { slug: "why-traffic-doesnt-convert", title: "Why your traffic isn't turning into customers", category: "Growth", excerpt: "The most common conversion leaks we see — and how to start fixing them this week.", readTime: "6 min", date: "[Publish date]", body: ["[Article body placeholder — replace with your own writing.]", "[Add sections, examples and practical takeaways.]"] },
  { slug: "seo-for-ai-search", title: "Getting found in AI search answers", category: "SEO", excerpt: "How structured, credible content helps assistants recommend your business.", readTime: "7 min", date: "[Publish date]", body: ["[Article body placeholder — replace with your own writing.]"] },
  { slug: "shopify-product-pages", title: "Anatomy of a product page that sells", category: "E-commerce", excerpt: "A practical checklist for clearer, more persuasive Shopify product pages.", readTime: "5 min", date: "[Publish date]", body: ["[Article body placeholder — replace with your own writing.]"] },
  { slug: "brand-consistency", title: "Consistency is the cheapest brand upgrade", category: "Design", excerpt: "Why a simple, well-applied system beats a beautiful logo used badly.", readTime: "4 min", date: "[Publish date]", body: ["[Article body placeholder — replace with your own writing.]"] },
  { slug: "first-automations", title: "Five automations every small team should start with", category: "Automation", excerpt: "Low-risk workflows that free up hours without disrupting how you work.", readTime: "6 min", date: "[Publish date]", body: ["[Article body placeholder — replace with your own writing.]"] },
];

export const serviceTitle = (slug: string) => services.find((s) => s.slug === slug)?.title ?? slug;
