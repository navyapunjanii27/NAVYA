import type { EnquiryService } from '../types/agency';
import { STUDIO_IMAGES } from './seedData';

export interface ServiceDefinition {
  id: string;
  number: string;
  title: string;
  enquiryValue: EnquiryService;
  shortDescription: string;
  detailedDescription: string;
  includes: string[];
  problemsAddressed: string[];
  deliverables: string[];
  visualImage: string;
  visualCaption: string;
}

export const SERVICES_DATA: ServiceDefinition[] = [
  {
    id: 'social-media-marketing',
    number: '01',
    title: 'Social Media Marketing',
    enquiryValue: 'Social Media Marketing',
    shortDescription:
      'Cohesive social narratives, editorial calendars, and campaign creatives tailored for emerging and growing brands.',
    detailedDescription:
      'We build purposeful social media presences that reflect your brand positioning rather than chasing short-lived trends. Every post, carousel, and campaign concept is planned around audience relevance and visual consistency.',
    includes: [
      'Social media strategy & channel positioning',
      'Monthly content planning & editorial calendars',
      'Social media creatives & carousel systems',
      'Campaign concepts & launch storytelling',
      'Structured account management & publishing workflows',
    ],
    problemsAddressed: [
      'Inconsistent posting schedules and fragmented visual feeds',
      'Content that attracts casual views without explaining what the business offers',
      'Lack of repeatable campaign structure for seasonal launches or announcements',
    ],
    deliverables: [
      'Channel Strategy & Content Pillar Playbook',
      'Monthly Editorial Calendar & Copywriting',
      'Custom Static, Carousel & Story Creative Templates',
      'Campaign Concept Briefs & Publishing Schedule',
    ],
    visualImage: STUDIO_IMAGES.socialCampaign,
    visualCaption: 'Editorial art direction & cohesive campaign grid architecture',
  },
  {
    id: 'branding-creative-design',
    number: '02',
    title: 'Branding & Creative Design',
    enquiryValue: 'Branding & Creative Design',
    shortDescription:
      'Distinctive visual identities, logo systems, and brand guidelines engineered to build immediate recognition and trust.',
    detailedDescription:
      'Your visual identity is often the first impression a prospective customer forms. We craft grounded, memorable brand systems—from foundational marks to typography, color rules, and campaign collateral—that hold together across digital and physical touchpoints.',
    includes: [
      'Brand identity concepts & positioning direction',
      'Logo marks & scalable visual identity systems',
      'Graphic design for print & digital collateral',
      'Comprehensive brand guidelines documentation',
      'Creative campaign design & visual storytelling',
    ],
    problemsAddressed: [
      'Generic or outdated visuals that blend into crowded local or online markets',
      'Mismatched fonts, colors, and layouts across decks, packaging, and social feeds',
      'Difficulty briefing internal teams or vendors without documented brand standards',
    ],
    deliverables: [
      'Primary, Secondary & Icon Logo Suite',
      'Color Palette, Typography & Layout Specifications',
      'Brand Guidelines Book (Digital PDF)',
      'Launch Collateral & Stationery / Social Starter Kit',
    ],
    visualImage: STUDIO_IMAGES.brandIdentity,
    visualCaption: 'Tactile packaging, stationery, and copper-foil identity craft',
  },
  {
    id: 'website-design',
    number: '03',
    title: 'Website Design',
    enquiryValue: 'Website Design',
    shortDescription:
      'Thoughtful information architecture, responsive interfaces, and conversion-focused landing experiences built for clarity.',
    detailedDescription:
      'A business website should explain your value within seconds and guide visitors smoothly toward an enquiry. We plan, design, and build modern, mobile-responsive websites with editorial typography, fast structure, and intuitive user journeys.',
    includes: [
      'Website planning & information architecture',
      'Focused landing page design for campaigns',
      'Responsive website development across desktop & mobile',
      'User experience (UX) design & navigation flow',
    ],
    problemsAddressed: [
      'Websites that look cluttered on mobile or bury key service information',
      'High visitor drop-off caused by unclear messaging or confusing navigation',
      'Outdated templates that undermine the credibility of an otherwise strong business',
    ],
    deliverables: [
      'Sitemap & Page Wireframe Blueprint',
      'Custom Responsive UI/UX Design System',
      'Production-Ready Frontend & Contact Integration',
      'On-Page Structure & Accessibility Readiness',
    ],
    visualImage: STUDIO_IMAGES.webDesign,
    visualCaption: 'Clean editorial layout systems across desktop and mobile viewports',
  },
  {
    id: 'seo-content-strategy',
    number: '04',
    title: 'SEO & Content Strategy',
    enquiryValue: 'SEO & Content Strategy',
    shortDescription:
      'Search-intent research, structured on-page optimization, and editorial content planning designed for lasting discoverability.',
    detailedDescription:
      'Sustainable search visibility starts with understanding how your audience searches for solutions and structuring helpful, well-organized content around those questions. We focus on transparent, standards-based SEO practices and high-utility editorial planning.',
    includes: [
      'Keyword & search-intent research',
      'On-page SEO structure & metadata optimization',
      'Blog content planning & topic cluster architecture',
      'Existing content optimization for readability & clarity',
      'Long-term search visibility strategy',
    ],
    problemsAddressed: [
      'Published pages and blog posts that fail to align with real customer search intent',
      'Missing or disorganized headings, metadata, and internal linking structure',
      'Ad-hoc blogging without a cohesive topic roadmap tied to core services',
    ],
    deliverables: [
      'Keyword & Topic Cluster Opportunity Map',
      'On-Page SEO & Metadata Audit Checklist',
      'Editorial Blog Calendar & Article Briefs',
      'Optimized Landing & Pillar Copy Recommendations',
    ],
    visualImage: STUDIO_IMAGES.blogEditorial,
    visualCaption: 'Structured research frameworks, topic maps, and editorial planning',
  },
];
