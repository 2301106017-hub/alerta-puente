import { useCallback, useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { normalizeRoute, type AppRoute } from './routes';
import { HomePage } from './pages/HomePage';
import { ProblemaPage } from './pages/ProblemaPage';
import { TeoriaPage } from './pages/TeoriaPage';
import { ArbolPage } from './modules/arbol/ArbolPage';
import { EstrategicaPage } from './modules/estrategica/EstrategicaPage';
import { PoaPage } from './modules/poa/PoaPage';
import { GobernanzaPage } from './modules/gobernanza/GobernanzaPage';
import { FondosPage, LandingPuenteMensualPage, LandingC1Page, LandingUnicaPage } from './pages/FondosPage';
import { StressLabPage } from './pages/StressLabPage';
import { SourcesPage } from './pages/SourcesPage';

export default function App() {
const [route, setRoute] = useState<AppRoute>(() => normalizeRoute(window.location.pathname));
const [highlightedSourceId, setHighlightedSourceId] = useState<number | null>(null);
useEffect(() => {
const onPopState = () => {
setRoute(normalizeRoute(window.location.pathname));
setHighlightedSourceId(null);
};
window.addEventListener('popstate', onPopState);
return () => window.removeEventListener('popstate', onPopState);
}, []);
const handleNavigate = useCallback((targetRoute: AppRoute, hashOrQuery?: string) => {
let nextUrl: string = targetRoute;
let nextSourceId: number | null = null;
if (hashOrQuery) {
if (hashOrQuery.startsWith('?')) {
nextUrl = `${targetRoute}${hashOrQuery}`;
} else if (hashOrQuery.startsWith('fuente-')) {
nextUrl = `${targetRoute}#${hashOrQuery}`;
nextSourceId = Number(hashOrQuery.replace('fuente-', ''));
} else {
nextUrl = `${targetRoute}#${hashOrQuery}`;
}
}
window.history.pushState({}, '', nextUrl);
setRoute(targetRoute);
setHighlightedSourceId(nextSourceId);
if (!nextSourceId) {
window.scrollTo({ top: 0, behavior: 'smooth' });
}
}, []);
return (
<AppShell currentRoute={route} onNavigate={handleNavigate}>
{route === '/' && <HomePage onNavigate={handleNavigate} />}
{route === '/problema' && <ProblemaPage onNavigate={handleNavigate} />}
{route === '/teoria' && <TeoriaPage onNavigate={handleNavigate} />}
{route === '/fuentes' && (<SourcesPage onNavigate={handleNavigate} highlightedSourceId={highlightedSourceId} />)}
{route === '/arbol' && <ArbolPage onNavigate={handleNavigate} />}
{route === '/estrategica' && <EstrategicaPage onNavigate={handleNavigate} />}
{route === '/poa' && <PoaPage onNavigate={handleNavigate} />}
{route === '/gobernanza' && <GobernanzaPage onNavigate={handleNavigate} />}
{route === '/fondos' && <FondosPage onNavigate={handleNavigate} />}
{route === '/fondos/landing-puente-mensual' && <LandingPuenteMensualPage onNavigate={handleNavigate} />}
{route === '/fondos/landing-c1' && <LandingC1Page onNavigate={handleNavigate} />}
{route === '/fondos/landing-unica' && <LandingUnicaPage onNavigate={handleNavigate} />}
{route === '/laboratorio' && <StressLabPage onNavigate={handleNavigate} />}
</AppShell>
);
}
