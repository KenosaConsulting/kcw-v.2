import { Service, CaseStudy, CaseStudyCategory, PricingTier } from './types';
import { TargetIcon, UsersIcon, BriefcaseIcon, LightbulbIcon, ShieldCheckIcon, TrendingUpIcon } from './components/icons';

// FIX: Added full content for constants.ts
export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/about', label: 'About' },
  { href: '/analytics', label: 'Analytics' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/kbi-labs', label: 'KBI Labs' },
  { href: '/contact', label: 'Contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'market-intelligence',
    title: 'Market Intelligence',
    description: 'Deep-dive analysis of market trends, size, and opportunities to inform your strategic planning.',
    longDescription: 'Our Market Intelligence service provides a comprehensive view of your industry landscape. We analyze market dynamics, customer segments, and emerging trends to help you identify growth opportunities and mitigate risks. We leverage a mix of primary and secondary research methods to deliver data-driven insights that are both strategic and actionable.',
    icon: TargetIcon,
    features: ['Market Sizing & Forecasting', 'Customer Segmentation', 'Industry Trend Analysis', 'Regulatory Landscape Assessment'],
    deliverables: ['In-depth Market Report', 'Customer Persona Profiles', 'Strategic Recommendations Deck']
  },
  {
    id: 'competitive-analysis',
    title: 'Competitive Analysis',
    description: 'Understand your competitors\' strategies, strengths, and weaknesses to gain a competitive edge.',
    longDescription: 'Gain a critical advantage with our Competitive Analysis service. We go beyond surface-level comparisons to uncover the nuances of your competitors\' strategies. Our analysis covers product offerings, pricing models, marketing tactics, and operational strengths, providing you with the intelligence needed to differentiate your business and win market share.',
    icon: UsersIcon,
    features: ['Competitor Profiling', 'SWOT Analysis', 'Benchmarking', 'Product & Pricing Analysis'],
    deliverables: ['Competitive Landscape Matrix', 'Detailed Competitor Dossiers', 'Positioning Map']
  },
  {
    id: 'g2m-strategy',
    title: 'Go-to-Market Strategy',
    description: 'Develop a data-driven plan to successfully launch your products and services.',
    longDescription: 'A successful launch requires a well-defined strategy. Our Go-to-Market (GTM) service helps you craft a roadmap for introducing your offerings to the right audience, through the right channels, with the right message. We align your product, marketing, and sales efforts to ensure a cohesive and impactful market entry.',
    icon: BriefcaseIcon,
    features: ['Target Audience Identification', 'Value Proposition Crafting', 'Channel Strategy', 'Launch Planning & Execution'],
    deliverables: ['Comprehensive GTM Plan', 'Sales Enablement Toolkit', 'Marketing & Communications Plan']
  },
  {
    id: 'tech-scouting',
    title: 'Technology Scouting',
    description: 'Identify and evaluate emerging technologies to drive innovation and maintain a competitive advantage.',
    longDescription: 'Stay ahead of the curve with our Technology Scouting service. We monitor the technological frontier to identify innovations that could impact your industry or create new opportunities for your business. Our rigorous evaluation process assesses technological maturity, potential applications, and strategic fit, helping you make informed investment decisions.',
    icon: LightbulbIcon,
    features: ['Technology Landscape Monitoring', 'Startup & Innovator Identification', 'Feasibility & Impact Analysis', 'Partnership Opportunity Vetting'],
    deliverables: ['Technology Watchlist Report', 'Innovation Opportunity Briefs', 'Vendor/Partner Scorecards']
  },
  {
    id: 'due-diligence',
    title: 'Strategic Due Diligence',
    description: 'Assess potential investments, partnerships, or acquisitions with our comprehensive due diligence.',
    longDescription: 'Make confident investment decisions with our Strategic Due Diligence service. We provide a 360-degree assessment of target companies, focusing on market position, competitive strength, and growth potential. Our insights complement traditional financial and legal due diligence, providing a holistic view of the risks and opportunities involved.',
    icon: ShieldCheckIcon,
    features: ['Commercial & Market Due Diligence', 'Management Team Assessment', 'Synergy Analysis', 'Risk Identification & Mitigation'],
    deliverables: ['Full Due Diligence Report', 'Red Flag Summary', 'Post-Acquisition Integration Plan']
  },
  {
    id: 'growth-strategy',
    title: 'Growth Strategy',
    description: 'Formulate and execute on strategies to achieve sustainable, long-term business growth.',
    longDescription: 'Unlock your company\'s full potential with our Growth Strategy service. We partner with you to identify and prioritize growth levers, from market expansion and product innovation to operational efficiency. Our approach is collaborative and data-driven, ensuring that the strategies we develop are not only ambitious but also achievable.',
    icon: TrendingUpIcon,
    features: ['Growth Opportunity Mapping', 'Business Model Innovation', 'Market Entry & Expansion Strategy', 'Performance Metrics & KPIs'],
    deliverables: ['Strategic Growth Roadmap', 'Financial Models & Projections', 'Implementation Playbook']
  },
];

export const CASE_STUDY_CATEGORIES: CaseStudyCategory[] = [
    'Market Intelligence',
    'Competitive Analysis',
    'Go-to-Market Strategy',
    'Technology Scouting'
];

export const CASE_STUDIES: CaseStudy[] = [
    {
        id: 'cs001',
        title: 'Aerospace Firm Navigates New Market Entry',
        category: 'Market Intelligence',
        imageUrl: 'https://picsum.photos/seed/aerospace/800/600',
        challenge: 'A leading aerospace contractor needed to assess the viability of entering the commercial drone surveillance market. They lacked internal expertise on market size, key players, and regulatory hurdles.',
        solution: 'Kenosa conducted a comprehensive market intelligence study, including market sizing, competitive landscape analysis, and a deep dive into FAA regulations. We identified a niche opportunity in infrastructure inspection and profiled key acquisition targets.',
        results: [
            'Client successfully entered the market within 12 months, 6 months ahead of schedule.',
            'Secured a $50M pilot project with a major utility company.',
            'Avoided a costly misstep into the highly saturated consumer drone market.'
        ],
        client: 'Global Aerospace & Defense Firm',
        tags: ['Market Entry', 'Aerospace', 'Drones', 'Regulatory Analysis']
    },
    {
        id: 'cs002',
        title: 'SaaS Startup Outmaneuvers Incumbent',
        category: 'Competitive Analysis',
        imageUrl: 'https://picsum.photos/seed/saas/800/600',
        challenge: 'A B2B SaaS startup was struggling to differentiate itself from a well-established market leader. Their sales cycle was long, and conversion rates were low.',
        solution: 'Our team performed a "war game" competitive analysis, simulating the incumbent\'s likely reactions to various strategic moves. This analysis revealed a critical gap in the competitor\'s mobile offering and customer support.',
        results: [
            'Redeveloped marketing messaging to highlight mobile-first approach, leading to a 40% increase in qualified leads.',
            'Reduced average sales cycle by 30 days.',
            'Increased win rate against the primary competitor by 25%.'
        ],
        client: 'Venture-Backed SaaS Company',
        tags: ['SaaS', 'Competitive Strategy', 'Positioning', 'Sales Enablement']
    },
    {
        id: 'cs003',
        title: 'Launching a MedTech Device in the EU',
        category: 'Go-to-Market Strategy',
        imageUrl: 'https://picsum.photos/seed/medtech/800/600',
        challenge: 'A medical device company had a breakthrough product but was unsure how to navigate the complex EU regulatory and reimbursement landscape for a successful launch.',
        solution: 'Kenosa developed a phased go-to-market strategy, starting with Germany and the UK. The plan included pricing strategy, clinical stakeholder mapping, and a digital marketing campaign targeting key opinion leaders.',
        results: [
            'Achieved CE marking and national reimbursement approval 4 months faster than projected.',
            'Exceeded year-one sales targets by 150%.',
            'Established a strong reference base for expansion into other EU countries.'
        ],
        client: 'Innovative Medical Technology Firm',
        tags: ['Go-to-Market', 'Medical Devices', 'EU Market', 'Product Launch']
    },
    {
        id: 'cs004',
        title: 'Fortune 500 Finds AI Innovation Partner',
        category: 'Technology Scouting',
        imageUrl: 'https://picsum.photos/seed/ai/800/600',
        challenge: 'A Fortune 500 consumer goods company wanted to leverage AI to optimize its supply chain but didn\'t know where to start or which technology partners to trust.',
        solution: 'We conducted a global technology scouting initiative, identifying and vetting over 50 AI logistics startups. We created a shortlist of 5 potential partners and facilitated a proof-of-concept bake-off.',
        results: [
            'Identified a previously unknown startup whose technology reduced inventory costs by 18% in the pilot.',
            'Forged a strategic partnership, leading to a company-wide rollout.',
            'Saved an estimated $200M annually through supply chain optimization.'
        ],
        client: 'Fortune 500 CPG Company',
        tags: ['Technology Scouting', 'AI', 'Supply Chain', 'Innovation', 'Partnerships']
    },
    {
        id: 'cs005',
        title: 'Federal Contractor Wins $250M IDIQ',
        category: 'Market Intelligence',
        imageUrl: 'https://picsum.photos/seed/federal/800/600',
        challenge: 'A mid-tier federal contractor wanted to break into a new agency but lacked insight into the agency\'s procurement patterns, key decision-makers, and incumbent performance.',
        solution: 'Kenosa provided a detailed "agency dossier," including budget analysis, strategic priorities, and an influencer map. We also conducted a "black hat" review of the incumbent, identifying their weaknesses.',
        results: [
            'Successfully positioned as a prime contractor on a $250M IDIQ vehicle.',
            'Won first task order valued at $15M within 3 months of the award.',
            'Built a multi-year pipeline of opportunities at the target agency.'
        ],
        client: '8(a) Federal Government Contractor',
        tags: ['Federal Contracting', 'Capture Strategy', 'Agency Analysis', 'IDIQ']
    },
    {
        id: 'cs006',
        title: 'Private Equity Firm Validates Investment Thesis',
        category: 'Competitive Analysis',
        imageUrl: 'https://picsum.photos/seed/equity/800/600',
        challenge: 'A private equity firm was considering a major investment in the cybersecurity training sector but needed to validate its thesis about the target company\'s competitive moat.',
        solution: 'Our commercial due diligence involved in-depth interviews with customers, former employees, and competitors. This primary research confirmed the target\'s technological superiority and high customer switching costs.',
        results: [
            'Provided the confidence to proceed with a $500M acquisition.',
            'The investment thesis was proven correct, with the portfolio company doubling its revenue in 2 years.',
            'Our report was cited as a key factor in the investment committee\'s decision.'
        ],
        client: 'Mid-Market Private Equity Firm',
        tags: ['Due Diligence', 'Private Equity', 'Cybersecurity', 'Investment Thesis']
    }
];

export const PRICING_TIERS: PricingTier[] = [
    {
      name: 'Essential',
      description: 'For foundational market awareness.',
      price: '$5,000',
      features: [
        'Quarterly Market Briefings',
        'Competitor Monitoring (up to 5)',
        'Monthly Analyst Inquiry (1 hour)',
        'Access to Research Portal',
      ],
      isFeatured: false,
    },
    {
      name: 'Professional',
      description: 'For ongoing strategic decision-making.',
      price: '$15,000',
      features: [
        'All Essential features, plus:',
        'Deep-Dive Project (1 per quarter)',
        'Monthly Analyst Inquiry (4 hours)',
        'On-demand Data Requests',
        'Dedicated Account Manager',
      ],
      isFeatured: true,
    },
    {
      name: 'Enterprise',
      description: 'For full strategic partnership.',
      price: 'Custom',
      features: [
        'All Professional features, plus:',
        'Unlimited Deep-Dive Projects',
        'Embedded Analyst Option',
        'Executive Workshops & War Gaming',
        'Custom Intelligence Dashboards',
      ],
      isFeatured: false,
    },
  ];
