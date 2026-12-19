import test from 'node:test';
import assert from 'node:assert/strict';
import {
  estimateReadingTime,
  filterBlogPosts,
  filterPortfolioProjects,
  generateSlug,
  getRelatedBlogPosts,
  parseCsvList,
  sanitizeImageUrl,
  validateBlogDraft,
  validateEnquiryInput,
  validatePortfolioDraft,
} from './agencyLogic';
import type { BlogPost, PortfolioProject } from '../types/agency';

test('generateSlug normalizes punctuation and spacing safely', () => {
  assert.equal(generateSlug('Growth, Driven by Strategy!'), 'growth-driven-by-strategy');
  assert.equal(generateSlug('   '), 'untitled-entry');
});

test('estimateReadingTime computes bounded minute estimates', () => {
  assert.equal(estimateReadingTime('Short note'), 1);
  const longText = Array.from({ length: 450 }, () => 'strategy').join(' ');
  assert.equal(estimateReadingTime(longText), 3);
});

test('sanitizeImageUrl allows local assets and https while rejecting javascript URLs', () => {
  assert.equal(
    sanitizeImageUrl('/src/assets/images/hero_landscape_studio_1797530437476.jpg'),
    '/src/assets/images/hero_landscape_studio_1797530437476.jpg'
  );
  assert.equal(sanitizeImageUrl('https://example.com/photo.jpg'), 'https://example.com/photo.jpg');
  assert.equal(sanitizeImageUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeImageUrl('data:text/html,<script>'), '');
});

test('filterPortfolioProjects filters by category and project type', () => {
  const sample: PortfolioProject[] = [
    {
      id: '1',
      title: 'A',
      slug: 'a',
      category: 'Brand Identity',
      projectType: 'concept',
      clientOrContext: 'Concept Lab',
      summary: 'Summary text over ten chars',
      challenge: 'Challenge text over ten chars',
      solution: 'Solution text over ten chars',
      beforeState: 'Before',
      afterState: 'After',
      deliverables: ['Logo'],
      coverImage: '',
      featured: true,
      createdBy: 'admin',
    },
    {
      id: '2',
      title: 'B',
      slug: 'b',
      category: 'Website Design',
      projectType: 'client',
      clientOrContext: 'Client Studio',
      summary: 'Summary text over ten chars',
      challenge: 'Challenge text over ten chars',
      solution: 'Solution text over ten chars',
      beforeState: 'Before',
      afterState: 'After',
      deliverables: ['UI'],
      coverImage: '',
      featured: false,
      createdBy: 'admin',
    },
  ];

  assert.equal(filterPortfolioProjects(sample, 'All').length, 2);
  assert.equal(filterPortfolioProjects(sample, 'Brand Identity').length, 1);
  assert.equal(filterPortfolioProjects(sample, 'All', 'client').length, 1);
  assert.equal(filterPortfolioProjects(sample, 'Brand Identity', 'client').length, 0);
});

test('filterBlogPosts and getRelatedBlogPosts work across category, tag, and search', () => {
  const posts: BlogPost[] = [
    {
      id: 'p1',
      title: 'Building Cohesive Brand Systems',
      slug: 'cohesive-brand-systems',
      excerpt: 'How visual consistency builds trust.',
      content: 'Long editorial content here for testing purposes and more words.',
      category: 'Branding',
      tags: ['Visual Identity', 'Strategy'],
      coverImage: '',
      readingTimeMinutes: 3,
      publishedDate: '2026-11-10',
      featured: true,
      seoTitle: 'Brand Systems',
      seoDescription: 'Desc',
      authorName: 'Growfluence Editorial',
      createdBy: 'admin',
    },
    {
      id: 'p2',
      title: 'Search Intent & Editorial Structure',
      slug: 'search-intent-structure',
      excerpt: 'Organizing topic clusters for humans first.',
      content: 'Long editorial content here for testing SEO structure.',
      category: 'SEO',
      tags: ['Search', 'Strategy'],
      coverImage: '',
      readingTimeMinutes: 4,
      publishedDate: '2026-11-15',
      featured: false,
      seoTitle: 'Search Intent',
      seoDescription: 'Desc',
      authorName: 'Growfluence Editorial',
      createdBy: 'admin',
    },
    {
      id: 'p3',
      title: 'Typography in Brand Guidelines',
      slug: 'typography-brand-guidelines',
      excerpt: 'Choosing type pairings that scale across digital.',
      content: 'Long editorial content here for typography systems.',
      category: 'Branding',
      tags: ['Typography'],
      coverImage: '',
      readingTimeMinutes: 2,
      publishedDate: '2026-11-20',
      featured: false,
      seoTitle: 'Typography',
      seoDescription: 'Desc',
      authorName: 'Growfluence Editorial',
      createdBy: 'admin',
    },
  ];

  assert.equal(filterBlogPosts(posts, { category: 'Branding' }).length, 2);
  assert.equal(filterBlogPosts(posts, { tag: 'Strategy' }).length, 2);
  assert.equal(filterBlogPosts(posts, { searchQuery: 'intent' }).length, 1);

  const related = getRelatedBlogPosts(posts, posts[0], 2);
  assert.equal(related[0].id, 'p3');
});

test('validateEnquiryInput catches invalid emails and short messages', () => {
  const invalid = validateEnquiryInput({
    name: 'A',
    email: 'bad-email',
    company: 'Studio',
    serviceInterest: 'Website Design',
    budgetRange: '',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateEnquiryInput({
    name: 'Ananya Sharma',
    email: 'ananya@brand.in',
    company: 'Kaveri Crafts',
    serviceInterest: 'Branding & Creative Design',
    budgetRange: '₹50,000 – ₹1,50,000',
    message: 'We are launching a new artisanal homeware label and need brand identity and website design.',
  });
  assert.equal(valid.valid, true);
});

test('validatePortfolioDraft and validateBlogDraft enforce blueprint boundaries', () => {
  assert.deepEqual(parseCsvList('A, B, C, D', 2, 10), ['A', 'B']);

  const badProject = validatePortfolioDraft({
    title: 'X',
    slug: 'x',
    category: 'Brand Identity',
    projectType: 'concept',
    clientOrContext: 'A',
    summary: 'Short',
    challenge: 'Short',
    solution: 'Short',
    beforeState: '',
    afterState: '',
    deliverablesText: 'Logo',
    coverImage: '',
    featured: false,
  });
  assert.equal(badProject.valid, false);

  const badBlog = validateBlogDraft({
    title: 'Hi',
    slug: 'hi',
    excerpt: 'Short',
    content: 'Too short',
    category: 'SEO',
    tagsText: 'SEO',
    coverImage: '',
    publishedDate: '2026-12-01',
    featured: false,
    seoTitle: '',
    seoDescription: '',
    authorName: 'G',
  });
  assert.equal(badBlog.valid, false);
});
