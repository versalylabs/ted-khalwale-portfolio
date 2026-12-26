import { DeveloperProfile, Project, SkillItem, Article } from '../types.ts';

// GitHub Pages only serves the public frontend. Keep signed sessions on the API host.
export const publicOrigin = 'https://tedkhalwale.github.io';
export const backendOrigin = 'https://ted-khalwale-portfolio-five.vercel.app';
export const onPages = window.location.origin === publicOrigin;

type ContentKey = 'profile' | 'projects' | 'skills' | 'articles';
export type RemoteContent = Partial<{
  profile: DeveloperProfile;
  projects: Project[];
  skills: SkillItem[];
  articles: Article[];
}>;

const call = (path: string, method = 'GET', body?: unknown) =>
  fetch(path, {
    method,
    credentials: 'same-origin',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

// Public content lives in the database; callers fall back to the built-in defaults when this is empty or fails.
export const fetchRemoteContent = async (): Promise<RemoteContent> => {
  try {
    const res = onPages
      ? await fetch(`${backendOrigin}/api/content`, { credentials: 'omit' })
      : await call('/api/content');
    return res.ok ? await res.json() : {};
  } catch {
    return {};
  }
};

const save = async (key: ContentKey, value: unknown): Promise<void> => {
  try {
    const res = await call('/api/content', 'PUT', { key, value });
    if (res.status === 401) throw new Error('Your admin session expired. Log in again, then save.');
    if (!res.ok) throw new Error('Save failed. Your changes were not stored.');
  } catch (e) {
    alert(e instanceof Error ? e.message : 'Save failed. Check your connection.');
  }
};

export const saveStoredProfile = (profile: DeveloperProfile) => save('profile', profile);
export const saveStoredProjects = (projects: Project[]) => save('projects', projects);
export const saveStoredSkills = (skills: SkillItem[]) => save('skills', skills);
export const saveStoredArticles = (articles: Article[]) => save('articles', articles);

export const resetStoredData = async (): Promise<void> => {
  await call('/api/content', 'DELETE');
};

export const checkAdminSession = async (): Promise<boolean> => {
  try {
    const res = await call('/api/auth');
    return res.ok && (await res.json()).authenticated === true;
  } catch {
    return false;
  }
};

// Returns an error message, or null on success.
export const adminLogin = async (passcode: string): Promise<string | null> => {
  try {
    const res = await call('/api/auth', 'POST', { passcode });
    if (res.ok) return null;
    return (await res.json()).error || 'Login failed.';
  } catch {
    return 'Could not reach the server.';
  }
};

export const adminLogout = async (): Promise<void> => {
  await call('/api/auth', 'DELETE').catch(() => undefined);
};
