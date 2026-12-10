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

  const handleLinkClick = (e: React.MouseEvent, path: AppRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="font-display font-bold text-base sm:text-lg tracking-tight text-[#0D2B4E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2B4E]"
          >
            ALERTA PUENTE
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a href={portadaRoute.path} onClick={(e) => handleLinkClick(e, portadaRoute.path)} aria-current={currentRoute === portadaRoute.path ? 'page' : undefined} className={currentRoute === portadaRoute.path ? 'text-[#0D2B4E] font-bold underline underline-offset-4 decoration-red-600 decoration-2' : 'hover:text-[#0D2B4E]'}>{portadaRoute.shortLabel}</a>
            <span className="hidden xl:inline text-[10px] font-bold uppercase tracking-wider text-slate-400 border-l border-slate-200 pl-4">Del problema a la solución</span>
            {groupA.map((route) => { const active = currentRoute === route.path; return (
              <a key={route.path} href={route.path} onClick={(e) => handleLinkClick(e, route.path)} aria-current={active ? 'page' : undefined} className={active ? 'text-[#0D2B4E] font-bold underline underline-offset-4 decoration-red-600 decoration-2' : 'hover:text-[#0D2B4E]'}>{route.shortLabel}</a>
            ); })}
            <span className="hidden xl:inline text-[10px] font-bold uppercase tracking-wider text-slate-400 border-l border-slate-200 pl-4">Soluciones, planeación y gobernanza</span>
            {groupB.map((route) => { const active = currentRoute === route.path; return (
              <a key={route.path} href={route.path} onClick={(e) => handleLinkClick(e, route.path)} aria-current={active ? 'page' : undefined} className={active ? 'text-[#0D2B4E] font-bold underline underline-offset-4 decoration-red-600 decoration-2' : 'hover:text-[#0D2B4E]'}>{route.shortLabel}</a>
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
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2B4E] ${
                currentRoute === '/laboratorio'
                  ? 'bg-[#B8332A] text-white'
                  : 'bg-[#0D2B4E] text-white hover:bg-[#143D6B]'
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
              className="lg:hidden p-2 text-slate-700 hover:text-[#0D2B4E] border border-slate-200 rounded-[4px] focus-visible:outline-2 focus-visible:outline-[#0D2B4E]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Permanent unboxed indicator strip */}
        <div className="bg-[#0D2B4E] text-slate-100 border-t border-[#173B66]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1 flex items-center justify-between gap-4 text-[11px] sm:text-xs font-mono tabular-nums overflow-x-auto">
            <span className="whitespace-nowrap">
              Fase de diseño <span aria-hidden="true">·</span> $0 MXN recibido{' '}
              <span aria-hidden="true">·</span> Resiliencia 29/100
            </span>
            <span className="hidden md:inline text-slate-300 whitespace-nowrap">
              Sin línea base operativa · Propuesta académica 2026
            </span>
          </div>
        </div>

        {/* Mobile collapsible drawer */}
        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Menú móvil"
            className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-1"
          >
            <a href={portadaRoute.path} onClick={(e) => handleLinkClick(e, portadaRoute.path)} aria-current={currentRoute === portadaRoute.path ? 'page' : undefined} className={currentRoute === portadaRoute.path ? 'block px-3 py-2.5 text-sm rounded-[4px] bg-[#E8F0F7] text-[#0D2B4E] font-semibold' : 'block px-3 py-2.5 text-sm rounded-[4px] text-slate-700 hover:bg-slate-100'}>{portadaRoute.label}</a>
            <p className="px-3 pt-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Del problema a la solución</p>
            {groupA.map((route) => { const active = currentRoute === route.path; return (<a key={route.path} href={route.path} onClick={(e) => handleLinkClick(e, route.path)} aria-current={active ? 'page' : undefined} className={active ? 'block px-3 py-2.5 text-sm rounded-[4px] bg-[#E8F0F7] text-[#0D2B4E] font-semibold' : 'block px-3 py-2.5 text-sm rounded-[4px] text-slate-700 hover:bg-slate-100'}>{route.label}</a>); })}
            <p className="px-3 pt-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Soluciones, planeación y gobernanza</p>
            {groupB.map((route) => { const active = currentRoute === route.path; return (<a key={route.path} href={route.path} onClick={(e) => handleLinkClick(e, route.path)} aria-current={active ? 'page' : undefined} className={active ? 'block px-3 py-2.5 text-sm rounded-[4px] bg-[#E8F0F7] text-[#0D2B4E] font-semibold' : 'block px-3 py-2.5 text-sm rounded-[4px] text-slate-700 hover:bg-slate-100'}>{route.label}</a>); })}
          </nav>
        )}
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-600">
          <div className="space-y-1">
            <p className="font-medium text-slate-800">{PROJECT_META.authors}</p>
            <p>{PROJECT_META.footnote}</p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="/fuentes"
              onClick={(e) => handleLinkClick(e, '/fuentes')}
              className="text-[#0D2B4E] hover:underline font-medium whitespace-nowrap"
            >
              Fuentes Oxford y 9 condiciones
            </a>
            <a
              href="/laboratorio"
              onClick={(e) => handleLinkClick(e, '/laboratorio')}
              className="text-[#B8332A] hover:underline font-medium whitespace-nowrap"
            >
              Laboratorio de estrés
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
