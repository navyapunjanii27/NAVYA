import React, { useEffect, useState } from 'react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  Database,
  Edit3,
  LogIn,
  LogOut,
  Plus,
  Trash2,
} from 'lucide-react';
import { STUDIO_IMAGES } from '../data/seedData';
import {
  BLOG_CATEGORIES,
  PORTFOLIO_CATEGORIES,
  validateBlogDraft,
  validatePortfolioDraft,
} from '../lib/agencyLogic';
import {
  deleteBlogPost,
  deleteEnquiry,
  deletePortfolioProject,
  fetchEnquiries,
  saveBlogPost,
  savePortfolioProject,
  seedStarterShowcase,
  updateEnquiryStatus,
} from '../lib/agencyService';
import { auth, googleProvider } from '../lib/firebase';
import type {
  BlogDraft,
  BlogPost,
  Enquiry,
  EnquiryStatus,
  PortfolioDraft,
  PortfolioProject,
} from '../types/agency';

interface AdminPageProps {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  projects: PortfolioProject[];
  posts: BlogPost[];
  hasFirestoreProjects: boolean;
  hasFirestorePosts: boolean;
  onRefreshData: () => Promise<void>;
}

const EMPTY_PROJECT_DRAFT: PortfolioDraft = {
  title: '',
  slug: '',
  category: 'Brand Identity',
  projectType: 'concept',
  clientOrContext: '',
  summary: '',
  challenge: '',
  solution: '',
  beforeState: '',
  afterState: '',
  deliverablesText: '',
  coverImage: STUDIO_IMAGES.brandIdentity,
  featured: false,
};

const EMPTY_BLOG_DRAFT: BlogDraft = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  category: 'Digital Marketing',
  tagsText: '',
  coverImage: STUDIO_IMAGES.blogEditorial,
  publishedDate: new Date().toISOString().slice(0, 10),
  featured: false,
  seoTitle: '',
  seoDescription: '',
  authorName: 'Growfluence Editorial',
};

const IMAGE_PRESETS = [
  { label: 'Brand Identity Packaging', url: STUDIO_IMAGES.brandIdentity },
  { label: 'Social Campaign Art Direction', url: STUDIO_IMAGES.socialCampaign },
  { label: 'Website Design Showcase', url: STUDIO_IMAGES.webDesign },
  { label: 'Editorial Strategy Flatlay', url: STUDIO_IMAGES.blogEditorial },
  { label: 'Studio Workspace', url: STUDIO_IMAGES.aboutStudio },
  { label: 'Architectural Twilight Horizon', url: STUDIO_IMAGES.heroLandscape },
];

export const AdminPage: React.FC<AdminPageProps> = ({
  user,
  authReady,
  isAdmin,
  projects,
  posts,
  hasFirestoreProjects,
  hasFirestorePosts,
  onRefreshData,
}) => {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'blog' | 'enquiries'>('portfolio');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [busy, setBusy] = useState(false);

  // Portfolio form state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectDraft, setProjectDraft] = useState<PortfolioDraft>(EMPTY_PROJECT_DRAFT);
  const [projectErrors, setProjectErrors] = useState<Record<string, string>>({});

  // Blog form state
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [blogDraft, setBlogDraft] = useState<BlogDraft>(EMPTY_BLOG_DRAFT);
  const [blogErrors, setBlogErrors] = useState<Record<string, string>>({});

  // Enquiries state
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);

  useEffect(() => {
    if (!authReady || !isAdmin || activeTab !== 'enquiries') return;
    let cancelled = false;
    setLoadingEnquiries(true);
    fetchEnquiries()
      .then((list) => {
        if (!cancelled) setEnquiries(list);
      })
      .catch((err) => {
        if (!cancelled) {
          setErrorMessage(err instanceof Error ? err.message : 'Unable to load enquiries.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingEnquiries(false);
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, isAdmin, activeTab]);

  const handleSignIn = async () => {
    setErrorMessage('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Google sign-in could not be completed.'
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleSeedDatabase = async () => {
    if (!user) return;
    setBusy(true);
    setErrorMessage('');
    setStatusMessage('');
    try {
      const result = await seedStarterShowcase(user.uid);
      await onRefreshData();
      setStatusMessage(
        `Published starter showcase to Firestore (${result.projectsAdded} projects, ${result.postsAdded} articles).`
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to publish starter showcase.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setErrorMessage('');
    setStatusMessage('');

    const validation = validatePortfolioDraft(projectDraft);
    if (!validation.valid) {
      setProjectErrors(validation.errors);
      return;
    }

    setProjectErrors({});
    setBusy(true);
    try {
      await savePortfolioProject(projectDraft, user.uid, editingProjectId ?? undefined);
      await onRefreshData();
      setStatusMessage(
        editingProjectId ? 'Portfolio project updated.' : 'New portfolio project published.'
      );
      setEditingProjectId(null);
      setProjectDraft(EMPTY_PROJECT_DRAFT);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to save project.');
    } finally {
      setBusy(false);
    }
  };

  const handleEditProject = (proj: PortfolioProject) => {
    if (proj.isSeedFallback) {
      setErrorMessage(
        'This is a starter showcase preview item. Click "Publish Starter Showcase to Database" first to edit or manage starter items in Firestore.'
      );
      return;
    }
    setEditingProjectId(proj.id);
    setProjectDraft({
      title: proj.title,
      slug: proj.slug,
      category: proj.category,
      projectType: proj.projectType,
      clientOrContext: proj.clientOrContext,
      summary: proj.summary,
      challenge: proj.challenge,
      solution: proj.solution,
      beforeState: proj.beforeState,
      afterState: proj.afterState,
      deliverablesText: proj.deliverables.join(', '),
      coverImage: proj.coverImage,
      featured: proj.featured,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProject = async (proj: PortfolioProject) => {
    if (proj.isSeedFallback) return;
    setBusy(true);
    setErrorMessage('');
    try {
      await deletePortfolioProject(proj.id);
      await onRefreshData();
      setStatusMessage(`Removed "${proj.title}".`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to delete project.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveBlogPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setErrorMessage('');
    setStatusMessage('');

    const validation = validateBlogDraft(blogDraft);
    if (!validation.valid) {
      setBlogErrors(validation.errors);
      return;
    }

    setBlogErrors({});
    setBusy(true);
    try {
      await saveBlogPost(blogDraft, user.uid, editingPostId ?? undefined);
      await onRefreshData();
      setStatusMessage(
        editingPostId ? 'Blog article updated.' : 'New blog article published.'
      );
      setEditingPostId(null);
      setBlogDraft(EMPTY_BLOG_DRAFT);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to publish article.');
    } finally {
      setBusy(false);
    }
  };

  const handleEditBlogPost = (post: BlogPost) => {
    if (post.isSeedFallback) {
      setErrorMessage(
        'This is a starter preview article. Click "Publish Starter Showcase to Database" first to edit starter articles in Firestore.'
      );
      return;
    }
    setEditingPostId(post.id);
    setBlogDraft({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      tagsText: post.tags.join(', '),
      coverImage: post.coverImage,
      publishedDate: post.publishedDate,
      featured: post.featured,
      seoTitle: post.seoTitle,
      seoDescription: post.seoDescription,
      authorName: post.authorName,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteBlogPost = async (post: BlogPost) => {
    if (post.isSeedFallback) return;
    setBusy(true);
    setErrorMessage('');
    try {
      await deleteBlogPost(post.id);
      await onRefreshData();
      setStatusMessage(`Deleted article "${post.title}".`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to delete article.');
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateEnquiryStatus = async (id: string, status: EnquiryStatus) => {
    try {
      await updateEnquiryStatus(id, status);
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
      setStatusMessage('Enquiry status updated.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to update enquiry status.');
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    try {
      await deleteEnquiry(id);
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      setStatusMessage('Enquiry removed.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to delete enquiry.');
    }
  };

  if (!authReady) {
    return (
      <section className="py-24 bg-[#E9E4DF]">
        <div className="max-w-xl mx-auto px-5 text-center text-sm text-[#34343A]/75">
          Checking studio session...
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="py-20 lg:py-28 bg-[#E9E4DF]">
        <div className="max-w-lg mx-auto px-5">
          <div className="bg-[#FFFFFF] border border-[#233653]/12 rounded-2xl p-8 sm:p-10 text-center">
            <p className="text-xs font-medium text-[#BA7E53] mb-2">Studio Management</p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#233653] mb-3">
              Growfluence Admin Studio
            </h1>
            <p className="text-sm text-[#34343A]/80 leading-relaxed mb-7">
              Sign in with your authorized Google account to manage portfolio projects, publish
              blog insights, and review incoming client enquiries.
            </p>
            {errorMessage && (
              <p className="mb-5 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
                {errorMessage}
              </p>
            )}
            <button
              type="button"
              onClick={handleSignIn}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-[#233653] text-[#E9E4DF] text-sm font-medium hover:bg-[#192840] transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              Sign In with Google
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="py-20 lg:py-28 bg-[#E9E4DF]">
        <div className="max-w-lg mx-auto px-5">
          <div className="bg-[#FFFFFF] border border-[#233653]/12 rounded-2xl p-8 sm:p-10 text-center">
            <h1 className="font-display text-2xl font-bold text-[#233653] mb-3">
              Studio Access Required
            </h1>
            <p className="text-sm text-[#34343A]/80 leading-relaxed mb-6">
              Signed in as <span className="font-medium text-[#233653]">{user.email}</span>. This
              account does not currently have Growfluence administrator permissions.
            </p>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#233653]/20 text-sm font-medium text-[#233653] hover:bg-[#F4F1ED] cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#E9E4DF] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="bg-[#233653] text-[#E9E4DF] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#D6A078] mb-1">
              Signed in as {user.email}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              Growfluence Studio Admin
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {(!hasFirestoreProjects || !hasFirestorePosts) && (
              <button
                type="button"
                disabled={busy}
                onClick={handleSeedDatabase}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#D6A078] text-[#192840] text-xs font-semibold hover:bg-[#E0B18E] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Database className="w-4 h-4" aria-hidden="true" />
                Publish Starter Showcase to Database
              </button>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E9E4DF]/25 text-xs font-medium text-[#E9E4DF] hover:border-[#D6A078] cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>

        {(statusMessage || errorMessage) && (
          <div
            role={errorMessage ? 'alert' : 'status'}
            className={`p-4 rounded-xl text-sm border ${
              errorMessage
                ? 'bg-red-50 border-red-200 text-red-800'
                : 'bg-[#FFFFFF] border-[#D6A078] text-[#233653]'
            }`}
          >
            {errorMessage || statusMessage}
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Admin sections">
          {(
            [
              { id: 'portfolio', label: `Portfolio Projects (${projects.length})` },
              { id: 'blog', label: `Blog Articles (${posts.length})` },
              { id: 'enquiries', label: 'Project Enquiries' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#233653] text-[#E9E4DF]'
                  : 'bg-[#FFFFFF] text-[#34343A] border border-[#233653]/10 hover:bg-[#F4F1ED]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* PORTFOLIO MANAGER */}
        {activeTab === 'portfolio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveProject}
              className="lg:col-span-5 bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-[#233653]">
                  {editingProjectId ? 'Edit Portfolio Project' : 'Add Portfolio Project'}
                </h2>
                {editingProjectId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProjectId(null);
                      setProjectDraft(EMPTY_PROJECT_DRAFT);
                    }}
                    className="text-xs text-[#BA7E53] hover:underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label htmlFor="proj-title" className="block text-xs font-medium text-[#233653] mb-1">
                  Project Title *
                </label>
                <input
                  id="proj-title"
                  type="text"
                  value={projectDraft.title}
                  onChange={(e) => setProjectDraft({ ...projectDraft, title: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                />
                {projectErrors.title && <p className="text-xs text-red-700 mt-1">{projectErrors.title}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="proj-cat" className="block text-xs font-medium text-[#233653] mb-1">
                    Category
                  </label>
                  <select
                    id="proj-cat"
                    value={projectDraft.category}
                    onChange={(e) =>
                      setProjectDraft({
                        ...projectDraft,
                        category: e.target.value as PortfolioDraft['category'],
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                  >
                    {PORTFOLIO_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="proj-type" className="block text-xs font-medium text-[#233653] mb-1">
                    Project Classification
                  </label>
                  <select
                    id="proj-type"
                    value={projectDraft.projectType}
                    onChange={(e) =>
                      setProjectDraft({
                        ...projectDraft,
                        projectType: e.target.value as 'concept' | 'client',
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                  >
                    <option value="concept">Concept Study</option>
                    <option value="client">Client Project</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="proj-context" className="block text-xs font-medium text-[#233653] mb-1">
                  Client or Concept Context *
                </label>
                <input
                  id="proj-context"
                  type="text"
                  placeholder="e.g. Concept Case Study · D2C Skincare"
                  value={projectDraft.clientOrContext}
                  onChange={(e) =>
                    setProjectDraft({ ...projectDraft, clientOrContext: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                />
                {projectErrors.clientOrContext && (
                  <p className="text-xs text-red-700 mt-1">{projectErrors.clientOrContext}</p>
                )}
              </div>

              <div>
                <label htmlFor="proj-summary" className="block text-xs font-medium text-[#233653] mb-1">
                  Short Summary *
                </label>
                <textarea
                  id="proj-summary"
                  rows={2}
                  value={projectDraft.summary}
                  onChange={(e) => setProjectDraft({ ...projectDraft, summary: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                />
                {projectErrors.summary && (
                  <p className="text-xs text-red-700 mt-1">{projectErrors.summary}</p>
                )}
              </div>

              <div>
                <label htmlFor="proj-challenge" className="block text-xs font-medium text-[#233653] mb-1">
                  Challenge *
                </label>
                <textarea
                  id="proj-challenge"
                  rows={2}
                  value={projectDraft.challenge}
                  onChange={(e) => setProjectDraft({ ...projectDraft, challenge: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                />
                {projectErrors.challenge && (
                  <p className="text-xs text-red-700 mt-1">{projectErrors.challenge}</p>
                )}
              </div>

              <div>
                <label htmlFor="proj-solution" className="block text-xs font-medium text-[#233653] mb-1">
                  Solution *
                </label>
                <textarea
                  id="proj-solution"
                  rows={2}
                  value={projectDraft.solution}
                  onChange={(e) => setProjectDraft({ ...projectDraft, solution: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                />
                {projectErrors.solution && (
                  <p className="text-xs text-red-700 mt-1">{projectErrors.solution}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="proj-before" className="block text-xs font-medium text-[#233653] mb-1">
                    Before State
                  </label>
                  <textarea
                    id="proj-before"
                    rows={2}
                    value={projectDraft.beforeState}
                    onChange={(e) =>
                      setProjectDraft({ ...projectDraft, beforeState: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-xs"
                  />
                </div>
                <div>
                  <label htmlFor="proj-after" className="block text-xs font-medium text-[#233653] mb-1">
                    After Concept
                  </label>
                  <textarea
                    id="proj-after"
                    rows={2}
                    value={projectDraft.afterState}
                    onChange={(e) =>
                      setProjectDraft({ ...projectDraft, afterState: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-xs"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="proj-deliv" className="block text-xs font-medium text-[#233653] mb-1">
                  Deliverables (comma-separated)
                </label>
                <input
                  id="proj-deliv"
                  type="text"
                  placeholder="Logo Suite, Packaging, Brand Guidelines"
                  value={projectDraft.deliverablesText}
                  onChange={(e) =>
                    setProjectDraft({ ...projectDraft, deliverablesText: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                />
              </div>

              <div>
                <label htmlFor="proj-img" className="block text-xs font-medium text-[#233653] mb-1">
                  Cover Image Preset
                </label>
                <select
                  id="proj-img"
                  value={projectDraft.coverImage}
                  onChange={(e) =>
                    setProjectDraft({ ...projectDraft, coverImage: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                >
                  {IMAGE_PRESETS.map((preset) => (
                    <option key={preset.url} value={preset.url}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-[#233653] cursor-pointer">
                <input
                  type="checkbox"
                  checked={projectDraft.featured}
                  onChange={(e) =>
                    setProjectDraft({ ...projectDraft, featured: e.target.checked })
                  }
                />
                Feature on Homepage
              </label>

              <button
                type="submit"
                disabled={busy}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-lg bg-[#233653] text-[#E9E4DF] text-sm font-medium hover:bg-[#192840] disabled:opacity-60 cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                {editingProjectId ? 'Update Project' : 'Publish Project'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-xs text-[#BA7E53] font-medium mb-1">
                      {proj.category} · {proj.projectType === 'concept' ? 'Concept Study' : 'Client Project'}
                      {proj.isSeedFallback ? ' · Starter Preview' : ''}
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#233653]">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-[#34343A]/75 mt-1 line-clamp-2">{proj.summary}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleEditProject(proj)}
                      aria-label={`Edit ${proj.title}`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#233653]/15 text-xs font-medium text-[#233653] hover:bg-[#F4F1ED] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      Edit
                    </button>
                    {!proj.isSeedFallback && (
                      <button
                        type="button"
                        onClick={() => void handleDeleteProject(proj)}
                        aria-label={`Delete ${proj.title}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-200 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BLOG MANAGER */}
        {activeTab === 'blog' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveBlogPost}
              className="lg:col-span-5 bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-[#233653]">
                  {editingPostId ? 'Edit Blog Article' : 'Publish New Article'}
                </h2>
                {editingPostId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPostId(null);
                      setBlogDraft(EMPTY_BLOG_DRAFT);
                    }}
                    className="text-xs text-[#BA7E53] hover:underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label htmlFor="blog-title" className="block text-xs font-medium text-[#233653] mb-1">
                  Article Title *
                </label>
                <input
                  id="blog-title"
                  type="text"
                  value={blogDraft.title}
                  onChange={(e) => setBlogDraft({ ...blogDraft, title: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                />
                {blogErrors.title && <p className="text-xs text-red-700 mt-1">{blogErrors.title}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="blog-cat" className="block text-xs font-medium text-[#233653] mb-1">
                    Category
                  </label>
                  <select
                    id="blog-cat"
                    value={blogDraft.category}
                    onChange={(e) =>
                      setBlogDraft({
                        ...blogDraft,
                        category: e.target.value as BlogDraft['category'],
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                  >
                    {BLOG_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="blog-date" className="block text-xs font-medium text-[#233653] mb-1">
                    Publish Date
                  </label>
                  <input
                    id="blog-date"
                    type="date"
                    value={blogDraft.publishedDate}
                    onChange={(e) =>
                      setBlogDraft({ ...blogDraft, publishedDate: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="blog-excerpt" className="block text-xs font-medium text-[#233653] mb-1">
                  Excerpt *
                </label>
                <textarea
                  id="blog-excerpt"
                  rows={2}
                  value={blogDraft.excerpt}
                  onChange={(e) => setBlogDraft({ ...blogDraft, excerpt: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                />
                {blogErrors.excerpt && <p className="text-xs text-red-700 mt-1">{blogErrors.excerpt}</p>}
              </div>

              <div>
                <label htmlFor="blog-content" className="block text-xs font-medium text-[#233653] mb-1">
                  Article Body (supports ### headings and - lists) *
                </label>
                <textarea
                  id="blog-content"
                  rows={6}
                  value={blogDraft.content}
                  onChange={(e) => setBlogDraft({ ...blogDraft, content: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                />
                {blogErrors.content && <p className="text-xs text-red-700 mt-1">{blogErrors.content}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="blog-tags" className="block text-xs font-medium text-[#233653] mb-1">
                    Tags (comma-separated)
                  </label>
                  <input
                    id="blog-tags"
                    type="text"
                    placeholder="SEO, Strategy"
                    value={blogDraft.tagsText}
                    onChange={(e) => setBlogDraft({ ...blogDraft, tagsText: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="blog-author" className="block text-xs font-medium text-[#233653] mb-1">
                    Author Label
                  </label>
                  <input
                    id="blog-author"
                    type="text"
                    value={blogDraft.authorName}
                    onChange={(e) => setBlogDraft({ ...blogDraft, authorName: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="blog-img" className="block text-xs font-medium text-[#233653] mb-1">
                  Cover Image Preset
                </label>
                <select
                  id="blog-img"
                  value={blogDraft.coverImage}
                  onChange={(e) => setBlogDraft({ ...blogDraft, coverImage: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-sm"
                >
                  {IMAGE_PRESETS.map((preset) => (
                    <option key={preset.url} value={preset.url}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-[#233653] cursor-pointer">
                <input
                  type="checkbox"
                  checked={blogDraft.featured}
                  onChange={(e) => setBlogDraft({ ...blogDraft, featured: e.target.checked })}
                />
                Set as Featured Article
              </label>

              <button
                type="submit"
                disabled={busy}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-lg bg-[#233653] text-[#E9E4DF] text-sm font-medium hover:bg-[#192840] disabled:opacity-60 cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                {editingPostId ? 'Update Article' : 'Publish Article'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-xs text-[#BA7E53] font-medium mb-1">
                      {post.category} · {post.publishedDate} · {post.readingTimeMinutes} min read
                      {post.isSeedFallback ? ' · Starter Preview' : ''}
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#233653]">
                      {post.title}
                    </h3>
                    <p className="text-xs text-[#34343A]/75 mt-1 line-clamp-2">{post.excerpt}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleEditBlogPost(post)}
                      aria-label={`Edit ${post.title}`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#233653]/15 text-xs font-medium text-[#233653] hover:bg-[#F4F1ED] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      Edit
                    </button>
                    {!post.isSeedFallback && (
                      <button
                        type="button"
                        onClick={() => void handleDeleteBlogPost(post)}
                        aria-label={`Delete ${post.title}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-200 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ENQUIRIES INBOX */}
        {activeTab === 'enquiries' && (
          <div className="space-y-4">
            {loadingEnquiries ? (
              <div className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-10 text-center text-sm text-[#34343A]/70">
                Loading project enquiries...
              </div>
            ) : enquiries.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-10 text-center">
                <h2 className="font-display text-lg font-semibold text-[#233653] mb-1">
                  No enquiries received yet
                </h2>
                <p className="text-sm text-[#34343A]/75">
                  Submissions from the Contact Us page will appear here securely.
                </p>
              </div>
            ) : (
              enquiries.map((enquiry) => (
                <div
                  key={enquiry.id}
                  className="bg-[#FFFFFF] border border-[#233653]/10 rounded-xl p-6 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-xs text-[#BA7E53] font-medium">
                        {enquiry.serviceInterest} · {enquiry.budgetRange || 'Scope TBD'}
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#233653]">
                        {enquiry.name}
                        {enquiry.company ? ` (${enquiry.company})` : ''}
                      </h3>
                      <p className="text-xs text-[#34343A]/75">{enquiry.email}</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <label htmlFor={`status-${enquiry.id}`} className="sr-only">
                        Enquiry status for {enquiry.name}
                      </label>
                      <select
                        id={`status-${enquiry.id}`}
                        value={enquiry.status}
                        onChange={(e) =>
                          void handleUpdateEnquiryStatus(
                            enquiry.id,
                            e.target.value as EnquiryStatus
                          )
                        }
                        className="px-3 py-1.5 rounded-lg bg-[#F4F1ED] border border-[#233653]/15 text-xs font-medium text-[#233653]"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="responded">Responded</option>
                        <option value="archived">Archived</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => void handleDeleteEnquiry(enquiry.id)}
                        aria-label={`Delete enquiry from ${enquiry.name}`}
                        className="p-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-[#34343A]/85 leading-relaxed bg-[#F4F1ED] rounded-lg p-4">
                    {enquiry.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
};
