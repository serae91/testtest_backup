# Nexus AI Platform – React UI

Ein Portfolio-Dashboard als React-, TypeScript-, Vite- und Tailwind-Projekt mit shadcn/ui-kompatibler Komponentenstruktur.

## Start

```bash
npm install
npm run dev
```

Vite zeigt anschließend die lokale URL (standardmäßig http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Enthalten

- Responsive Dark-Dashboard mit Sidebar
- Overview mit KPI-Karten, Recharts-Usage-Chart, System Health und Request-Tabelle
- AI Playground mit interaktivem Chat-UI (aktuell Demo-Antworten)
- Navigationsseiten als vorbereitete Scaffolds für Models, Requests, MCP, Identity, Observability und Settings
- Tailwind CSS und shadcn/ui-kompatible UI-Bausteine (`Button`, `Card`, `Badge`)
- `components.json` für shadcn/ui CLI

## shadcn/ui erweitern

Das Projekt enthält eine shadcn/ui-Konfiguration und Komponenten im Stil des `new-york`-Presets. Weitere Komponenten kannst du mit der shadcn CLI ergänzen, nachdem du die CLI gemäß aktueller Dokumentation eingerichtet hast.

## Backend verbinden

Der Chat ist derzeit bewusst ein UI-Prototyp und sendet keine echten LLM-Anfragen. Für die Spring-AI-Anbindung:
1. Lege eine Backend-URL in einer `.env` als `VITE_API_BASE_URL` fest.
2. Ersetze in `src/App.tsx` in `Playground` die Demo-Antwort durch einen `fetch`-Aufruf an deinen Spring-Boot-Endpunkt.
3. Ergänze CORS oder einen Vite-Proxy im Backend-/Frontend-Setup.
4. Entferne Demo-KPIs und ersetze sie durch echte API-Daten.

## Hinweis

Die angezeigten Kennzahlen, Provider- und Health-Status sind Beispieldaten, keine Live-Telemetrie.
