import 'dotenv/config';
import mongoose from 'mongoose';
import { Blog } from '../models/blog.models.js';
import dbConnect from '../config/db.js';

const dehradunLocations = [
  "Sahastradhara IT Park",
  "Rajpur Road",
  "Jakhan",
  "Mothrowala",
  "Karanpur",
  "EC Road",
  "Selaqui Industrial Area",
  "Haridwar Bypass",
  "Doon Valley",
  "Patel Nagar",
  "Prem Nagar",
  "Clement Town",
  "GMS Road",
  "Ballupur",
  "Vasant Vihar",
  "Dehradun city center"
];

const paxServices = [
  {
    name: "Website Development",
    category: "Web Engineering",
    keywords: ["web development", "website design", "custom websites", "wordpress developers", "next.js web app"],
    summary: "creating responsive, fast, and SEO-friendly websites to capture local search intent and scaling local brands.",
    capabilities: ["Responsive layouts", "Next.js performance tuning", "SEO indexing setup", "Local payment gateways"]
  },
  {
    name: "Custom Software Development",
    category: "Databases & Scaling",
    keywords: ["custom software", "erp systems", "crm modules", "database scaling", "enterprise applications"],
    summary: "building bespoke backend portals, CRM modules, and database structures that streamline daily operations.",
    capabilities: ["Workflow automation", "Database cluster sync", "Multi-tenant billing logs", "Agile custom blueprints"]
  },
  {
    name: "Mobile App Development",
    category: "Web Engineering",
    keywords: ["app developers", "mobile apps", "flutter apps", "react native apps", "android development"],
    summary: "programming high-performance native iOS/Android or hybrid cross-platform apps to maximize customer retention.",
    capabilities: ["React Native bridges", "Flutter app layout", "Device geofencing loops", "ASO search listings"]
  },
  {
    name: "Digital Marketing & SEO",
    category: "AI & Machine Learning",
    keywords: ["digital marketing", "seo services", "ppc campaigns", "google maps ranking", "performance ads"],
    summary: "optimizing online visibility, running performance marketing campaigns, and ranking brands on Google Map local lists.",
    capabilities: ["Local map rankings", "PPC ad campaigns", "Keyword content calendars", "Conversion rate loops"]
  },
  {
    name: "Creative Branding & Logo Design",
    category: "Web Engineering",
    keywords: ["logo design", "creative branding", "brand identity", "vector graphics", "ui/ux design systems"],
    summary: "crafting distinct vector assets, color schemes, typography layouts, and Figma brand guidelines for startups.",
    capabilities: ["Vector logo packaging", "Typography assets design", "UI/UX component systems", "Corporate style guides"]
  },
  {
    name: "SaaS Application Development",
    category: "Databases & Scaling",
    keywords: ["saas development", "multi-tenant databases", "subscription billing", "serverless scaling", "cloud apps"],
    summary: "engineering multi-tenant architectures, automated credit checkouts, and secure API gateways to power scalable software.",
    capabilities: ["Row-level db isolation", "Stripe subscription webhooks", "AWS serverless scales", "Usage dashboard tracking"]
  },
  {
    name: "Software Integration & IT Systems",
    category: "Databases & Scaling",
    keywords: ["api integrations", "software sync", "middleware adapters", "webhook configurations", "it support"],
    summary: "linking dynamic platforms, API endpoints, webhooks, and background processing systems without data friction.",
    capabilities: ["REST/GraphQL api adapters", "Queue brokers (BullMQ)", "Webhook triggers sync", "IT support audits"]
  },
  {
    name: "AI & Automation Integrations",
    category: "AI & Machine Learning",
    keywords: ["ai integration", "llm prompting", "rag vector search", "chatbot builders", "work automation"],
    summary: "deploying custom LLM integrations, RAG vector searches, and customer support chatbots to automate business tasks.",
    capabilities: ["LLM API connections", "RAG vector indexing", "Cosense similarity check", "Smart auto-reply bots"]
  }
];

const authors = [
  { name: "Piyush Bisht", role: "Quantitative Architect", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80" },
  { name: "Elena Petrova", role: "FinTech Integration Lead", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80" },
  { name: "David Vance", role: "Senior Web Engineer", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80" }
];

const images = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80"
];

// 1. Generate 30 unique local SEO blog posts for PaxTechs
const generatedBlogs = [];
for (let i = 0; i < 30; i++) {
  const loc = dehradunLocations[i % dehradunLocations.length];
  const svc = paxServices[i % paxServices.length];
  const author = authors[i % authors.length];
  const image = images[i % images.length];
  
  // Vary titles programmatically
  const titleTemplates = [
    `Scaling Businesses: Premium ${svc.name} in ${loc}`,
    `Why Startups in ${loc} Require Professional ${svc.name}`,
    `How to Boost Local Reach with ${svc.name} in ${loc}`,
    `Bespoke ${svc.name} Services: Case Studies from ${loc}`,
    `Top Local SEO Guide: Integrating ${svc.name} in ${loc}`,
    `Transforming Commerce in ${loc} with ${svc.name}`
  ];
  
  const title = titleTemplates[Math.floor(i / paxServices.length) % titleTemplates.length];
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + `-${i}`;
  
  const excerpt = `Discover how modern ${svc.name.toLowerCase()} helps businesses in Dehradun, specifically targeting markets around ${loc}, scale operations and capture local organic search.`;
  
  const dateObj = new Date();
  dateObj.setDate(dateObj.getDate() - (i * 4)); // spaced 4 days apart
  
  const content = `
    <p>As corporate operations in Dehradun expand, businesses from Mussoorie foothills to industrial areas like Selaqui require modern digital tools. General templates and manual processes introduce delays that turn customers away. Professional ${svc.name.toLowerCase()} provides customized blueprints to align your operations with local growth opportunities.</p>
    
    <h2>1. Identifying Local Challenges in ${loc}</h2>
    <p>Local businesses near ${loc} experience unique seasonal fluctuations. Whether handling booking rushes during tourist seasons, managing student registrations, or tracking logistics coordinates in Selaqui, a one-size-fits-all setup falls short.</p>
    <p>By implementing bespoke ${svc.name.toLowerCase()} systems, organizations can adapt their digital presence to handle localized search intents, billing loops, and database requirements efficiently.</p>
    
    <h2>2. Dynamic Capabilities & Optimization</h2>
    <p>Custom setups offer several performance benefits that standard setups lack:</p>
    <ul>
      <li><strong>${svc.capabilities[0]}</strong>: Tailored exactly to user behavior in the Doon Valley.</li>
      <li><strong>${svc.capabilities[1]}</strong>: Engineered for speed, reducing server response times under high loads.</li>
      <li><strong>${svc.capabilities[2]}</strong>: Focused on search algorithms and local indexing metrics.</li>
      <li><strong>${svc.capabilities[3]}</strong>: Protecting transactions using industry-standard security models.</li>
    </ul>
    
    <h2>3. The Long-Term SEO Perspective</h2>
    <p>Google algorithms prioritize websites that load instantly and provide specific, relevant information. When local customers search for services near ${loc}, clean structured coding and fast CDNs help rank your platform higher than competitors.</p>
    <p>Investing in custom ${svc.name.toLowerCase()} ensures your brand maintains high visibility in Dehradun and surrounding Uttarakhand regions, converting visitors into loyal clients.</p>
  `;
  
  generatedBlogs.push({
    title,
    slug,
    content,
    excerpt,
    metaTitle: `${title} | PaxTechs`,
    metaDescription: excerpt,
    metaKeywords: `dehradun, ${loc.toLowerCase()}, ${svc.keywords.join(", ")}, local seo, uttarakhand`,
    image,
    authorName: author.name,
    readTime: `${5 + (i % 5)} min read`,
    type: "paxtechs",
    category: svc.category,
    status: "published",
    createdAt: dateObj
  });
}

// 2. Static BullRise blogs
const bullriseBlogs = [
  {
    title: "AI Automation for Small Businesses",
    slug: "ai-automation-for-small-businesses",
    content: `
      <p>Artificial intelligence workflows help local operations manage emails, client bookings, and invoicing pipelines without manual efforts.</p>
      <h2>1. LLM Automation Wrappers</h2>
      <p>Configure text models to trigger notifications or write drafts based on custom inputs.</p>
      <h2>2. Auto-Responding Chatbots</h2>
      <p>Deploy grounded support tools to capture leads and direct them through checkout pipelines.</p>
    `,
    excerpt: "Discover accessible AI integrations that automate repetitive operations and improve conversion rates for growing companies.",
    metaTitle: "AI Automation Guide for Small Businesses | BullRise",
    metaDescription: "Automate bookkeeping, customer service, and newsletter campaigns with simple, zero-code artificial intelligence integrations.",
    metaKeywords: "ai, small business, automation, growth, software, tools",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    authorName: "Elena Petrova",
    readTime: "5 min read",
    type: "bullrise",
    category: "Business Automation",
    status: "published"
  },
  {
    title: "Maximizing ROI with Cloud-Scale Architectures",
    slug: "maximizing-roi-with-cloud-scale-architectures",
    content: `
      <p>Serverless microservices and auto-scaling server nodes ensure you only pay for resources when active users hit endpoints.</p>
      <h2>1. AWS Lambda Cost Containment</h2>
      <p>Set budget bounds and throttle triggers to prevent pricing spikes during script execution runs.</p>
      <h2>2. Redis Cache Layers</h2>
      <p>Cache query results to bypass expensive db connections and deliver immediate loading feeds.</p>
    `,
    excerpt: "Learn architectural strategies to balance cloud computing resource loads while reducing month-over-month infrastructure bills.",
    metaTitle: "AWS Cloud Scaling and Cost Optimization | BullRise",
    metaDescription: "Optimize server resources and database connections to handle peak scaling without driving up subscription costs.",
    metaKeywords: "aws, cloud computing, serverless, redis, lambda, optimization",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    authorName: "David Vance",
    readTime: "6 min read",
    type: "bullrise",
    category: "Cloud Architecture",
    status: "published"
  },
  {
    title: "Security Guidelines for Modern API Gates",
    slug: "security-guidelines-for-modern-api-gates",
    content: `
      <p>Modern APIs require JWT auth checks, rate-limiting, and strict CORS rules to protect customer profiles.</p>
      <h2>1. OAuth 2.0 Flow Controls</h2>
      <p>Structure secure access handshakes and manage client scopes dynamically.</p>
      <h2>2. JWT Secret Key Expirations</h2>
      <p>Define expiration policies and handle token signature rotations cleanly.</p>
    `,
    excerpt: "An exhaustive look into payload encryptions, API credential checks, and defensive security filters.",
    metaTitle: "Securing APIs and Web Gateway Terminals | BullRise",
    metaDescription: "Implement rate-limiting, CORS rules, and military-grade JWT tokens to protect backend databases from malicious botnets.",
    metaKeywords: "security, api, jwt, authorization, cors, gateway",
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80",
    authorName: "Piyush Bisht",
    readTime: "7 min read",
    type: "bullrise",
    category: "Cybersecurity",
    status: "published"
  }
];

// Combine all blogs for database insertion
const seedBlogs = [...generatedBlogs, ...bullriseBlogs];

const runSeeder = async () => {
  try {
    console.log("Starting Database Seeder script...");
    await dbConnect();
    
    console.log("Removing all old blog entries...");
    await Blog.deleteMany({});
    
    console.log(`Inserting ${seedBlogs.length} fresh blog posts...`);
    const insertedBlogs = await Blog.insertMany(seedBlogs);
    console.log(`Successfully seeded ${insertedBlogs.length} blog posts in MongoDB!`);
    
    process.exit(0);
  } catch (err) {
    console.error("❌ Database seeding failed:", err);
    process.exit(1);
  }
};

runSeeder();
