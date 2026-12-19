import type {
  BlogCategory,
  BlogDraft,
  BlogPost,
  EnquiryInput,
  PortfolioCategory,
  PortfolioDraft,
  PortfolioProject,
  ProjectType,
} from '../types/agency';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'Brand Identity',
  'Social Media Campaigns',
  'Website Design',
  'Digital Marketing',
];

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Digital Marketing',
  'Social Media Marketing',
  'Branding',
  'SEO',
  'Content Creation',
  'Generative AI',
];

export const ENQUIRY_SERVICES = [
  'Social Media Marketing',
  'Branding & Creative Design',
  'Website Design',
  'SEO & Content Strategy',
  'Full-Stack Growth Retainer',
  'General Enquiry',
] as const;

export function generateSlug(input: string): string {
  const normalized = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return normalized.slice(0, 160) || 'untitled-entry';
}

export function estimateReadingTime(content: string): number {
  const words = content
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.ceil(words / 200);
  return Math.min(60, Math.max(1, minutes));
}

export function sanitizeImageUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/src/assets/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

export function filterPortfolioProjects(
  projects: PortfolioProject[],
  category: PortfolioCategory | 'All',
  projectType: ProjectType | 'all' = 'all'
): PortfolioProject[] {
  return projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    const matchesType = projectType === 'all' || project.projectType === projectType;
    return matchesCategory && matchesType;
  });
}

export function filterBlogPosts(
  posts: BlogPost[],
  options: {
    category?: BlogCategory | 'All';
    tag?: string | 'All';
    searchQuery?: string;
  }
): BlogPost[] {
  const category = options.category ?? 'All';
  const tag = options.tag ?? 'All';
  const query = (options.searchQuery ?? '').trim().toLowerCase();

  return posts.filter((post) => {
    const matchesCategory = category === 'All' || post.category === category;
    const matchesTag =
      tag === 'All' || post.tags.some((t) => t.toLowerCase() === tag.toLowerCase());
    if (!matchesCategory || !matchesTag) return false;
    if (!query) return true;

    const haystack = [
      post.title,
      post.excerpt,
      post.category,
      post.authorName,
      ...post.tags,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });
}

export function getRelatedBlogPosts(
  posts: BlogPost[],
  currentPost: BlogPost,
  limitCount = 3
): BlogPost[] {
  return posts
    .filter((candidate) => candidate.id !== currentPost.id)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === currentPost.category) score += 3;
      for (const tag of candidate.tags) {
        if (currentPost.tags.includes(tag)) score += 1;
      }
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limitCount)
    .map((item) => item.candidate);
}

export function extractAllTags(posts: BlogPost[]): string[] {
  const tagSet = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags) {
      if (tag.trim()) tagSet.add(tag.trim());
    }
  }
  return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiryInput(input: EnquiryInput): ValidationResult {
  const errors: Record<string, string> = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const company = input.company.trim();
  const message = input.message.trim();

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Please enter your name (2–100 characters).';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }
  if (company.length > 120) {
    errors.company = 'Company or brand name must be under 120 characters.';
  }
  if (!ENQUIRY_SERVICES.includes(input.serviceInterest)) {
    errors.serviceInterest = 'Please choose a service area.';
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = 'Please share at least 10 characters about your project.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function parseCsvList(raw: string, maxItems: number, maxLen: number): string[] {
  return raw
    .split(',')
    .map((s) => s.trim().slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function validatePortfolioDraft(draft: PortfolioDraft): ValidationResult {
  const errors: Record<string, string> = {};
  const title = draft.title.trim();
  const slug = generateSlug(draft.slug || draft.title);
  const clientOrContext = draft.clientOrContext.trim();
  const summary = draft.summary.trim();
  const challenge = draft.challenge.trim();
  const solution = draft.solution.trim();

  if (title.length < 2 || title.length > 140) {
    errors.title = 'Title must be 2–140 characters.';
  }
  if (!/^[a-z0-9-]+$/.test(slug) || slug.length < 2) {
    errors.slug = 'Slug must use lowercase letters, numbers, and hyphens.';
  }
  if (clientOrContext.length < 2 || clientOrContext.length > 120) {
    errors.clientOrContext = 'Context or client label must be 2–120 characters.';
  }
  if (summary.length < 10 || summary.length > 400) {
    errors.summary = 'Summary must be 10–400 characters.';
  }
  if (challenge.length < 10 || challenge.length > 1200) {
    errors.challenge = 'Challenge description must be 10–1200 characters.';
  }
  if (solution.length < 10 || solution.length > 1200) {
    errors.solution = 'Solution description must be 10–1200 characters.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateBlogDraft(draft: BlogDraft): ValidationResult {
  const errors: Record<string, string> = {};
  const title = draft.title.trim();
  const slug = generateSlug(draft.slug || draft.title);
  const excerpt = draft.excerpt.trim();
  const content = draft.content.trim();
  const authorName = draft.authorName.trim();

  if (title.length < 3 || title.length > 160) {
    errors.title = 'Title must be 3–160 characters.';
  }
  if (!/^[a-z0-9-]+$/.test(slug) || slug.length < 2) {
    errors.slug = 'Slug must use lowercase letters, numbers, and hyphens.';
  }
  if (excerpt.length < 10 || excerpt.length > 400) {
    errors.excerpt = 'Excerpt must be 10–400 characters.';
  }
  if (content.length < 40 || content.length > 20000) {
    errors.content = 'Article body must be 40–20,000 characters.';
  }
  if (authorName.length < 2 || authorName.length > 80) {
    errors.authorName = 'Author name must be 2–80 characters.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
