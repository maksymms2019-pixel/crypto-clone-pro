import { describe, it, expect, vi } from 'vitest';
import { resolveLanguage } from '../lib/i18n';
import { shouldShowIntroduction, preferenceLanguage, authTransition, completeIntroduction, introductionCompleted } from '../lib/onboarding';
describe('Language rules', () => {
  it.each(['uk','en','es','de'] as const)('supports %s browsers', lang => expect(resolveLanguage(null,lang+'-XX',false)).toBe(lang));
  it('uses English for unsupported website languages', () => expect(resolveLanguage(null,'fr-FR',false)).toBe('en'));
  it('starts Telegram in Ukrainian', () => expect(resolveLanguage(null,'de-DE',true)).toBe('uk'));
  it('keeps explicit choice over Telegram default', () => expect(resolveLanguage('es','en-US',true)).toBe('es'));
  it('current explicit choice wins over account', () => expect(preferenceLanguage('de','es',true)).toBe('es'));
  it('otherwise uses saved account language', () => expect(preferenceLanguage('de','es',false)).toBe('de'));
});
describe('One-time introduction', () => {
  it('shows for a first visit', () => expect(shouldShowIntroduction(false,false,false)).toBe(true));
  it('does not repeat after local completion or skip', () => expect(shouldShowIntroduction(true,false,false)).toBe(false));
  it('does not repeat for a completed account on another device', () => expect(shouldShowIntroduction(false,true,false)).toBe(false));
  it('does not interrupt authentication', () => expect(shouldShowIntroduction(false,false,true)).toBe(false));
  it('detects recovery links', () => expect(authTransition('/','', '#access_token=value&type=recovery')).toBe(true));
  it('survives blocked browser storage in current session', () => { const spy = vi.spyOn(Storage.prototype,'setItem').mockImplementation(() => { throw new Error('blocked'); }); completeIntroduction(); expect(introductionCompleted()).toBe(true); spy.mockRestore(); });
});
