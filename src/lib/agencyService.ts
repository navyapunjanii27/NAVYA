import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { SEED_BLOG_POSTS, SEED_PORTFOLIO_PROJECTS } from '../data/seedData';
import type {
  BlogDraft,
  BlogPost,
  Enquiry,
  EnquiryInput,
  EnquiryStatus,
  PortfolioDraft,
  PortfolioProject,
} from '../types/agency';
import {
  estimateReadingTime,
  generateSlug,
  parseCsvList,
  sanitizeImageUrl,
} from './agencyLogic';
import { BOOTSTRAPPED_ADMIN_EMAIL, db, handleFirestoreError, OperationType } from './firebase';

function formatTimestamp(ts: unknown): string | undefined {
  if (ts instanceof Timestamp) {
    return ts.toDate().toISOString();
  }
  if (typeof ts === 'string') return ts;
  return undefined;
}

function createRecordId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`;
}

export async function checkIsAdminUser(
  uid: string | undefined,
  email: string | null | undefined,
  emailVerified: boolean | undefined
): Promise<boolean> {
  if (!uid || !emailVerified) return false;
  if (email && email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  const path = `admins/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists() && snap.data()?.role === 'admin';
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchPortfolioProjects(): Promise<PortfolioProject[]> {
  const path = 'portfolioProjects';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        title: String(data.title ?? ''),
        slug: String(data.slug ?? docSnap.id),
        category: data.category,
        projectType: data.projectType === 'client' ? 'client' : 'concept',
        clientOrContext: String(data.clientOrContext ?? ''),
        summary: String(data.summary ?? ''),
        challenge: String(data.challenge ?? ''),
        solution: String(data.solution ?? ''),
        beforeState: String(data.beforeState ?? ''),
        afterState: String(data.afterState ?? ''),
        deliverables: Array.isArray(data.deliverables) ? data.deliverables.map(String) : [],
        coverImage: sanitizeImageUrl(String(data.coverImage ?? '')),
        featured: Boolean(data.featured),
        createdBy: String(data.createdBy ?? ''),
        createdAt: formatTimestamp(data.createdAt),
        updatedAt: formatTimestamp(data.updatedAt),
        isSeedFallback: false,
      } satisfies PortfolioProject;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function savePortfolioProject(
  draft: PortfolioDraft,
  uid: string,
  existingId?: string
): Promise<void> {
  const id = existingId || createRecordId('proj');
  const path = `portfolioProjects/${id}`;
  const slug = generateSlug(draft.slug || draft.title);
  const deliverables = parseCsvList(draft.deliverablesText, 10, 120);
  const basePayload = {
    title: draft.title.trim().slice(0, 140),
    slug: slug.slice(0, 160),
    category: draft.category,
    projectType: draft.projectType,
    clientOrContext: draft.clientOrContext.trim().slice(0, 120),
    summary: draft.summary.trim().slice(0, 400),
    challenge: draft.challenge.trim().slice(0, 1200),
    solution: draft.solution.trim().slice(0, 1200),
    beforeState: draft.beforeState.trim().slice(0, 600),
    afterState: draft.afterState.trim().slice(0, 600),
    deliverables,
    coverImage: sanitizeImageUrl(draft.coverImage).slice(0, 500),
    featured: Boolean(draft.featured),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'portfolioProjects', existingId), {
        ...basePayload,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'portfolioProjects', id), {
        ...basePayload,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deletePortfolioProject(id: string): Promise<void> {
  const path = `portfolioProjects/${id}`;
  try {
    await deleteDoc(doc(db, 'portfolioProjects', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  const path = 'blogPosts';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        title: String(data.title ?? ''),
        slug: String(data.slug ?? docSnap.id),
        excerpt: String(data.excerpt ?? ''),
        content: String(data.content ?? ''),
        category: data.category,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        coverImage: sanitizeImageUrl(String(data.coverImage ?? '')),
        readingTimeMinutes: Number(data.readingTimeMinutes ?? 3),
        publishedDate: String(data.publishedDate ?? ''),
        featured: Boolean(data.featured),
        seoTitle: String(data.seoTitle ?? ''),
        seoDescription: String(data.seoDescription ?? ''),
        authorName: String(data.authorName ?? 'Growfluence Editorial'),
        createdBy: String(data.createdBy ?? ''),
        createdAt: formatTimestamp(data.createdAt),
        updatedAt: formatTimestamp(data.updatedAt),
        isSeedFallback: false,
      } satisfies BlogPost;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveBlogPost(
  draft: BlogDraft,
  uid: string,
  existingId?: string
): Promise<void> {
  const id = existingId || createRecordId('post');
  const path = `blogPosts/${id}`;
  const slug = generateSlug(draft.slug || draft.title);
  const content = draft.content.trim().slice(0, 20000);
  const tags = parseCsvList(draft.tagsText, 8, 40);
  const readingTimeMinutes = estimateReadingTime(content);

  const basePayload = {
    title: draft.title.trim().slice(0, 160),
    slug: slug.slice(0, 180),
    excerpt: draft.excerpt.trim().slice(0, 400),
    content,
    category: draft.category,
    tags,
    coverImage: sanitizeImageUrl(draft.coverImage).slice(0, 500),
    readingTimeMinutes,
    publishedDate: (draft.publishedDate.trim() || new Date().toISOString().slice(0, 10)).slice(0, 40),
    featured: Boolean(draft.featured),
    seoTitle: (draft.seoTitle.trim() || `${draft.title.trim()} | GROWFLUENCE`).slice(0, 160),
    seoDescription: (draft.seoDescription.trim() || draft.excerpt.trim()).slice(0, 320),
    authorName: (draft.authorName.trim() || 'Growfluence Editorial').slice(0, 80),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'blogPosts', existingId), {
        ...basePayload,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'blogPosts', id), {
        ...basePayload,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteBlogPost(id: string): Promise<void> {
  const path = `blogPosts/${id}`;
  try {
    await deleteDoc(doc(db, 'blogPosts', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitEnquiry(input: EnquiryInput): Promise<string> {
  const id = createRecordId('enq');
  const path = `enquiries/${id}`;
  try {
    await setDoc(doc(db, 'enquiries', id), {
      name: input.name.trim().slice(0, 100),
      email: input.email.trim().slice(0, 160),
      company: input.company.trim().slice(0, 120),
      serviceInterest: input.serviceInterest,
      budgetRange: input.budgetRange.trim().slice(0, 80),
      message: input.message.trim().slice(0, 2000),
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchEnquiries(): Promise<Enquiry[]> {
  const path = 'enquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        name: String(data.name ?? ''),
        email: String(data.email ?? ''),
        company: String(data.company ?? ''),
        serviceInterest: data.serviceInterest,
        budgetRange: String(data.budgetRange ?? ''),
        message: String(data.message ?? ''),
        status: data.status ?? 'new',
        createdAt: formatTimestamp(data.createdAt),
      } satisfies Enquiry;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateEnquiryStatus(id: string, status: EnquiryStatus): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await updateDoc(doc(db, 'enquiries', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiry(id: string): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'enquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedStarterShowcase(uid: string): Promise<{ projectsAdded: number; postsAdded: number }> {
  const batch = writeBatch(db);
  let projectsAdded = 0;
  let postsAdded = 0;

  try {
    const existingProjects = await getDocs(query(collection(db, 'portfolioProjects'), limit(1)));
    if (existingProjects.empty) {
      for (const proj of SEED_PORTFOLIO_PROJECTS) {
        const ref = doc(db, 'portfolioProjects', proj.id);
        batch.set(ref, {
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
          deliverables: proj.deliverables,
          coverImage: proj.coverImage,
          featured: proj.featured,
          createdBy: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        projectsAdded++;
      }
    }

    const existingPosts = await getDocs(query(collection(db, 'blogPosts'), limit(1)));
    if (existingPosts.empty) {
      for (const post of SEED_BLOG_POSTS) {
        const ref = doc(db, 'blogPosts', post.id);
        batch.set(ref, {
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          category: post.category,
          tags: post.tags,
          coverImage: post.coverImage,
          readingTimeMinutes: post.readingTimeMinutes,
          publishedDate: post.publishedDate,
          featured: post.featured,
          seoTitle: post.seoTitle,
          seoDescription: post.seoDescription,
          authorName: post.authorName,
          createdBy: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        postsAdded++;
      }
    }

    if (projectsAdded > 0 || postsAdded > 0) {
      await batch.commit();
    }
    return { projectsAdded, postsAdded };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'seedStarterShowcase');
  }
}
