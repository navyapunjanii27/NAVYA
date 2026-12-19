import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SEED_BLOG_POSTS, SEED_PORTFOLIO_PROJECTS } from './data/seedData';
import {
  checkIsAdminUser,
  fetchBlogPosts,
  fetchPortfolioProjects,
} from './lib/agencyService';
import { auth } from './lib/firebase';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';
import type {
  BlogPost,
  EnquiryService,
  PageRoute,
  PortfolioProject,
} from './types/agency';

const VALID_PAGES: PageRoute[] = [
  'home',
  'about',
  'services',
  'work',
  'blog',
  'contact',
  'admin',
  'privacy',
  'terms',
];

function parseHashRoute(): { page: PageRoute; section?: string } {
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw) return { page: 'home' };
  const [first, rest] = raw.split('/');
  if (first.startsWith('services-')) {
    return { page: 'services', section: first.replace('services-', '') };
  }
  if (VALID_PAGES.includes(first as PageRoute)) {
    return { page: first as PageRoute, section: rest };
  }
  return { page: 'home' };
}

function AgencyShell() {
  const initialRoute = parseHashRoute();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initialRoute.page);
  const [serviceSection, setServiceSection] = useState<string | undefined>(
    initialRoute.section
  );
  const [preselectedService, setPreselectedService] = useState<EnquiryService | undefined>(
    undefined
  );

  const [projects, setProjects] = useState<PortfolioProject[]>(SEED_PORTFOLIO_PROJECTS);
  const [posts, setPosts] = useState<BlogPost[]>(SEED_BLOG_POSTS);
  const [hasFirestoreProjects, setHasFirestoreProjects] = useState(false);
  const [hasFirestorePosts, setHasFirestorePosts] = useState(false);
  const [loadingContent, setLoadingContent] = useState(true);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const loadContent = useCallback(async () => {
    setLoadingContent(true);
    try {
      const [dbProjects, dbPosts] = await Promise.all([
        fetchPortfolioProjects(),
        fetchBlogPosts(),
      ]);

      if (dbProjects.length > 0) {
        setProjects(dbProjects);
        setHasFirestoreProjects(true);
      } else {
        setProjects(SEED_PORTFOLIO_PROJECTS);
        setHasFirestoreProjects(false);
      }

      if (dbPosts.length > 0) {
        setPosts(dbPosts);
        setHasFirestorePosts(true);
      } else {
        setPosts(SEED_BLOG_POSTS);
        setHasFirestorePosts(false);
      }
    } catch {
      // Fall back gracefully to curated starter showcase if Firestore is temporarily unreachable
      setProjects(SEED_PORTFOLIO_PROJECTS);
      setPosts(SEED_BLOG_POSTS);
    } finally {
      setLoadingContent(false);
    }
  }, []);

  useEffect(() => {
    void loadContent();
  }, [loadContent]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        try {
          const adminStatus = await checkIsAdminUser(
            nextUser.uid,
            nextUser.email,
            nextUser.emailVerified
          );
          setIsAdmin(adminStatus);
        } catch {
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashRoute();
      setCurrentPage(parsed.page);
      setServiceSection(parsed.section);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((page: PageRoute, section?: string) => {
    setCurrentPage(page);
    setServiceSection(section);
    const nextHash = section ? `#${page}-${section}` : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    if (!section) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleEnquireService = useCallback(
    (service: EnquiryService) => {
      setPreselectedService(service);
      navigate('contact');
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#E9E4DF] text-[#34343A]">
      <Navbar currentPage={currentPage} onNavigate={(page) => navigate(page)} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            projects={projects}
            onNavigate={navigate}
            onSelectProject={setSelectedProject}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={(page) => navigate(page)} />}
        {currentPage === 'services' && (
          <ServicesPage
            highlightedServiceId={serviceSection}
            onEnquireService={handleEnquireService}
          />
        )}
        {currentPage === 'work' && (
          <PortfolioPage
            projects={projects}
            loading={loadingContent}
            onSelectProject={setSelectedProject}
            onNavigate={(page) => navigate(page)}
          />
        )}
        {currentPage === 'blog' && <BlogPage posts={posts} loading={loadingContent} />}
        {currentPage === 'contact' && <ContactPage initialService={preselectedService} />}
        {currentPage === 'admin' && (
          <AdminPage
            user={user}
            authReady={authReady}
            isAdmin={isAdmin}
            projects={projects}
            posts={posts}
            hasFirestoreProjects={hasFirestoreProjects}
            hasFirestorePosts={hasFirestorePosts}
            onRefreshData={loadContent}
          />
        )}
        {currentPage === 'privacy' && (
          <LegalPage mode="privacy" onNavigate={(page) => navigate(page)} />
        )}
        {currentPage === 'terms' && (
          <LegalPage mode="terms" onNavigate={(page) => navigate(page)} />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={handleEnquireService}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AgencyShell />
    </ErrorBoundary>
  );
}
