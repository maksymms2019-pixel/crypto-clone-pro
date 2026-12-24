import { isLang, type Lang } from './i18n';
export const INTRO_KEY = 'ct.introduction.completed';
let memoryCompleted = false;
export function introductionCompleted(): boolean {
  try { return memoryCompleted || !!localStorage.getItem(INTRO_KEY); } catch { return memoryCompleted; }
}
export function completeIntroduction(): string {
  const timestamp = new Date().toISOString();
  memoryCompleted = true;
  try { localStorage.setItem(INTRO_KEY, timestamp); } catch { /* memory fallback */ }
  return timestamp;
}
export function shouldShowIntroduction(local: boolean, remote: boolean, authTransition: boolean): boolean {
  return !authTransition && !local && !remote;
}
export function preferenceLanguage(remote: unknown, local: unknown, explicit: boolean): Lang | undefined {
  if (explicit && isLang(local)) return local;
  if (isLang(remote)) return remote;
  return isLang(local) ? local : undefined;
}
export function authTransition(path: string, search: string, hash: string): boolean {
  return path === '/auth' || path === '/reset-password' || /(?:[?&#])(?:code|access_token|refresh_token|type)=/.test(search + hash);
}
