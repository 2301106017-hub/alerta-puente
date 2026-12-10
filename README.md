# ALERTA PUENTE · Dashboard interactivo y Laboratorio de estrés

Aplicación web estática (SPA) que presenta el informe **«Del problema a la solución: árbol de soluciones, planeación estratégica, planeación operativa anual y gobernanza»** de **ALERTA PUENTE**, con un motor declarativo de pruebas de estrés sobre cada una de sus cuatro partes.

> **Aviso de fidelidad:** ALERTA PUENTE se encuentra en **fase de diseño**. No cuenta con personal contratado, convenios firmados, casos atendidos ni resultados históricos. Todas las cifras, propuestas y supuestos de estrés están etiquetados explícitamente según su estado documental (`Base documental`, `Propuesta`, `Pendiente de validación`, `Supuesto de estrés`).

---

## 1. Cómo ejecutar en local

Requiere Node.js 20 o superior (ver `.nvmrc`).

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (puerto 3000)
npm run dev

# Verificar tipos TypeScript
npm run lint

# Compilar para producción (genera dist/)
npm run build

# Previsualizar el build estático en local
npm run preview
```

---

## 2. Cómo desplegar en Cloudflare Pages

La aplicación es 100% estática (sin backend, sin base de datos y sin variables secretas).

### Ruta A · Conectar repositorio desde el panel de Cloudflare

1. En **Cloudflare Dashboard → Workers & Pages → Create → Pages**, conecta tu repositorio de GitHub.
2. Configura los parámetros de compilación exactamente así:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable:** `NODE_VERSION` = `20`
3. El archivo `public/_redirects` (`/* /index.html 200`) asegura que todas las rutas internas (`/arbol`, `/estrategica`, `/poa`, `/gobernanza`, `/laboratorio`, `/fuentes`) funcionen al recargar.

### Ruta B · Publicación directa con Wrangler

```bash
npm run build
npx wrangler pages deploy dist --project-name alerta-puente
```

El archivo `wrangler.toml` ya define `name = "alerta-puente"`, `compatibility_date = "2025-01-01"` y `pages_build_output_dir = "dist"`.

---

## 3. Arquitectura del proyecto

- `src/data/alertaPuente.ts`: fuente única de verdad con todas las cifras, tablas, textos, fuentes en formato Oxford y etiquetas de estado.
- `src/stress/`: motor de simulación puro (`engine.ts`), definiciones (`types.ts`), registro declarativo (`registry.ts`) y controles genéricos (`components/`).
- `src/modules/`: vistas independientes cargadas bajo demanda (*lazy loading*):
  - `arbol/` (Módulo 1 · Árbol de soluciones)
  - `estrategica/` (Módulo 2 · Planeación estratégica)
  - `poa/` (Módulo 3 · Planeación operativa anual y MEAL)
  - `gobernanza/` (Módulo 4 · Gobernanza, riesgos y continuidad)
- `src/pages/`: `HomePage.tsx` (Portada / Resumen ejecutivo), `StressLabPage.tsx` (Laboratorio de estrés) y `SourcesPage.tsx` (Fuentes Oxford y 9 condiciones antes de operar).
- `src/components/`: navegación, sistema de etiquetas de estado, superíndices enlazados a fuentes y componentes gráficos compartidos.

---

## 4. Cómo agregar un módulo nuevo o un escenario de estrés (4 pasos)

El dashboard está desacoplado: ningún módulo importa el contenido de otro; todos leen de `src/data/` y se comunican únicamente a través del registro de estrés.

### Agregar un módulo nuevo

1. **Crea su carpeta de vista:** agrega `src/modules/<nuevo_modulo>/<NuevoModuloPage>.tsx` con su contenido y el botón de enlace al Laboratorio (`onNavigate('/laboratorio?modulo=<id>')`).
2. **Registra sus datos:** añade la sección tipada correspondiente en `src/data/alertaPuente.ts` con su `StatusTag` (`Base documental`, `Propuesta`, `Pendiente de validación` o `Supuesto de estrés`) y sus números de fuente (`sources: [1]`).
3. **Registra sus variables y escenarios de estrés:** en `src/stress/registry.ts`, añade un nuevo objeto `StressModule` al arreglo `STRESS_MODULES` (con `id`, `title`, `variables`) y añade sus escenarios en `STRESS_SCENARIOS` o reglas de impacto en `src/stress/engine.ts`.
4. **Agrega la ruta en la navegación:** registra la ruta diferida (`React.lazy`) y la pestaña correspondiente en `src/routes.ts` y `src/App.tsx`.

### Agregar solo un escenario de estrés nuevo

Añade un objeto `StressScenario` al arreglo `STRESS_SCENARIOS` en `src/stress/registry.ts` especificando `id`, `title`, `subtitle`, `moduleIds`, `initialState` y `timeline` (opcional). El Laboratorio de estrés lo renderizará automáticamente con el mismo motor y formato de resultados.
