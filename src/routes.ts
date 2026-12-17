export type AppRoute =
  | '/'
  | '/problema'
  | '/teoria'
  | '/fuentes'
  | '/arbol'
  | '/estrategica'
  | '/poa'
  | '/gobernanza'
  | '/fondos'
  | '/fondos/landing-puente-mensual'
  | '/fondos/landing-c1'
  | '/fondos/landing-unica'
  | '/laboratorio';

export interface RouteMeta {
  path: AppRoute;
  label: string;
  shortLabel: string;
  group?: 'A' | 'B';
  moduleId?: 'm1' | 'm2' | 'm3' | 'm4';
}

export const APP_ROUTES: RouteMeta[] = [
  { path: '/', label: 'Portada', shortLabel: 'Portada' },
  { path: '/problema', label: '1 · Identificar el problema', shortLabel: '1. El problema', group: 'A' },
  { path: '/teoria', label: '2 · Teoría del cambio', shortLabel: '2. Teoría del cambio', group: 'A' },
  { path: '/fuentes', label: '3 · Índice de fuentes', shortLabel: '3. Fuentes', group: 'A' },
  { path: '/arbol', label: '1 · Árbol de problemas y soluciones', shortLabel: '1. Árbol', group: 'B', moduleId: 'm1' },
  { path: '/estrategica', label: '2 · Planeación estratégica', shortLabel: '2. Estratégica', group: 'B', moduleId: 'm2' },
  { path: '/poa', label: '3 · Planeación operativa anual', shortLabel: '3. POA', group: 'B', moduleId: 'm3' },
  { path: '/gobernanza', label: '4 · Gobernanza', shortLabel: '4. Gobernanza', group: 'B', moduleId: 'm4' },
  { path: '/fondos', label: '5 · Procuración de fondos', shortLabel: '5. Fondos', group: 'B' },
  { path: '/laboratorio', label: 'Laboratorio de estrés', shortLabel: 'Laboratorio' },
];

export function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const landingRoutes: AppRoute[] = ['/fondos/landing-puente-mensual', '/fondos/landing-c1', '/fondos/landing-unica'];
  if (landingRoutes.includes(clean as AppRoute)) return clean as AppRoute;
  const match = APP_ROUTES.find((r) => r.path === clean);
  return match ? match.path : '/';
}
