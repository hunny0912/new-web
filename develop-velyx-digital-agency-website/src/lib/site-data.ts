export const brand = {
  name: "Velyx Digital",
  email: "info@velyxdigital.in",
  phone: "+12149498249",
  queryRecipient: "studysmart.stream@gmail.com",
  tagline: "Websites, SEO, GMB ranking, and conversion systems for ambitious brands — crafted with editorial-grade design and measurable growth strategy.",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Web Design", href: "/web-design" },
  { label: "SEO & GMB", href: "/seo-gmb" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

// Ultra high-resolution photography (Pexels originals, 1920px+)
export const images = {
  analytics: "https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&w=1920",
  strategy: "https://images.pexels.com/photos/1181346/pexels-photo-1181346.jpeg?auto=compress&cs=tinysrgb&w=1920",
  team: "https://images.pexels.com/photos/3182800/pexels-photo-3182800.jpeg?auto=compress&cs=tinysrgb&w=1920",
  charts: "https://images.pexels.com/photos/7693686/pexels-photo-7693686.jpeg?auto=compress&cs=tinysrgb&w=1920",
  tablet: "https://images.pexels.com/photos/106344/pexels-photo-106344.jpeg?auto=compress&cs=tinysrgb&w=1920",
  planning: "https://images.pexels.com/photos/7794050/pexels-photo-7794050.jpeg?auto=compress&cs=tinysrgb&w=1920",
};

export const flowingMenuItems = [
  { link: "/web-design", text: "Web Design", image: images.analytics },
  { link: "/seo-gmb", text: "SEO Growth", image: images.charts },
  { link: "/seo-gmb", text: "GMB Ranking", image: images.tablet },
  { link: "/portfolio", text: "Portfolio", image: images.strategy },
];

export const services = [
  {
    title: "Custom Website Design",
    icon: "✦",
    summary: "Modern business, ecommerce, landing page, portfolio, booking, LMS, and custom web applications.",
    details: [
      "Responsive UI/UX designed for mobile, tablet, laptop, and desktop.",
      "Fast Next.js builds, conversion-focused sections, strong calls-to-action, and SEO-ready structure.",
      "Contact forms, dashboards, authentication, CMS-ready layouts, payment-ready pages, and analytics setup.",
    ],
  },
  {
    title: "SEO Growth System",
    icon: "↗",
    summary: "Technical SEO, on-page SEO, local SEO, keyword mapping, content planning, and performance improvement.",
    details: [
      "Site audits, Core Web Vitals improvements, title/meta strategy, schema markup, and indexing checks.",
      "Keyword clusters, competitor research, internal linking, blog planning, and conversion tracking.",
      "Monthly performance reporting with transparent ranking and traffic insights.",
    ],
  },
  {
    title: "Google Business Profile / GMB Ranking",
    icon: "◎",
    summary: "Optimize your Google Business Profile to increase calls, direction requests, reviews, and local visibility.",
    details: [
      "Profile optimization, service areas, categories, products, posts, Q&A, and photo strategy.",
      "Local citations, review growth workflow, and ranking checks for target service locations.",
      "No embedded map on the website, as requested — contact details are direct and clean.",
    ],
  },
  {
    title: "Branding & UI/UX",
    icon: "◈",
    summary: "Premium color systems, typography, wireframes, user flows, brand visuals, and high-trust interfaces.",
    details: [
      "Figma-style planning, landing page storytelling, trust sections, testimonials, and animation direction.",
      "Design systems that keep your website consistent and easy to extend in VS Code.",
      "Luxury gold-on-black palette with editorial serif typography and accessible contrast.",
    ],
  },
  {
    title: "Marketing Funnels",
    icon: "◆",
    summary: "Lead capture pages, email-ready funnels, analytics events, ad landing pages, and conversion optimization.",
    details: [
      "Forms connected to an API route that can store leads and forward them to your email provider.",
      "CTA testing, benefit-led copy, performance dashboards, and measurable growth experiments.",
      "Built to deploy on Vercel with environment variables for secure integrations.",
    ],
  },
  {
    title: "Maintenance & Speed",
    icon: "⚡",
    summary: "Security updates, bug fixes, uptime checks, speed tuning, backups, and ongoing improvements.",
    details: [
      "Clean code structure, reusable components, and clear folder names for VS Code editing.",
      "Image optimization guidance, bundle hygiene, accessibility review, and browser compatibility checks.",
      "Monthly support options for new sections, pages, and campaign launches.",
    ],
  },
];

export const packages = [
  {
    name: "Launch",
    price: "$299+",
    bestFor: "New businesses",
    features: ["5-page responsive website", "Basic SEO setup", "Contact form", "Speed optimization", "Vercel deployment guidance"],
  },
  {
    name: "Growth",
    price: "$699+",
    bestFor: "Local service brands",
    featured: true,
    features: ["10-page premium website", "SEO keyword structure", "GMB optimization plan", "Analytics dashboard sections", "Lead generation funnel"],
  },
  {
    name: "Scale",
    price: "Custom",
    bestFor: "Advanced platforms",
    features: ["Custom web app", "Login/dashboard modules", "Advanced SEO roadmap", "Database/API integration", "Ongoing optimization"],
  },
];

export const portfolio = [
  { title: "Local Clinic Growth Site", category: "Healthcare SEO", result: "+182% call inquiries", image: images.analytics },
  { title: "Premium Agency Landing Page", category: "Web Design", result: "3.4x lead conversion", image: images.strategy },
  { title: "Service Business GMB Sprint", category: "GMB Ranking", result: "Top 3 local pack", image: images.charts },
];

export const stats = [
  { label: "Average speed score", value: "96", suffix: "/100" },
  { label: "Lead-focused sections", value: "18+", suffix: "" },
  { label: "Device compatibility", value: "100", suffix: "%" },
  { label: "SEO launch checklist", value: "42", suffix: "+" },
];
