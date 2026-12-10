import { useState } from 'react';
import { Camera } from 'lucide-react';
import { themeGradient } from '@/data/pricing';
import type { RouteItem } from '@/data/routes';
import type { Lang } from '@/i18n';

interface RoutePhotoProps {
  route: RouteItem;
  lang: Lang;
  className?: string;
}

// Route cover photo. If the image fails to load (offline, CDN blocked),
// renders a gradient card with the location name instead of a broken icon.
export default function RoutePhoto({ route, lang, className = '' }: RoutePhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={route.photoAlt[lang]}
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${themeGradient[route.theme]} ${className}`}
      >
        <div className="absolute inset-0 bg-brand-navy/25" aria-hidden="true" />
        <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
          <Camera size={26} aria-hidden className="text-white/80" />
          <span className="text-sm font-bold text-white drop-shadow-sm">{route.name[lang]}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-brand-navy/10 ${className}`}>
      <img
        src={route.photo}
        alt={route.photoAlt[lang]}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300"
      />
    </div>
  );
}
