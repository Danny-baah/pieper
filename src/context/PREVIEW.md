# Live-Preview — Integration vom Dashboard aus

Die Pieper-Site lauscht im Preview-Modus auf `postMessage`-Events und aktualisiert
den Content live, ohne Reload.

## Preview-Fenster öffnen (vom Dashboard)

```js
const previewUrl = 'https://pieper-black.vercel.app/?preview=1';
const previewWin = window.open(previewUrl, 'pieper-preview');
```

Die geöffnete Seite zeigt unten links ein rotes Badge **„VORSCHAU-MODUS · Live-Updates aktiv"**,
damit der Editor sofort sieht, dass er im Preview arbeitet.

## Content-Update senden

Nach jedem Edit (oder on-save im Dashboard) schickt das Dashboard den aktuellen
`content`-Baum:

```js
previewWin.postMessage(
  { type: 'pieper-content-update', content: /* kompletter content-Baum */ },
  '*'  // oder, sicherer: die exakte Pieper-Origin
);
```

Die Site wendet die Werte sofort an und flashed den Body kurz (CSS-Klasse
`pieper-preview-flash`) als visuelles Feedback.

## Ready-Signal vom Preview

Sobald die Site bereit ist Updates zu empfangen, sendet sie proaktiv zurück:

```js
{ type: 'pieper-preview-ready', timestamp: 1234567890 }
```

Das Dashboard kann daran erkennen, dass das Fenster verbindungsbereit ist (z.B.
den „Vorschau öffnen"-Button zu „Vorschau verbunden" umschalten).

## Preview-Modus abschalten

Einfach die Site ohne `?preview=1` öffnen → der Listener läuft nicht, kein Badge,
keine `postMessage`-Verarbeitung.

## Message-Shape

```ts
type DashboardToPreview =
  | { type: 'pieper-content-update'; content: ContentTree }

type PreviewToDashboard =
  | { type: 'pieper-preview-ready'; timestamp: number }
```

`ContentTree` = exakt dieselbe Struktur wie `src/data/content.json`.
