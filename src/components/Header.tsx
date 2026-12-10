import { Link } from 'react-router-dom';
import { Mountain } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { OrnamentBorder } from './ornaments';

export default function Header() {
  const { lang, setLang } = useApp();
  return (
    <header className="sticky top-0 z-30 bg-brand-cream/95 backdrop-blur">
      <div className="border-b border-brand-navy/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2" aria-label="SAYAKAT">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl text-white" style={{ backgroundColor: 'var(--red)' }}>
              <Mountain size={18} aria-hidden />
            </span>
            <span className="text-lg font-bold tracking-wide text-brand-navy">SAYAKAT</span>
          </Link>
          <div
            className="flex overflow-hidden rounded-lg border-2 border-brand-navy/15 text-xs font-semibold"
            role="group"
            aria-label="Language switch"
          >
            {(['ky', 'ru'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`min-h-[36px] px-3 transition-colors ${
                  lang === l ? 'text-white' : 'bg-white text-brand-navy hover:bg-brand-navy/5'
                }`}
                style={lang === l ? { backgroundColor: 'var(--red)' } : undefined}
              >
                {l === 'ky' ? 'КЫР' : 'РУС'}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div style={{ backgroundColor: 'var(--red)' }} className="h-8">
        <OrnamentBorder height={32} />
      </div>
    </header>
  );
}
