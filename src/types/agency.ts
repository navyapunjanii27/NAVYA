export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'work'
  | 'blog'
  | 'contact'
  | 'admin'
  | 'privacy'
  | 'terms';

export type PortfolioCategory =
  | 'Brand Identity'
  | 'Social Media Campaigns'
  | 'Website Design'
  | 'Digital Marketing';

export type ProjectType = 'concept' | 'client';

export interface PortfolioProject {
  id: string;
  title: string;
  slug: string;
  category: PortfolioCategory;
  projectType: ProjectType;
  clientOrContext: string;
  summary: string;
  challenge: string;
  solution: string;
  beforeState: string;
  afterState: string;
  deliverables: string[];
  coverImage: string;
  featured: boolean;
  createdBy: string;
  createdAt?: string;
  updatedAt?: string;
  isSeedFallback?: boolean;
}

export type BlogCategory =
  | 'Digital Marketing'
  | 'Social Media Marketing'
  | 'Branding'
  | 'SEO'
  | 'Content Creation'
  | 'Generative AI';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  tags: string[];
  coverImage: string;
  readingTimeMinutes: number;
  publishedDate: string;
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
  authorName: string;
  createdBy: string;
  createdAt?: string;
  updatedAt?: string;
  isSeedFallback?: boolean;
}

export type EnquiryService =
  | 'Social Media Marketing'
  | 'Branding & Creative Design'
  | 'Website Design'
  | 'SEO & Content Strategy'
  | 'Full-Stack Growth Retainer'
  | 'General Enquiry';

export type EnquiryStatus = 'new' | 'reviewed' | 'responded' | 'archived';

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  serviceInterest: EnquiryService;
  budgetRange: string;
  message: string;
  status: EnquiryStatus;
  createdAt?: string;
}

export interface EnquiryInput {
  name: string;
  email: string;
  company: string;
  serviceInterest: EnquiryService;
  budgetRange: string;
  message: string;
}

export interface PortfolioDraft {
  title: string;
  slug: string;
  category: PortfolioCategory;
  projectType: ProjectType;
  clientOrContext: string;
  summary: string;
  challenge: string;
  solution: string;
  beforeState: string;
  afterState: string;
  deliverablesText: string;
  coverImage: string;
  featured: boolean;
}

export interface BlogDraft {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  tagsText: string;
  coverImage: string;
  publishedDate: string;
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
  authorName: string;
}
