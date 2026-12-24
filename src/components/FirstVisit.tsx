import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { SupabaseClient } from '@supabase/supabase-js';
import { useAuth } from '@/lib/auth';
import { LANGUAGES, getLang, isLang, languageRevision, readStoredLang, setLang, tr, useT, type Lang } from '@/lib/i18n';
import { authTransition, completeIntroduction, introductionCompleted, preferenceLanguage, shouldShowIntroduction } from '@/lib/onboarding';
import { useLocation } from 'react-router-dom';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem } from './ui/dropdown-menu';
import { BrandLogo, BrandWordmark } from './BrandLogo';
import { Globe, ArrowRight, ArrowLeft, LineChart, Wallet, Newspaper, Sparkles, Coins, Gift, Trophy } from 'lucide-react';
import { toast } from 'sonner';

type Preferences = { lang: string; onboarding_completed_at: string | null };
const Experience = createContext<{ open: boolean; replay: () => void; choose: (lang: Lang) => void } | null>(null);
export const useExperience = () => { const value = useContext(Experience); if (!value) throw new Error('Experience provider missing'); return value; };
export function FirstVisitProvider({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const synced = useRef<string>();
  const savingCompletion = useRef<string>();
  const startedRevision = useRef(languageRevision);
  const { lang } = useT();
  // Same existing client; narrow generated types may not yet include new column.
  const client = supabase as SupabaseClient;
  const preferences = useQuery({
    queryKey: ['experience-profile', user?.id], enabled: !!user,
    queryFn: async () => {
      const { data, error } = await client.from('profiles').select('lang,onboarding_completed_at').eq('id', user!.id).maybeSingle();
      if (error) throw error;
      return data as Preferences | null;
    }, retry: false,
  });
  const save = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: Partial<Preferences> }) => {
      const { error } = await client.from('profiles').upsert({ id, ...patch }, { onConflict: 'id' });
      if (error) throw error;
    },
    onSuccess: (_, { id }) => { void qc.invalidateQueries({ queryKey: ['experience-profile',id] }); void qc.invalidateQueries({ queryKey:['profile',id] }); },
    onError: () => toast.error(tr('Не вдалося зберегти налаштування акаунта. Повтори пізніше.')),
  });
  useEffect(() => {
    document.documentElement.lang = getLang();
    if (loading || (user && preferences.isPending)) return;
    const identity = user?.id ?? 'guest';
    if (synced.current !== identity) {
      synced.current = identity;
      const choice = preferenceLanguage(preferences.data?.lang, readStoredLang(), languageRevision > startedRevision.current);
      if (choice) setLang(choice, false);
      setOpen(shouldShowIntroduction(introductionCompleted(), !!preferences.data?.onboarding_completed_at, authTransition(location.pathname,location.search,location.hash)));
      setStep(0);
    }
    if (user && !preferences.isError && introductionCompleted() && !preferences.data?.onboarding_completed_at && savingCompletion.current !== identity) {
      savingCompletion.current = identity;
      save.mutate({ id: identity, patch: { onboarding_completed_at: completeIntroduction(), lang: getLang() } });
    }
  }, [loading, user?.id, preferences.isPending, preferences.data, preferences.isError, location.pathname, location.search, location.hash]);
  // If authentication moves to a public page in the same session, show once there.
  useEffect(() => {
    if (loading || (user && preferences.isPending)) return;
    if (authTransition(location.pathname, location.search, location.hash)) { setOpen(false); return; }
    if (shouldShowIntroduction(introductionCompleted(),!!preferences.data?.onboarding_completed_at,false)) setOpen(true);
  }, [location.pathname, loading, user?.id, preferences.isPending, preferences.data?.onboarding_completed_at]);
  function choose(next: Lang) {
    setLang(next);
    if (user) save.mutate({ id:user.id, patch:{lang:next} });
  }
  function finish() {
    const timestamp = completeIntroduction(); setOpen(false);
    if (user) { savingCompletion.current = user.id; save.mutate({ id:user.id, patch:{onboarding_completed_at:timestamp,lang:getLang()} }); }
  }
  const cards = [
    { title:'Ринок під рукою', description:'Ціни, метрики та графіки в одному місці. Побач головне без зайвого пошуку.', icons:[LineChart,Globe,Sparkles], labels:['Ринки','Heatmap','AI-аналітик'] },
    { title:'Твої інструменти', description:'Стеж за портфелем, читай новини та запитуй AI. Для збереження портфеля потрібен акаунт.', icons:[Wallet,Newspaper,Sparkles], labels:['Портфель','Новини','AI-аналітик'] },
    { title:'Більше, ніж ціни', description:'Збирай монетки, відкривай щоденну скриню та піднімайся в рейтингу. Для участі увійди в акаунт.', icons:[Coins,Gift,Trophy], labels:['Монетки','Щоденна скриня','Рейтинг'] },
  ];
  const card = cards[Math.max(0,step-1)];
  return <Experience.Provider value={{open,replay:()=>{setStep(0);setOpen(true);},choose}}>
    {children}
    <Dialog open={open} onOpenChange={value=>{if (!value) finish();}}>
      <DialogContent className="intro-dialog gap-0 border-[var(--line)] bg-[var(--bg-elev)] text-[var(--text)]" onInteractOutside={e=>e.preventDefault()}>
        <div className="flex items-center gap-2 pr-7"><BrandLogo size={30}/><BrandWordmark className="text-lg"/></div>
        <div className="mt-6 text-[10px] uppercase tracking-[.18em] text-[var(--gold)]">{tr('Зрозумій ринок. Знайди свій ритм.')}</div>
        <DialogTitle className="mt-3 display text-2xl leading-tight">{tr(step===0?'Ласкаво просимо до CryptoTime':card.title)}</DialogTitle>
        <DialogDescription className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{tr(step===0?'Обери свою мову':card.description)}</DialogDescription>
        {step===0 ? <div className="my-6 grid grid-cols-2 gap-3">{Object.entries(LANGUAGES).map(([code,name])=><button key={code} lang={code} onClick={()=>choose(code as Lang)} aria-pressed={lang===code} className={`min-h-16 rounded-xl border px-3 py-4 text-sm font-medium transition-colors ${lang===code?'border-[var(--gold)] bg-[var(--gold)]/10 text-[var(--gold)]':'border-[var(--line)] bg-[var(--bg)]'}`}>{name}</button>)}</div> : <div className="my-6 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5">
          {step===1 && <svg viewBox="0 0 280 80" className="mb-5 h-20 w-full" aria-hidden="true"><path d="M0 70L25 62L45 67L70 44L95 49L115 34L140 42L160 21L190 28L215 14L240 20L280 3" fill="none" stroke="var(--gold)" strokeWidth="3"/><path d="M0 79H280" stroke="var(--line)"/></svg>}
          <div className="grid grid-cols-3 gap-3">{card.icons.map((Icon,index)=><div key={index} className="flex flex-col items-center gap-2 text-center"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--gold)]/10 text-[var(--gold)]"><Icon size={24}/></span><span className="text-[11px] text-[var(--text-muted)]">{tr(card.labels[index])}</span></div>)}</div>
        </div>}
        {step>0 && <div className="mb-5 flex justify-center gap-2" aria-label={`${step} / 3`}>{cards.map((_,index)=><span key={index} className={`h-1.5 rounded-full ${step===index+1?'w-7 bg-[var(--gold)]':'w-2 bg-[var(--line)]'}`}/>)}</div>}
        <button onClick={()=>step===3?finish():setStep(step+1)} className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--gold)] px-4 py-3 text-sm font-semibold text-[var(--bg)]">{tr(step===0?'Продовжити':step===3?'Почати':'Далі')}<ArrowRight size={16}/></button>
        <div className="mt-3 flex items-center justify-between">{step>0?<button onClick={()=>setStep(step-1)} className="flex min-h-11 items-center gap-1 text-xs text-[var(--text-muted)]"><ArrowLeft size={14}/>{tr('Назад')}</button>:<span/>}<button onClick={finish} className="min-h-11 text-xs text-[var(--text-muted)]">{tr('Пропустити')}</button></div>
        <p className="mt-3 text-center text-[10px] text-[var(--text-dim)]">{tr("Безкоштовний огляд · без обов'язкової реєстрації")}</p>
      </DialogContent>
    </Dialog>
  </Experience.Provider>;
}
export function LanguageSwitcher() {
  const {lang}=useT(); const {choose}=useExperience();
  return <DropdownMenu><DropdownMenuTrigger asChild><button className="chip min-h-10 gap-1.5" aria-label={tr('Змінити мову')}><Globe size={14}/>{lang.toUpperCase()}</button></DropdownMenuTrigger><DropdownMenuContent align="end" className="border-[var(--line)] bg-[var(--bg-elev)] text-[var(--text)]"><DropdownMenuRadioGroup value={lang} onValueChange={value=>{if(isLang(value)) choose(value);}}>{Object.entries(LANGUAGES).map(([code,name])=><DropdownMenuRadioItem key={code} value={code} lang={code} className="min-h-11 focus:bg-[var(--gold)]/10 focus:text-[var(--gold)]">{name}</DropdownMenuRadioItem>)}</DropdownMenuRadioGroup></DropdownMenuContent></DropdownMenu>;
}
export function ReplayIntroduction() { const {replay}=useExperience(); useT(); return <button onClick={replay} className="surface flex min-h-12 w-full items-center gap-2 p-4 text-left text-sm"><Sparkles size={16} className="text-[var(--gold)]"/>{tr('Переглянути знайомство')}</button>; }
