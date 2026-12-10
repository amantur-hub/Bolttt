import { Link, useNavigate } from 'react-router-dom';
import { QrCode, ArrowRight, Zap } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { routes } from '@/data/routes';
import { KoshkarMuyuz, OrnamentBorder, OrnamentDivider, Tumar, Tunduk, tumarStripTile } from '@/components/ornaments';
import type { TKey } from '@/i18n';

const themeMotifs = {
  adv1: 'tumar',
  adv2: 'koshkar',
  adv3: 'tunduk',
} as const;

const DEMO_PRESETS: { routeId: string; hours: number; people: number; budget: number; label: { ky: string; ru: string } }[] = [
  {
    routeId: 'skazka-canyon',
    hours: 6,
    people: 2,
    budget: 15000,
    label: { ky: 'Каньон «Сказка» · 1 күн · Стандарт', ru: 'Каньон «Сказка» · 1 день · Стандарт' },
  },
  {
    routeId: 'dzhety-oguz',
    hours: 48,
    people: 2,
    budget: 30000,
    label: { ky: 'Джеты-Огуз · 2 күн · Этно жана боз үй', ru: 'Джеты-Огуз · 2 дня · Этно и юрты' },
  },
  {
    routeId: 'son-kul',
    hours: 48,
    people: 2,
    budget: 40000,
    label: { ky: 'Сон-Көл · 2 күн · Трекинг жана аттар', ru: 'Сон-Куль · 2 дня · Трекинг и лошади' },
  },
];

export default function Landing() {
  const { t, lang, setWizard } = useApp();
  const navigate = useNavigate();

  const advantages: { title: TKey; text: TKey; motif: 'tumar' | 'koshkar' | 'tunduk' }[] = [
    { title: 'adv.1.title', text: 'adv.1.text', motif: themeMotifs.adv1 },
    { title: 'adv.2.title', text: 'adv.2.text', motif: themeMotifs.adv2 },
    { title: 'adv.3.title', text: 'adv.3.text', motif: themeMotifs.adv3 },
  ];

  const themes = ['ethno', 'photo', 'history', 'trek'] as const;

  const motifEl = (m: 'tumar' | 'koshkar' | 'tunduk') =>
    m === 'tumar' ? <Tumar size={24} /> : m === 'koshkar' ? <KoshkarMuyuz size={24} /> : <Tunduk size={24} />;

  return (
    <div className="animate-fade-up">
      <section className="relative overflow-hidden rounded-3xl px-5 py-12 text-center ring-1 ring-brand-navy/10" style={{ backgroundColor: 'var(--cream)' }}>
        {/* subtle ornament strip along the top edge */}
        <div className="pointer-events-none absolute inset-x-0 top-0 opacity-[0.12]" aria-hidden="true">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: tumarStripTile('rgba(27,42,65,0.5)'),
              backgroundRepeat: 'repeat-x',
              backgroundSize: '96px 32px',
            }}
          />
        </div>
        <OrnamentBorder height={12} color="var(--red)" className="absolute inset-x-0 top-0" />
        <div className="relative mx-auto max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-navy/5 px-4 py-1.5 text-xs font-semibold text-brand-navy ring-1 ring-brand-navy/10">
            <QrCode size={14} aria-hidden /> {t('app.heroBadge')}
          </span>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-brand-navy sm:text-4xl">
            {t('app.tagline')}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-brand-navy/70 sm:text-base">{t('app.heroSub')}</p>
          <OrnamentDivider className="my-5" />
          <Link to="/wizard" className="btn-primary w-full sm:w-auto sm:px-10">
            {t('cta.start')} <ArrowRight size={18} aria-hidden />
          </Link>
          <div className="mt-6">
            <p className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-navy/50">
              <Zap size={13} aria-hidden className="text-brand-gold" /> {lang === 'ky' ? 'Демо үчүн тез сценарийлер (бир басуу)' : 'Быстрые сценарии для демо (в 1 клик)'}
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {DEMO_PRESETS.map((p) => (
                <button
                  key={p.routeId}
                  type="button"
                  onClick={() => {
                    setWizard({ theme: null, hours: p.hours, people: p.people, budget: p.budget });
                    navigate(`/route/${p.routeId}`);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border-2 border-brand-navy/15 bg-white px-3 text-xs font-semibold text-brand-navy transition-all duration-200 hover:border-brand-red/40 hover:text-brand-red active:scale-[0.98]"
                >
                  {p.label[lang]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        {advantages.map(({ title, text, motif }) => (
          <div key={title} className="card relative overflow-hidden p-5 hover:shadow-md">
            <div className="absolute right-3 top-3 opacity-20" aria-hidden="true">
              <KoshkarMuyuz size={36} color="var(--red)" className="rotate-90" />
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl text-brand-red" style={{ backgroundColor: 'rgba(200,16,46,0.1)' }}>
              {motifEl(motif)}
            </span>
            <h2 className="mt-3 text-base font-semibold text-brand-navy">{t(title)}</h2>
            <p className="mt-1 text-sm leading-relaxed text-brand-navy/70">{t(text)}</p>
          </div>
        ))}
      </section>

      <section className="mt-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {themes.map((th) => {
            const count = routes.filter((r) => r.theme === th).length;
            return (
              <div key={th} className="card flex items-center gap-3 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-gold/20 text-brand-navy">
                  {th === 'photo' ? <Tunduk size={26} /> : th === 'history' ? <Tumar size={26} /> : <KoshkarMuyuz size={26} />}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-brand-navy">{t(`theme.${th}` as TKey)}</p>
                  <p className="text-xs text-brand-navy/60">{count} {lang === 'ky' ? 'маршрут' : 'маршрута'}</p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-center text-sm font-medium text-brand-navy/60">
          {routes.length} {t('stats.routes')} · 4 {t('stats.themes')}
        </p>
      </section>
    </div>
  );
}
