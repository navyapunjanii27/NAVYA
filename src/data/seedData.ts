import type { BlogPost, PortfolioProject } from '../types/agency';

export const STUDIO_IMAGES = {
  heroLandscape: '/src/assets/images/hero_landscape_studio_1797530437476.jpg',
  aboutStudio: '/src/assets/images/about_editorial_studio_1797530437551.jpg',
  brandIdentity: '/src/assets/images/portfolio_brand_identity_1797530439426.jpg',
  socialCampaign: '/src/assets/images/portfolio_social_campaign_1797530437731.jpg',
  webDesign: '/src/assets/images/portfolio_web_design_1797530439399.jpg',
  blogEditorial: '/src/assets/images/blog_editorial_strategy_1797530437706.jpg',
} as const;

export const SEED_PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'concept-aranya-botanicals',
    title: 'Aranya Botanicals — Heritage Skincare Identity',
    slug: 'aranya-botanicals-identity',
    category: 'Brand Identity',
    projectType: 'concept',
    clientOrContext: 'Concept Case Study · D2C Skincare',
    summary:
      'A complete visual identity and tactile packaging concept built for an emerging Indian Ayurvedic skincare label entering modern retail.',
    challenge:
      'Many emerging wellness brands rely on cluttered herbal graphics that blend into generic marketplace shelves. The objective was to create a calm, modern editorial system rooted in natural craft without looking dated.',
    solution:
      'We paired deep indigo-navy cartons with copper-gold botanical linework, custom typography pairing, and a modular label grid scalable across serums, balms, and gift boxes.',
    beforeState:
      'Fragmented product labels with inconsistent serif fonts, low shelf contrast, and no unified brand guidelines.',
    afterState:
      'Unified navy-and-copper packaging architecture, modular typography system, and clear product hierarchy ready for retail and D2C.',
    deliverables: [
      'Brand Positioning & Narrative',
      'Logo & Botanical Emblem System',
      'Packaging & Foil Print Direction',
      'Brand Guidelines Deck',
    ],
    coverImage: STUDIO_IMAGES.brandIdentity,
    featured: true,
    createdBy: 'seed',
    isSeedFallback: true,
  },
  {
    id: 'concept-kanso-ceramics',
    title: 'Mitti & Form — Artisanal Living Social Campaign',
    slug: 'mitti-and-form-social-campaign',
    category: 'Social Media Campaigns',
    projectType: 'concept',
    clientOrContext: 'Concept Case Study · Home & Craft',
    summary:
      'An editorial social campaign framework and visual art direction designed to turn studio pottery storytelling into consistent audience engagement.',
    challenge:
      'Independent craft studios often post spontaneous behind-the-scenes clips without a cohesive narrative arc, making feeds feel disconnected from the brand’s tactile value.',
    solution:
      'Structured a four-pillar monthly content calendar combining studio process reels, material origin carousels, architectural styling shoots, and founder notes in warm ivory and slate tones.',
    beforeState:
      'Ad-hoc product photos with inconsistent lighting, unbranded typography, and irregular posting cadence.',
    afterState:
      'Cohesive gallery-grade visual grid, recurring editorial story series, and repeatable campaign templates.',
    deliverables: [
      'Social Media Strategy & Content Pillars',
      'Carousel & Reel Art Direction',
      'Monthly Editorial Calendar',
      'Campaign Copywriting Framework',
    ],
    coverImage: STUDIO_IMAGES.socialCampaign,
    featured: true,
    createdBy: 'seed',
    isSeedFallback: true,
  },
  {
    id: 'concept-verve-advisory',
    title: 'Prakriti Architecture — Digital Studio Flagship',
    slug: 'prakriti-architecture-web-design',
    category: 'Website Design',
    projectType: 'concept',
    clientOrContext: 'Concept Case Study · Architecture & Design',
    summary:
      'A responsive editorial website concept engineered to showcase spatial projects with clarity, fast navigation, and friction-free consultation booking.',
    challenge:
      'Design-led studios frequently struggle with slow image-heavy websites that bury project context and fail to guide prospective clients toward an enquiry.',
    solution:
      'Designed an asymmetric grid layout with generous whitespace, calm typographic hierarchy, structured case study templates, and a streamlined enquiry workflow.',
    beforeState:
      'Dense single-column portfolio PDFs and an outdated template site lacking mobile responsiveness or clear service breakdown.',
    afterState:
      'Responsive editorial web architecture with clear project filtering, fast page flow, and integrated project enquiry funnel.',
    deliverables: [
      'Information Architecture & Wireframes',
      'Responsive UI/UX Design',
      'Case Study Layout System',
      'Consultation Enquiry Flow',
    ],
    coverImage: STUDIO_IMAGES.webDesign,
    featured: true,
    createdBy: 'seed',
    isSeedFallback: true,
  },
  {
    id: 'concept-sahara-roasters',
    title: 'Narmada Roasters — Search & Launch Funnel Concept',
    slug: 'narmada-roasters-digital-marketing',
    category: 'Digital Marketing',
    projectType: 'concept',
    clientOrContext: 'Concept Case Study · Specialty Beverage',
    summary:
      'An integrated digital launch blueprint combining search-intent content, landing page conversion architecture, and organic social distribution.',
    challenge:
      'New specialty food and beverage startups often spend heavily on broad ads before establishing clear brand positioning, search discoverability, and a conversion-ready landing page.',
    solution:
      'Developed an end-to-end launch roadmap pairing educational brewing guides for organic search discovery with focused tasting-kit landing pages and seasonal social storytelling.',
    beforeState:
      'Disconnected ad creatives pointing to a generic homepage with no educational content or clear tasting-kit entry point.',
    afterState:
      'Aligned search-to-landing experience linking brewing guides, social storytelling, and focused starter-kit conversion paths.',
    deliverables: [
      'Digital Launch Strategy',
      'Search & Topic Cluster Map',
      'Landing Page Messaging & Wireframe',
      'Social Distribution Playbook',
    ],
    coverImage: STUDIO_IMAGES.blogEditorial,
    featured: false,
    createdBy: 'seed',
    isSeedFallback: true,
  },
];

export const SEED_BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-strategy-before-tactics',
    title: 'Why Strategy Must Preceded Every Social Campaign and Design Sprint',
    slug: 'strategy-before-tactics-digital-growth',
    excerpt:
      'Posting more often rarely fixes unclear positioning. Here is how emerging brands align messaging, visual identity, and distribution before launching campaigns.',
    content: `Most businesses enter digital marketing from the execution end first—commissioning a batch of social graphics, tweaking a landing page, or running isolated promotions without a shared strategic spine.

When channels operate in silos, audiences experience friction. Your social feed carries one tone, your website communicates a different value proposition, and your search content attracts visitors who do not match your core offering.

### 1. Clarify the Audience Problem First
Before selecting formats or publishing schedules, define the exact friction your customer is trying to solve. Are they comparing credibility, seeking transparent pricing, or learning how a service works? Every headline and creative concept should answer one real decision question.

### 2. Build a Reusable Brand Language
Consistent branding is not about repeating the same template endlessly; it is about establishing recognizable typography, color discipline, and editorial voice so prospects recognize your work in seconds.

### 3. Connect Channels into a Cohesive Journey
Your social media content creates curiosity, your website builds clarity and confidence, and your SEO & content library captures intent over time. When those three layers reinforce each other, every creative effort compounds.`,
    category: 'Digital Marketing',
    tags: ['Brand Strategy', 'Growth Systems', 'Positioning'],
    coverImage: STUDIO_IMAGES.blogEditorial,
    readingTimeMinutes: 4,
    publishedDate: '2026-12-08',
    featured: true,
    seoTitle: 'Why Strategy Precedes Every Digital Campaign | GROWFLUENCE',
    seoDescription:
      'Learn how emerging brands align positioning, visual identity, and digital channels before launching campaigns.',
    authorName: 'Growfluence Editorial',
    createdBy: 'seed',
    isSeedFallback: true,
  },
  {
    id: 'blog-cohesive-brand-identity',
    title: 'Designing Brand Identities That Scale Across Packaging and Digital',
    slug: 'designing-scalable-brand-identities',
    excerpt:
      'A logo alone is not a brand system. Explore the foundational elements that keep startup identities crisp from mobile screens to physical touchpoints.',
    content: `Early-stage founders frequently invest in a standalone logo mark and immediately discover it breaks down when applied to Instagram carousels, pitch decks, and responsive websites.

A resilient visual identity behaves like an architectural system rather than a single graphic.

### Core Components of a Scalable Identity
- **Primary and Compact Marks**: Ensure your emblem stays legible at favicon scale as well as large editorial headers.
- **Disciplined Color Ratios**: Establish dominant neutral canvases, structural surface tones, and restrained accent colors reserved for key focal actions.
- **Typographic Hierarchy**: Pair a distinctive display face with a highly readable body font so content stays clear across dense product pages and short-form social cards.

When these rules are documented cleanly in brand guidelines, teams and partners can produce new creative assets rapidly without diluting brand trust.`,
    category: 'Branding',
    tags: ['Visual Identity', 'Design Systems', 'Startups'],
    coverImage: STUDIO_IMAGES.brandIdentity,
    readingTimeMinutes: 3,
    publishedDate: '2026-12-01',
    featured: false,
    seoTitle: 'Designing Scalable Brand Identities | GROWFLUENCE',
    seoDescription:
      'How to build flexible brand guidelines, color palettes, and typography systems for startups and growing businesses.',
    authorName: 'Growfluence Editorial',
    createdBy: 'seed',
    isSeedFallback: true,
  },
  {
    id: 'blog-search-intent-content',
    title: 'Structuring On-Page SEO & Editorial Content for Human Readers',
    slug: 'structuring-seo-content-for-humans',
    excerpt:
      'Effective search visibility comes from helpful, clearly structured answers—not keyword stuffing. A practical guide to topic architecture.',
    content: `Search engines have steadily evolved toward rewarding clarity, topical depth, and genuine utility. Yet many business blogs still publish thin, repetitive posts written solely around isolated phrases.

### Build Around Real Questions
Start with the questions prospective clients ask during discovery calls. Group related subtopics into structured pillars so readers can move naturally from foundational concepts to detailed implementation guides.

### On-Page Hygiene That Matters
1. Use a single clear H1 headline and logical H2/H3 subheadings.
2. Write descriptive meta titles and summaries that accurately reflect the article.
3. Pair readable paragraph lengths with scannable bullet points and relevant internal links to service pages.

Good SEO is simply good editorial architecture made easy to discover.`,
    category: 'SEO',
    tags: ['On-Page SEO', 'Content Strategy', 'Editorial'],
    coverImage: STUDIO_IMAGES.webDesign,
    readingTimeMinutes: 3,
    publishedDate: '2026-11-24',
    featured: false,
    seoTitle: 'Structuring On-Page SEO & Editorial Content | GROWFLUENCE',
    seoDescription:
      'A practical guide to organizing topic clusters, headings, and search-friendly editorial content without sacrificing readability.',
    authorName: 'Growfluence Editorial',
    createdBy: 'seed',
    isSeedFallback: true,
  },
  {
    id: 'blog-social-storytelling-cadence',
    title: 'Building a Sustainable Social Media Cadence Without Creative Burnout',
    slug: 'sustainable-social-media-cadence',
    excerpt:
      'Consistency beats frantic daily posting. Discover how content pillars and modular templates keep brand feeds thoughtful and recognizable.',
    content: `Small teams often abandon social media because they treat every post as a brand-new creative invention. Without structured pillars, calendars slip and visual quality drops.

### Define Three to Four Repeatable Pillars
Anchor your monthly schedule around distinct themes—such as educational insights, craft and process, client perspective, and product context. Each pillar serves a specific audience need.

### Separate Strategy from Production
Dedicate one planning session to outlining topics and messaging angles, then batch visual design and copywriting in focused blocks. This keeps your tone calm, deliberate, and aligned with upcoming launches.`,
    category: 'Social Media Marketing',
    tags: ['Content Planning', 'Social Creatives', 'Workflow'],
    coverImage: STUDIO_IMAGES.socialCampaign,
    readingTimeMinutes: 3,
    publishedDate: '2026-11-16',
    featured: false,
    seoTitle: 'Building a Sustainable Social Media Cadence | GROWFLUENCE',
    seoDescription:
      'How structured content pillars and modular creative workflows help brands stay consistent on social media.',
    authorName: 'Growfluence Editorial',
    createdBy: 'seed',
    isSeedFallback: true,
  },
  {
    id: 'blog-generative-ai-creative-workflows',
    title: 'Where Generative AI Fits in Modern Creative & Content Workflows',
    slug: 'generative-ai-in-creative-workflows',
    excerpt:
      'AI accelerates research synthesis and early ideation, while human taste, brand judgment, and strategic empathy remain irreplaceable.',
    content: `Generative AI tools have transformed how marketing teams brainstorm angles, organize research notes, and explore early moodboards. However, publishing unedited synthetic output quickly erodes brand distinction.

### Use AI as a Research & Structuring Partner
AI shines when summarizing customer interviews, auditing content gaps, or testing alternative headline structures during early discovery.

### Protect Brand Voice Through Human Direction
Your brand’s point of view, cultural nuance in markets like India, and visual restraint come from deliberate creative direction. Treat AI as an accelerator behind the scenes—never a replacement for authentic editorial standards.`,
    category: 'Generative AI',
    tags: ['Generative AI', 'Content Creation', 'Creative Direction'],
    coverImage: STUDIO_IMAGES.aboutStudio,
    readingTimeMinutes: 4,
    publishedDate: '2026-11-05',
    featured: false,
    seoTitle: 'Generative AI in Modern Creative Workflows | GROWFLUENCE',
    seoDescription:
      'How creative studios combine AI-assisted research with human editorial taste and strategic brand direction.',
    authorName: 'Growfluence Editorial',
    createdBy: 'seed',
    isSeedFallback: true,
  },
  {
    id: 'blog-content-creation-conversion',
    title: 'Writing Website & Campaign Copy That Clarifies Value in Seconds',
    slug: 'writing-website-copy-that-clarifies-value',
    excerpt:
      'Replace vague agency jargon with plain, concrete explanations of who you serve, what you build, and how visitors can take the next step.',
    content: `Visitors decide within seconds whether a website understands their problem. Overloaded taglines and generic buzzwords create unnecessary mental effort.

### Lead With Plain Clarity
State what your business does, who it helps, and what outcome the visitor can expect—using everyday human language.

### Support Claims With Concrete Scope
Pair every headline with transparent deliverables, realistic expectations, and a clear next action such as starting a conversation or reviewing relevant case studies.`,
    category: 'Content Creation',
    tags: ['Copywriting', 'UX Writing', 'Conversion'],
    coverImage: STUDIO_IMAGES.heroLandscape,
    readingTimeMinutes: 3,
    publishedDate: '2026-10-28',
    featured: false,
    seoTitle: 'Writing Clear Website & Campaign Copy | GROWFLUENCE',
    seoDescription:
      'Practical copywriting principles for turning vague marketing claims into clear, trustworthy website messaging.',
    authorName: 'Growfluence Editorial',
    createdBy: 'seed',
    isSeedFallback: true,
  },
];
