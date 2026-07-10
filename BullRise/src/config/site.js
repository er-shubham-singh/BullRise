// Site Configuration and Static Content

export const siteConfig = {
  name: "Bullrise",
  title: "Bullrise - Building Future-Ready Digital Experiences",
  description: "At Bullrise, we build technology solutions that create meaningful impact. We help businesses transform digitally through innovative IT services and empower futures through skills and training.",
  logoText: "BULLRISE",
  contact: {
    email: "info@bullrise.com",
    phone: "+1 (555) 019-2834",
    address: "123 Tech Avenue, Suite 500, San Francisco, CA 94107",
  },
  social: {
    twitter: "https://twitter.com/bullrise",
    facebook: "https://facebook.com/bullrise",
    instagram: "https://instagram.com/bullrise",
    linkedin: "https://linkedin.com/company/bullrise",
  },
  
  // Navigation Menus
  nav: [
    { label: "Company", href: "/about" },
    { label: "Services", href: "/services/website-development" },
    { label: "Courses", href: "/courses" },
    { label: "Career", href: "/career" },
    { label: "Blog", href: "/blog" },
    { label: "Support", href: "/support" },
  ],
  
  // Statistics for Home Page
  stats: [
    { value: "100+", label: "PROJECTS DONE" },
    { value: "1000+", label: "CLIENTS SERVED" },
    { value: "25+", label: "NATIONS COVERED" },
    { value: "98%", label: "CLINIC SUCCESS" },
  ],

  // Team members
  team: [
    { name: "Piyush Bisht", role: "Co-Founder & CEO", image: "/team/member1.jpg" },
    { name: "Aarav Sharma", role: "Head of Technology", image: "/team/member2.jpg" },
    { name: "Vikram Malhotra", role: "Creative Director", image: "/team/member3.jpg" },
    { name: "Neha Sen", role: "Lead UI/UX Designer", image: "/team/member4.jpg" },
  ],

  // FAQ items
  faqs: [
    {
      question: "What services does Bullrise provide?",
      answer: "Bullrise provides end-to-end digital and IT solutions including custom web development, SaaS product development, portal development, scale and system optimization, dynamic web applications, UI/UX design, and professional IT training/certification courses."
    },
    {
      question: "How long does a website development project take?",
      answer: "The timeline depends on the complexity of the project. A standard corporate website takes 3-6 weeks, while complex web applications or custom SaaS products can take 2-4 months. We establish clear milestone deliverables at project kickoff."
    },
    {
      question: "Do you offer post-launch support and maintenance?",
      answer: "Yes, we provide flexible monthly support and maintenance packages. This includes security updates, server monitoring, backups, content updates, and ongoing technical improvements to ensure your digital solutions run smoothly."
    },
    {
      question: "Can I transition my existing legacy platform to Next.js?",
      answer: "Absolutely. We specialize in modernizing legacy architectures into fast, modern, and SEO-friendly React and Next.js applications, improving page speeds, conversion rates, and user experience."
    },
    {
      question: "What is your training and course curriculum?",
      answer: "Our courses are led by industry experts and cover high-demand skills like UI/UX design, Front-end development (React/Next.js), Data Analytics, and Graphic Design, including real-world case studies and placement assistance."
    }
  ],

  // Testimonials
  testimonials: [
    {
      company: "INTUIT",
      quote: "Bullrise delivered a modern and professional website that completely transformed our online presence. The team was supportive, creative, and highly professional.",
      author: "Piyush Bisht",
      role: "Product Owner"
    },
    {
      company: "MICROSOFT",
      quote: "Working with Bullrise was a game-changer. They built our customer portal on time and exceeded our performance expectations. Their React expertise is unmatched.",
      author: "Sarah Jenkins",
      role: "Engineering Lead"
    },
    {
      company: "STRIPE",
      quote: "The SaaS product they developed is robust, secure, and highly scalable. Their focus on clean code and design system implementation made integrations seamless.",
      author: "David Vance",
      role: "VP of Product"
    },
    {
      company: "INTUIT",
      quote: "Their team integrated with ours perfectly. They redesigned our interface, boosting user retention rates by 35% in just two months.",
      author: "Ananya Roy",
      role: "UX Lead"
    },
    {
      company: "ADOBE",
      quote: "Professionalism, technical mastery, and attention to detail. Bullrise is our go-to partner for all web application scalability requirements.",
      author: "Marcus Chen",
      role: "CTO"
    },
    {
      company: "INTUIT",
      quote: "The QA and testing workflows they implemented saved us dozens of production bugs. Highly recommend their automation expertise.",
      author: "Elena Petrova",
      role: "QA Director"
    }
  ],

  // Jobs Listings
  jobs: [
    { id: "job-1", title: "UI/UX Designer", category: "Design", type: "Full-Time", location: "San Francisco / Remote" },
    { id: "job-2", title: "UI/UX Designer", category: "Design", type: "Part-Time", location: "Remote" },
    { id: "job-3", title: "UI/UX Designer", category: "Design", type: "Contractor", location: "Hybrid" },
    { id: "job-4", title: "Web Developer", category: "Development", type: "Full-Time", location: "San Francisco / Remote" },
    { id: "job-5", title: "Web Developer", category: "Development", type: "Part-Time", location: "Remote" },
    { id: "job-6", title: "Web Developer", category: "Development", type: "Contractor", location: "Hybrid" },
    { id: "job-7", title: "Financial Analyst", category: "Finance", type: "Full-Time", location: "San Francisco / Hybrid" },
    { id: "job-8", title: "Financial Analyst", category: "Finance", type: "Part-Time", location: "Remote" },
    { id: "job-9", title: "Financial Analyst", category: "Finance", type: "Contractor", location: "Hybrid" },
  ],

  // Courses Listing
  courses: [
    { id: "c-1", title: "UI/UX Design", description: "Learn user research, wireframing, high-fidelity UI design using Figma, and prototyping.", duration: "3 Months", level: "Beginner to Advanced" },
    { id: "c-2", title: "Web Development", description: "Master HTML, CSS, JavaScript, React, Next.js, and modern back-end integration concepts.", duration: "4 Months", level: "Intermediate" },
    { id: "c-3", title: "Data Analytics", description: "Dive into SQL, Python, Excel, PowerBI, and learn to make data-driven corporate decisions.", duration: "3 Months", level: "Beginner" },
    { id: "c-4", title: "Graphic Design", description: "Master Adobe Illustrator, Photoshop, Indesign, and core typography and branding rules.", duration: "2 Months", level: "Beginner" },
  ],

  // Blog posts
  blogs: [
    { id: "b-1", title: "Modern Web Trends in 2026", category: "Technology", excerpt: "Discover why server-side frameworks and light-weight rendering are taking over standard SPA architectures.", date: "June 12, 2026", author: "Aarav Sharma" },
    { id: "b-2", title: "Designing for the Next Generation", category: "Design", excerpt: "How micro-interactions, dark modes, and voice user interfaces are transforming application accessibility.", date: "May 28, 2026", author: "Neha Sen" },
    { id: "b-3", title: "Scale Your SaaS to 100k Users", category: "Business", excerpt: "A guide to caching, edge databases, load-balancing, and container optimization strategies.", date: "May 15, 2026", author: "Piyush Bisht" },
  ]
};
