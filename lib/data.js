// Sample data for the entire website

export const services = [
  {
    id: 'web-development',
    icon: 'Globe',
    title: 'Web Development',
    shortDesc: 'High-performance, scalable web apps built with modern frameworks.',
    description:
      'We design and develop robust web applications that deliver exceptional user experiences. From MVPs to enterprise platforms, our team leverages the latest technologies to build fast, secure, and scalable solutions.',
    techStack: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
    useCases: [
      'E-commerce platforms with millions of SKUs',
      'SaaS dashboards and admin panels',
      'Progressive Web Apps (PWA)',
      'Real-time collaboration tools',
    ],
    color: 'from-indigo-500 to-blue-500',
    bg: 'rgba(99,102,241,0.08)',
    border: 'rgba(99,102,241,0.2)',
  },
  {
    id: 'mobile-development',
    icon: 'Smartphone',
    title: 'Mobile App Development',
    shortDesc: 'Native & cross-platform apps for iOS and Android users.',
    description:
      'We build beautiful, high-performance mobile applications for iOS and Android using React Native and Flutter. From consumer apps to enterprise mobility solutions, we deliver superior mobile experiences.',
    techStack: ['React Native', 'Flutter', 'Expo', 'Firebase', 'Swift', 'Kotlin'],
    useCases: [
      'Consumer lifestyle and social apps',
      'Field service and enterprise mobile apps',
      'mHealth and telemedicine platforms',
      'Mobile banking and fintech apps',
    ],
    color: 'from-violet-500 to-purple-500',
    bg: 'rgba(139,92,246,0.08)',
    border: 'rgba(139,92,246,0.2)',
  },
  {
    id: 'cloud-solutions',
    icon: 'Cloud',
    title: 'Cloud Solutions',
    shortDesc: 'Migrate, optimize, and scale your infrastructure on the cloud.',
    description:
      'We help businesses harness the full power of cloud computing. From cloud-native architecture to seamless migrations, our certified engineers optimize your infrastructure for cost, performance, and reliability.',
    techStack: ['AWS', 'GCP', 'Azure', 'Kubernetes', 'Terraform', 'CI/CD'],
    useCases: [
      'Cloud migration for legacy systems',
      'Multi-cloud and hybrid cloud architecture',
      'Cost optimization and FinOps',
      'Disaster recovery and high availability',
    ],
    color: 'from-cyan-500 to-teal-500',
    bg: 'rgba(34,211,238,0.08)',
    border: 'rgba(34,211,238,0.2)',
  },
  {
    id: 'ai-ml-solutions',
    icon: 'Brain',
    title: 'AI / ML Solutions',
    shortDesc: 'Intelligent systems that learn, predict, and automate at scale.',
    description:
      'Unlock the power of artificial intelligence for your business. We build custom ML models, NLP pipelines, computer vision systems, and AI-powered automation that deliver measurable ROI.',
    techStack: ['Python', 'TensorFlow', 'PyTorch', 'LangChain', 'OpenAI', 'Vertex AI'],
    useCases: [
      'Predictive analytics and forecasting',
      'Intelligent document processing (IDP)',
      'Conversational AI and chatbots',
      'Image recognition and CV pipelines',
    ],
    color: 'from-pink-500 to-rose-500',
    bg: 'rgba(236,72,153,0.08)',
    border: 'rgba(236,72,153,0.2)',
  },
  {
    id: 'ui-ux-design',
    icon: 'Palette',
    title: 'UI/UX Design',
    shortDesc: 'Designs that convert visitors into loyal customers.',
    description:
      'We craft pixel-perfect, user-centered designs that look stunning and drive business results. Our design process blends research, strategy, and creativity to deliver interfaces your users will love.',
    techStack: ['Figma', 'Adobe XD', 'Framer', 'Storybook', 'Principle', 'ProtoPie'],
    useCases: [
      'Product redesign and UX audits',
      'Design systems and component libraries',
      'Conversion rate optimization (CRO)',
      'Brand identity and visual design',
    ],
    color: 'from-orange-500 to-amber-500',
    bg: 'rgba(249,115,22,0.08)',
    border: 'rgba(249,115,22,0.2)',
  },
  {
    id: 'saas-development',
    icon: 'Layers',
    title: 'SaaS Development',
    shortDesc: 'End-to-end SaaS platforms built for growth and scale.',
    description:
      'We architect and build multi-tenant SaaS products from the ground up. Our team handles everything from subscription billing to role-based access, so you can focus on your customers.',
    techStack: ['Next.js', 'Stripe', 'Auth0', 'PostgreSQL', 'Redis', 'Kubernetes'],
    useCases: [
      'B2B SaaS platforms with multi-tenancy',
      'Subscription management and billing',
      'API-first product development',
      'White-label software solutions',
    ],
    color: 'from-emerald-500 to-green-500',
    bg: 'rgba(16,185,129,0.08)',
    border: 'rgba(16,185,129,0.2)',
  },
  {
    id: 'devops',
    icon: 'GitBranch',
    title: 'DevOps & Automation',
    shortDesc: 'Ship faster with bulletproof CI/CD pipelines and infrastructure.',
    description:
      'We streamline your development lifecycle with modern DevOps practices. From automated testing to zero-downtime deployments, we help your team ship features faster and more reliably.',
    techStack: ['GitHub Actions', 'Jenkins', 'Docker', 'Kubernetes', 'Ansible', 'Prometheus'],
    useCases: [
      'CI/CD pipeline design and implementation',
      'Infrastructure as Code (IaC)',
      'Monitoring, logging, and alerting',
      'Security automation (DevSecOps)',
    ],
    color: 'from-yellow-500 to-orange-500',
    bg: 'rgba(234,179,8,0.08)',
    border: 'rgba(234,179,8,0.2)',
  },
  {
    id: 'maintenance-support',
    icon: 'Shield',
    title: 'Maintenance & Support',
    shortDesc: '24/7 technical support and ongoing system optimization.',
    description:
      'Keep your digital assets running at peak performance. Our dedicated support teams provide proactive monitoring, regular updates, performance tuning, and rapid incident response.',
    techStack: ['PagerDuty', 'Datadog', 'Sentry', 'New Relic', 'Jira', 'Confluence'],
    useCases: [
      '24/7 production monitoring and on-call support',
      'Performance optimization and caching',
      'Security patching and compliance',
      'Legacy system modernization',
    ],
    color: 'from-slate-500 to-gray-500',
    bg: 'rgba(100,116,139,0.08)',
    border: 'rgba(100,116,139,0.2)',
  },
];

export const portfolioProjects = [
  {
    slug: 'fintech-dashboard',
    title: 'FinEdge – Banking Analytics Platform',
    category: 'SaaS / Web',
    tags: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    image: '/portfolio/fintech.jpg',
    problem:
      'A mid-sized fintech firm was relying on spreadsheets and disparate tools to track loan portfolios, causing reporting delays of 3–5 days and frequent human errors.',
    solution:
      'We built a real-time analytics dashboard integrating 12 data sources, with automated reporting, role-based access control, and a predictive risk scoring module powered by ML.',
    result:
      'Reporting time reduced from 3 days to 4 minutes. Data accuracy improved by 99.2%. The client onboarded 3 enterprise customers within 60 days of launch.',
    metrics: [
      { label: 'Reporting Speed', value: '43× faster' },
      { label: 'Data Accuracy', value: '99.2%' },
      { label: 'Revenue Impact', value: '$2.4M ARR' },
    ],
  },
  {
    slug: 'healthcare-app',
    title: 'MedTrack – Patient Management App',
    category: 'Mobile / Healthcare',
    tags: ['React Native', 'Firebase', 'Node.js'],
    image: '/portfolio/healthcare.jpg',
    problem:
      'A chain of 30+ clinics across India struggled with appointment scheduling, patient records, and prescription tracking across multiple locations with no central system.',
    solution:
      'We developed a cross-platform mobile app for patients and a web portal for clinic staff, with real-time sync, offline support, and HIPAA-compliant data storage.',
    result:
      '40% reduction in no-show rates via automated reminders. Patient satisfaction score jumped from 3.2 to 4.8/5. Deployed across 34 clinics in 90 days.',
    metrics: [
      { label: 'No-Show Reduction', value: '40%' },
      { label: 'Patient Rating', value: '4.8 / 5' },
      { label: 'Clinics Deployed', value: '34' },
    ],
  },
  {
    slug: 'ecommerce-platform',
    title: 'ShopNova – Headless E-Commerce',
    category: 'Web / E-Commerce',
    tags: ['Next.js', 'Shopify', 'GraphQL', 'Vercel'],
    image: '/portfolio/ecommerce.jpg',
    problem:
      'A D2C fashion brand with 500K+ SKUs had a legacy Magento store that took 12+ seconds to load on mobile, causing a 70% cart abandonment rate.',
    solution:
      'We rebuilt their storefront as a headless Next.js + Shopify app, implementing ISR, edge caching, lazy loading, and a custom checkout flow optimized for mobile.',
    result:
      'Page load reduced from 12s to 1.2s. Cart abandonment dropped by 38%. Mobile conversion rate increased by 2.4×. Lighthouse score: 97.',
    metrics: [
      { label: 'Load Time', value: '1.2s (was 12s)' },
      { label: 'Conversion Lift', value: '2.4×' },
      { label: 'Lighthouse Score', value: '97 / 100' },
    ],
  },
  {
    slug: 'logistics-ai',
    title: 'RouteIQ – AI Logistics Optimization',
    category: 'AI / ML',
    tags: ['Python', 'TensorFlow', 'React', 'GCP'],
    image: '/portfolio/logistics.jpg',
    problem:
      'A last-mile delivery company was spending $1.2M/year on fuel waste due to inefficient routing algorithms and manual dispatch decisions.',
    solution:
      'We built an AI-powered route optimization engine using historical delivery data, real-time traffic APIs, and reinforcement learning to dynamically re-route drivers.',
    result:
      'Fuel costs reduced by 31%. On-time delivery rate improved from 78% to 96%. The system now manages 2,000+ deliveries per day autonomously.',
    metrics: [
      { label: 'Fuel Cost Savings', value: '31%' },
      { label: 'On-Time Delivery', value: '96%' },
      { label: 'Daily Deliveries', value: '2,000+' },
    ],
  },
  {
    slug: 'devops-transformation',
    title: 'StreamOps – CI/CD Transformation',
    category: 'DevOps',
    tags: ['Kubernetes', 'GitHub Actions', 'Terraform', 'AWS'],
    image: '/portfolio/devops.jpg',
    problem:
      'A Series-B startup had a deployment process that took 4 hours, with frequent rollback failures and zero monitoring in production.',
    solution:
      'We redesigned their entire SDLC: containerized their monolith with Docker, set up Kubernetes on AWS EKS, implemented blue-green deployments, and integrated full observability.',
    result:
      'Deployment time reduced from 4 hours to 8 minutes. Zero unplanned downtime in 6 months post-launch. Developer productivity increased by 60%.',
    metrics: [
      { label: 'Deploy Time', value: '8 min (was 4hr)' },
      { label: 'Downtime', value: '0 incidents' },
      { label: 'Dev Productivity', value: '+60%' },
    ],
  },
  {
    slug: 'saas-startup',
    title: 'TaskFlow – B2B Project SaaS',
    category: 'SaaS / Web',
    tags: ['Next.js', 'Stripe', 'Auth0', 'Supabase'],
    image: '/portfolio/saas.jpg',
    problem:
      'A founding team had a validated idea for a project management SaaS but no technical team. They needed a complete product built in 90 days for their seed raise.',
    solution:
      'We built the entire product from scratch: multi-tenant architecture, Stripe subscription billing, SSO via Auth0, real-time collaboration with WebSockets, and a React dashboard.',
    result:
      'Launched on time in 87 days. Raised $750K seed round. 120 paying customers in the first month. NPS score of 72 at launch.',
    metrics: [
      { label: 'Built In', value: '87 days' },
      { label: 'Seed Raised', value: '$750K' },
      { label: 'NPS Score', value: '72' },
    ],
  },
];

export const testimonials = [
  {
    name: 'Rahul Mehra',
    role: 'CTO, FinEdge Technologies',
    avatar: 'RM',
    company: 'FinEdge',
    quote:
      'Bharat Perpetual delivered a system that transformed how we operate. Their team understood our domain deeply and delivered on time, every time. Highly recommended for any fintech build.',
    rating: 5,
  },
  {
    name: 'Priya Nair',
    role: 'Founder, MedTrack Health',
    avatar: 'PN',
    company: 'MedTrack',
    quote:
      'We went from chaos to clarity. The mobile app they built is not only beautiful but incredibly fast. Our clinic staff loves it, and our patients keep complimenting the experience.',
    rating: 5,
  },
  {
    name: 'Ankit Sharma',
    role: 'VP Engineering, ShopNova',
    avatar: 'AS',
    company: 'ShopNova',
    quote:
      'The performance gains after our headless rebuild were beyond what we expected. Load times are 10× faster and our conversion rate has never been higher. World-class work.',
    rating: 5,
  },
  {
    name: 'Divya Krishnan',
    role: 'Head of Operations, RouteLogix',
    avatar: 'DK',
    company: 'RouteLogix',
    quote:
      'Their AI team built a routing engine that saves us crores every year. The project was technically complex but they made the process smooth and transparent throughout.',
    rating: 5,
  },
  {
    name: 'Sanjay Patel',
    role: 'CEO, TaskFlow Inc.',
    avatar: 'SP',
    company: 'TaskFlow',
    quote:
      'We had 90 days to build an entire SaaS product for our seed raise. Bharat Perpetual made it happen — on time, on budget, and better than we imagined. Our investors were impressed.',
    rating: 5,
  },
];

export const teamMembers = [
  {
    name: 'Arjun Bharat',
    role: 'Founder & CEO',
    bio: 'Former engineering lead at TCS with 15 years building enterprise software. Passionate about democratizing IT for Indian businesses.',
    avatar: 'AB',
    linkedin: '#',
  },
  {
    name: 'Sneha Reddy',
    role: 'CTO & Co-Founder',
    bio: 'Ex-Google engineer specializing in distributed systems and cloud architecture. Leads our technical strategy and R&D team.',
    avatar: 'SR',
    linkedin: '#',
  },
  {
    name: 'Vikram Iyer',
    role: 'Head of Design',
    bio: 'Award-winning UX designer with experience at Razorpay and Swiggy. Believes great design is invisible but powerful.',
    avatar: 'VI',
    linkedin: '#',
  },
  {
    name: 'Meera Joshi',
    role: 'Head of Delivery',
    bio: 'PMP-certified project manager who has delivered 80+ digital projects. Obsessed with on-time, on-budget delivery.',
    avatar: 'MJ',
    linkedin: '#',
  },
];

export const values = [
  {
    icon: 'Target',
    title: 'Client-First Thinking',
    desc: 'Every decision we make starts with one question: does this create value for our client? We align our success with yours.',
  },
  {
    icon: 'Zap',
    title: 'Speed Without Compromise',
    desc: 'We move fast because speed is a competitive advantage — but we never cut corners on quality or security.',
  },
  {
    icon: 'Shield',
    title: 'Radical Transparency',
    desc: 'No surprises. Weekly updates, honest timelines, and open communication at every stage of the project.',
  },
  {
    icon: 'TrendingUp',
    title: 'Built for Scale',
    desc: 'We engineer solutions that grow with you — from 100 users to 10 million, your architecture is ready.',
  },
];

export const technologies = [
  { name: 'React', logo: '⚛️' },
  { name: 'Next.js', logo: '▲' },
  { name: 'Node.js', logo: '🟢' },
  { name: 'Python', logo: '🐍' },
  { name: 'AWS', logo: '☁️' },
  { name: 'GCP', logo: '🌐' },
  { name: 'Docker', logo: '🐳' },
  { name: 'Kubernetes', logo: '☸️' },
  { name: 'TensorFlow', logo: '🔬' },
  { name: 'Flutter', logo: '💙' },
  { name: 'PostgreSQL', logo: '🐘' },
  { name: 'MongoDB', logo: '🍃' },
  { name: 'Redis', logo: '🔴' },
  { name: 'GraphQL', logo: '⬡' },
  { name: 'Figma', logo: '🎨' },
  { name: 'Firebase', logo: '🔥' },
];

export const jobOpenings = [
  {
    id: 1,
    title: 'Senior Full-Stack Developer',
    location: 'Remote / Hyderabad',
    type: 'Full-time',
    experience: '4–7 years',
    department: 'Engineering',
    description:
      'We are looking for a senior full-stack engineer to lead the development of complex web applications for our enterprise clients. You will architect solutions, mentor juniors, and work directly with clients.',
    requirements: [
      'Strong proficiency in React, Next.js, and Node.js',
      'Experience with cloud platforms (AWS or GCP)',
      'Familiarity with PostgreSQL and NoSQL databases',
      'Excellent communication and client-facing skills',
    ],
  },
  {
    id: 2,
    title: 'AI/ML Engineer',
    location: 'Remote',
    type: 'Full-time',
    experience: '3–6 years',
    department: 'AI & Data',
    description:
      'Join our AI team to build cutting-edge machine learning systems for clients across fintech, healthcare, and logistics. You will work on real-world problems with significant business impact.',
    requirements: [
      'Strong Python skills with TensorFlow or PyTorch',
      'Experience with NLP, computer vision, or recommendation systems',
      'Familiarity with MLOps and model deployment',
      'Ability to translate business problems into ML solutions',
    ],
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    location: 'Hyderabad (Hybrid)',
    type: 'Full-time',
    experience: '2–5 years',
    department: 'Design',
    description:
      'We need a talented designer who can create stunning, user-centered digital experiences. You will own design for 2–3 active projects at a time and collaborate closely with developers and clients.',
    requirements: [
      'Expert-level Figma skills',
      'Strong portfolio demonstrating product design work',
      'Understanding of accessibility and UX best practices',
      'Experience creating and maintaining design systems',
    ],
  },
];

export const stats = [
  { value: 120, suffix: '+', label: 'Projects Delivered' },
  { value: 85, suffix: '+', label: 'Happy Clients' },
  { value: 7, suffix: '+', label: 'Years of Excellence' },
  { value: 98, suffix: '%', label: 'Client Retention Rate' },
];

export const whyUs = [
  {
    icon: 'Rocket',
    title: 'Startup Speed, Enterprise Quality',
    desc: 'We combine the agility of a startup with the engineering rigour of an enterprise team. Your MVP ships in weeks, not months.',
  },
  {
    icon: 'Users',
    title: 'Dedicated Expert Teams',
    desc: 'You get a handpicked team — not a random bench. Every project is staffed with engineers who have done it before.',
  },
  {
    icon: 'BarChart2',
    title: 'Outcome-Driven Approach',
    desc: 'We measure success by your KPIs, not tickets closed. Our work is always tied to real business outcomes.',
  },
  {
    icon: 'Lock',
    title: 'Security by Design',
    desc: 'Security is not an afterthought. OWASP standards, penetration testing, and compliance baked in from day one.',
  },
];

export const blogPosts = [
  {
    slug: 'why-nextjs-for-saas',
    title: 'Why Next.js is the Definitive Framework for Your SaaS in 2025',
    excerpt:
      'From App Router to server components, we break down why Next.js has become the go-to choice for production-grade SaaS products and what that means for your next build.',
    category: 'Engineering',
    date: 'Mar 20, 2025',
    readTime: '7 min read',
    author: 'Sneha Reddy',
    authorRole: 'CTO',
  },
  {
    slug: 'ai-in-logistics',
    title: 'How AI is Revolutionizing Last-Mile Delivery in India',
    excerpt:
      'Route optimization, predictive ETAs, and demand forecasting — we explore real-world AI applications transforming the logistics sector and what your business can learn from them.',
    category: 'AI & ML',
    date: 'Feb 28, 2025',
    readTime: '9 min read',
    author: 'Arjun Bharat',
    authorRole: 'CEO',
  },
  {
    slug: 'cloud-cost-optimization',
    title: '12 Proven Strategies to Cut Your AWS Bill by 40%',
    excerpt:
      'Cloud bills snowball fast. Our engineering team shares the exact techniques we use to identify waste, right-size resources, and architect cost-efficient systems for our clients.',
    category: 'Cloud',
    date: 'Feb 10, 2025',
    readTime: '11 min read',
    author: 'Vikram Iyer',
    authorRole: 'Head of Design',
  },
];
