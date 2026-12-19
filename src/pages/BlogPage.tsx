import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Search,
  Share2,
} from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import {
  BLOG_CATEGORIES,
  extractAllTags,
  filterBlogPosts,
  getRelatedBlogPosts,
} from '../lib/agencyLogic';
import type { BlogCategory, BlogPost } from '../types/agency';

interface BlogPageProps {
  posts: BlogPost[];
  loading: boolean;
}

function renderFormattedContent(content: string) {
  const blocks = content.split(/\n\n+/);
  return blocks.map((block, index) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith('### ')) {
      return (
        <h2
          key={index}
          className="font-display text-xl sm:text-2xl font-semibold text-[#233653] mt-8 mb-3"
        >
          {trimmed.replace(/^###\s+/, '')}
        </h2>
      );
    }

    const lines = trimmed.split('\n');
    const isBulletList = lines.every((line) => line.trim().startsWith('- '));
    const isNumberedList = lines.every((line) => /^\d+\.\s+/.test(line.trim()));

    if (isBulletList) {
      return (
        <ul key={index} className="space-y-2.5 my-5 pl-5 list-disc text-[#34343A]/90">
          {lines.map((line, idx) => (
            <li key={idx} className="leading-relaxed">
              {line.trim().replace(/^-\s+/, '').replace(/\*\*/g, '')}
            </li>
          ))}
        </ul>
      );
    }

    if (isNumberedList) {
      return (
        <ol key={index} className="space-y-2.5 my-5 pl-5 list-decimal text-[#34343A]/90">
          {lines.map((line, idx) => (
            <li key={idx} className="leading-relaxed">
              {line.trim().replace(/^\d+\.\s+/, '').replace(/\*\*/g, '')}
            </li>
          ))}
        </ol>
      );
    }

    return (
      <p key={index} className="text-base text-[#34343A]/90 leading-[1.75] my-4">
        {trimmed}
      </p>
    );
  });
}

export const BlogPage: React.FC<BlogPageProps> = ({ posts, loading }) => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | 'All'>('All');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const allTags = useMemo(() => extractAllTags(posts), [posts]);

  const filteredPosts = useMemo(
    () =>
      filterBlogPosts(posts, {
        category: selectedCategory,
        tag: selectedTag,
        searchQuery,
      }),
    [posts, selectedCategory, selectedTag, searchQuery]
  );

  const featuredPost = useMemo(() => {
    if (selectedCategory !== 'All' || selectedTag !== 'All' || searchQuery.trim()) {
      return null;
    }
    return posts.find((p) => p.featured) || posts[0] || null;
  }, [posts, selectedCategory, selectedTag, searchQuery]);

  const listingPosts = useMemo(() => {
    if (!featuredPost) return filteredPosts;
    return filteredPosts.filter((p) => p.id !== featuredPost.id);
  }, [filteredPosts, featuredPost]);

  const relatedPosts = useMemo(() => {
    if (!activePost) return [];
    return getRelatedBlogPosts(posts, activePost, 3);
  }, [posts, activePost]);

  const handleCopyShareLink = async (post: BlogPost) => {
    const shareUrl = `${window.location.origin}/#blog/${post.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  if (activePost) {
    const shareUrl = encodeURIComponent(`${window.location.origin}/#blog/${activePost.slug}`);
    const shareTitle = encodeURIComponent(activePost.title);

    return (
      <article className="bg-[#E9E4DF] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => {
              setActivePost(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#233653] hover:text-[#BA7E53] transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to All Insights
          </button>

          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#34343A]/75 mb-3">
              <span className="font-semibold text-[#BA7E53]">{activePost.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={activePost.publishedDate}>{activePost.publishedDate}</time>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{activePost.readingTimeMinutes} min read</span>
              <span aria-hidden="true">·</span>
              <span>By {activePost.authorName}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#233653] leading-tight mb-5">
              {activePost.title}
            </h1>
            <p className="text-lg text-[#34343A]/85 leading-relaxed">{activePost.excerpt}</p>
          </header>

          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#233653]/12 bg-[#233653] mb-10">
            <SmartImage
              src={activePost.coverImage}
              alt={activePost.title}
              fallbackTitle={activePost.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-[#FFFFFF] border border-[#233653]/10 rounded-2xl p-7 sm:p-11 mb-10">
            <div className="max-w-none">{renderFormattedContent(activePost.content)}</div>

            {activePost.tags.length > 0 && (
              <div className="mt-10 pt-6 border-t border-[#233653]/10 flex flex-wrap items-center gap-3 text-xs text-[#34343A]/75">
                <span className="font-semibold text-[#233653]">Topics:</span>
                {activePost.tags.map((tag, idx) => (
                  <React.Fragment key={tag}>
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTag(tag);
                        setActivePost(null);
                      }}
                      className="hover:text-[#BA7E53] underline-offset-2 hover:underline cursor-pointer"
                    >
                      {tag}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>

          {/* Social Share & SEO Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <div className="bg-[#F4F1ED] border border-[#233653]/10 rounded-xl p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#233653] mb-3">
                <Share2 className="w-4 h-4 text-[#BA7E53]" aria-hidden="true" />
                <span>Share This Article</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleCopyShareLink(activePost)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#233653] text-[#E9E4DF] text-xs font-medium hover:bg-[#192840] transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#D6A078]" aria-hidden="true" />
                      Link Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy Link
                    </>
                  )}
                </button>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-[#FFFFFF] border border-[#233653]/15 text-xs font-medium text-[#233653] hover:border-[#D6A078] transition-colors"
                >
                  Share on LinkedIn
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-[#FFFFFF] border border-[#233653]/15 text-xs font-medium text-[#233653] hover:border-[#D6A078] transition-colors"
                >
                  Share on X
                </a>
              </div>
            </div>

            <div className="bg-[#F4F1ED] border border-[#233653]/10 rounded-xl p-6">
              <div className="text-xs font-semibold text-[#BA7E53] mb-1.5">
                Article SEO Summary
              </div>
              <div className="text-sm font-semibold text-[#233653] mb-1">
                {activePost.seoTitle || activePost.title}
              </div>
              <p className="text-xs text-[#34343A]/80 leading-relaxed">
                {activePost.seoDescription || activePost.excerpt}
              </p>
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-semibold text-[#233653] mb-6">
                Related Insights
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((related) => (
                  <article
                    key={related.id}
                    className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl overflow-hidden flex flex-col justify-between p-5"
                  >
                    <div>
                      <div className="text-xs text-[#BA7E53] font-medium mb-2">
                        {related.category} · {related.readingTimeMinutes} min read
                      </div>
                      <h3 className="font-display text-base font-semibold text-[#233653] mb-2">
                        {related.title}
                      </h3>
                      <p className="text-xs text-[#34343A]/80 line-clamp-3 mb-4">
                        {related.excerpt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePost(related);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#233653] hover:text-[#BA7E53] cursor-pointer"
                    >
                      Read Article
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    );
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-[#233653] text-[#E9E4DF] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#D6A078] mb-3">Growfluence Editorial</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-5">
              Strategy, Branding, Search &amp; Modern Creative Perspectives.
            </h1>
            <p className="text-base sm:text-lg text-[#E9E4DF]/85 leading-relaxed">
              Practical articles for founders, startups, and growing brands navigating digital
              marketing, identity systems, SEO, and content creation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-20 bg-[#E9E4DF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Featured Article */}
          {featuredPost && !loading && (
            <article className="bg-[#FFFFFF] border border-[#233653]/12 rounded-2xl overflow-hidden mb-14 grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 min-h-[260px] bg-[#233653]">
                <SmartImage
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  fallbackTitle={featuredPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#34343A]/75 mb-3">
                    <span className="font-semibold text-[#BA7E53]">Featured Article</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredPost.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredPost.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{featuredPost.readingTimeMinutes} min read</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#233653] mb-4">
                    {featuredPost.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#34343A]/85 leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePost(featuredPost);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#233653] text-[#E9E4DF] text-sm font-medium hover:bg-[#192840] transition-colors cursor-pointer"
                  >
                    Read Featured Article
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Search & Category Controls */}
          <div className="space-y-4 pb-8 mb-10 border-b border-[#233653]/12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter blog by category">
                {(['All', ...BLOG_CATEGORIES] as const).map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#233653] text-[#E9E4DF]'
                          : 'bg-[#F4F1ED] text-[#34343A] border border-[#233653]/10 hover:bg-[#FFFFFF]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-72 shrink-0">
                <Search
                  className="w-4 h-4 text-[#34343A]/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles or topics..."
                  aria-label="Search blog articles"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#233653]/15 text-sm text-[#34343A] placeholder:text-[#34343A]/50"
                />
              </div>
            </div>

            {allTags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-medium text-[#34343A]/70 mr-1">Tags:</span>
                <button
                  type="button"
                  onClick={() => setSelectedTag('All')}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    selectedTag === 'All'
                      ? 'bg-[#233653] text-[#E9E4DF]'
                      : 'text-[#34343A]/80 hover:text-[#233653]'
                  }`}
                >
                  All Topics
                </button>
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedTag(tag)}
                    className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                      selectedTag === tag
                        ? 'bg-[#233653] text-[#E9E4DF]'
                        : 'text-[#34343A]/80 hover:text-[#233653]'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl h-80 animate-pulse"
                />
              ))}
            </div>
          ) : listingPosts.length === 0 && !featuredPost ? (
            <div className="bg-[#F4F1ED] border border-[#233653]/10 rounded-xl p-12 text-center">
              <h2 className="font-display text-xl font-semibold text-[#233653] mb-2">
                No articles match your search
              </h2>
              <p className="text-sm text-[#34343A]/80 mb-5">
                Clear your search or category filter to view all published insights.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedTag('All');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-lg bg-[#233653] text-[#E9E4DF] text-sm font-medium cursor-pointer"
              >
                Reset Blog Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(featuredPost ? listingPosts : filteredPosts).map((post) => (
                <article
                  key={post.id}
                  className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-[#233653]">
                      <SmartImage
                        src={post.coverImage}
                        alt={post.title}
                        fallbackTitle={post.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#34343A]/70 mb-2.5">
                        <span className="font-medium text-[#BA7E53]">{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{post.readingTimeMinutes} min read</span>
                      </div>
                      <h2 className="font-display text-lg font-semibold text-[#233653] mb-2.5">
                        {post.title}
                      </h2>
                      <p className="text-sm text-[#34343A]/85 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActivePost(post);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#233653] hover:text-[#BA7E53] transition-colors cursor-pointer"
                    >
                      Read Article
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
