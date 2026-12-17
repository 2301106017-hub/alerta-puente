import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { APP_ROUTES, AppRoute } from '../routes';
import { PROJECT_META } from '../data/alertaPuente';

interface AppShellProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hashOrQuery?: string) => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  currentRoute,
  onNavigate,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = APP_ROUTES.filter((r) => r.path !== '/laboratorio');
  const groupA = APP_ROUTES.filter((r) => r.group === 'A');
  const groupB = APP_ROUTES.filter((r) => r.group === 'B');
  const portadaRoute = APP_ROUTES[0];

  const navLinkClass = (active: boolean) =>
    `rounded-full px-2.5 xl:px-3 py-1.5 whitespace-nowrap transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B6B] ${
      active
        ? 'bg-gradient-to-r from-[#0D2B4E] to-[#006B6B] text-white font-bold shadow-md shadow-[#0D2B4E]/25'
        : 'hover:bg-[#006B6B]/10 hover:text-[#0D2B4E]'
    }`;

  const mobileLinkClass = (active: boolean) =>
    active
      ? 'block px-3 py-2.5 text-sm rounded-xl bg-gradient-to-r from-[#0D2B4E] to-[#006B6B] text-white font-semibold shadow-sm'
      : 'block px-3 py-2.5 text-sm rounded-xl text-slate-700 hover:bg-[#006B6B]/10 hover:text-[#0D2B4E] transition-colors';

  const handleLinkClick = (e: React.MouseEvent, path: AppRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col text-[#0F172A]">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm shadow-slate-900/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="group inline-flex items-center gap-2.5 font-display font-bold text-base sm:text-lg tracking-tight text-[#0D2B4E] whitespace-nowrap shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006B6B]"
          >
            <span aria-hidden="true" className="h-7 w-1.5 rounded-full bg-gradient-to-b from-[#D99B26] via-[#E8C87A] to-[#006B6B] shadow-sm transition duration-300 group-hover:scale-y-110" />
            <span>
              ALERTA <span className="text-[#006B6B]">PUENTE</span>
            </span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 text-[13px] xl:text-sm font-medium text-slate-600"
          >
            <a href={portadaRoute.path} onClick={(e) => handleLinkClick(e, portadaRoute.path)} aria-current={currentRoute === portadaRoute.path ? 'page' : undefined} className={navLinkClass(currentRoute === portadaRoute.path)}>{portadaRoute.shortLabel}</a>
            <span className="hidden xl:inline text-[10px] font-bold uppercase tracking-wider text-slate-400 border-l border-slate-200 pl-3 ml-1">Del problema a la solución</span>
            {groupA.map((route) => { const active = currentRoute === route.path; return (
              <a key={route.path} href={route.path} onClick={(e) => handleLinkClick(e, route.path)} aria-current={active ? 'page' : undefined} className={navLinkClass(active)}>{route.shortLabel}</a>
            ); })}
            <span className="hidden xl:inline text-[10px] font-bold uppercase tracking-wider text-slate-400 border-l border-slate-200 pl-3 ml-1">Soluciones, planeación y gobernanza</span>
            {groupB.map((route) => { const active = currentRoute === route.path; return (
              <a key={route.path} href={route.path} onClick={(e) => handleLinkClick(e, route.path)} aria-current={active ? 'page' : undefined} className={navLinkClass(active)}>{route.shortLabel}</a>
            ); })}
          </nav>

          {/* Zone 3: 1 primary CTA + mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('/laboratorio');
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full whitespace-nowrap shrink-0 cursor-pointer shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B6B] ${
                currentRoute === '/laboratorio'
                  ? 'bg-gradient-to-r from-[#94231B] to-[#B8332A] text-white shadow-[#B8332A]/30'
                  : 'bg-gradient-to-r from-[#0D2B4E] to-[#006B6B] text-white shadow-[#0D2B4E]/25 hover:brightness-110'
              }`}
            >
              Laboratorio de estrés
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="lg:hidden p-2 text-slate-700 hover:text-[#0D2B4E] hover:bg-[#006B6B]/10 border border-slate-200 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[#006B6B]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Permanent unboxed indicator strip */}
        <div className="bg-gradient-to-r from-[#081F3A] via-[#0D2B4E] to-[#006B6B] text-slate-100 border-t border-[#0A3558]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 sm:py-1 flex items-center justify-center sm:justify-between gap-4 text-[11px] sm:text-xs font-mono tabular-nums">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-center sm:text-left sm:flex-nowrap sm:whitespace-nowrap">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#E8C87A] shadow-[0_0_8px_rgba(232,200,122,0.9)]" />
              <span className="whitespace-nowrap">Mecanismo de articulación transfronteriza</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="whitespace-nowrap">2026–2028 · $7,277,400 MXN confirmado</span>
            </span>
            <span className="hidden md:inline text-teal-50/85 whitespace-nowrap">
              México · Guatemala · Honduras · El Salvador · Panamá
            </span>
          </div>
        </div>

        {/* Mobile collapsible drawer */}
        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Menú móvil"
            className="lg:hidden bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 space-y-1 shadow-lg shadow-slate-900/5"
          >
            <a href={portadaRoute.path} onClick={(e) => handleLinkClick(e, portadaRoute.path)} aria-current={currentRoute === portadaRoute.path ? 'page' : undefined} className={mobileLinkClass(currentRoute === portadaRoute.path)}>{portadaRoute.label}</a>
            <p className="px-3 pt-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Del problema a la solución</p>
            {groupA.map((route) => { const active = currentRoute === route.path; return (<a key={route.path} href={route.path} onClick={(e) => handleLinkClick(e, route.path)} aria-current={active ? 'page' : undefined} className={mobileLinkClass(active)}>{route.label}</a>); })}
            <p className="px-3 pt-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Soluciones, planeación y gobernanza</p>
            {groupB.map((route) => { const active = currentRoute === route.path; return (<a key={route.path} href={route.path} onClick={(e) => handleLinkClick(e, route.path)} aria-current={active ? 'page' : undefined} className={mobileLinkClass(active)}>{route.label}</a>); })}
          </nav>
        )}
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>

      <footer className="relative mt-12 border-t border-slate-200/90 bg-gradient-to-b from-white to-[#EEF4FA]">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#D99B26] via-[#006B6B] to-[#0D2B4E]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-600">
          <div className="space-y-1">
            <p className="font-medium text-slate-800">{PROJECT_META.authors}</p>
            <p>{PROJECT_META.footnote}</p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="/fuentes"
              onClick={(e) => handleLinkClick(e, '/fuentes')}
              className="rounded-full px-3 py-1.5 text-[#0D2B4E] font-medium whitespace-nowrap transition-colors hover:bg-[#006B6B]/10 focus-visible:outline-2 focus-visible:outline-[#006B6B]"
            >
              Fuentes Oxford y 9 condiciones
            </a>
            <a
              href="/laboratorio"
              onClick={(e) => handleLinkClick(e, '/laboratorio')}
              className="rounded-full px-3 py-1.5 text-[#B8332A] font-medium whitespace-nowrap transition-colors hover:bg-[#B8332A]/10 focus-visible:outline-2 focus-visible:outline-[#B8332A]"
            >
              Laboratorio de estrés
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
