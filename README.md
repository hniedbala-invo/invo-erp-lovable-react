# INVO ERP — Landing (React, Lovable-ready)

Konwersja oryginalnego **Nuxt 4 + Vue 3 + shadcn-vue + Tailwind v4** na stack **w pełni zgodny ze specyfikacją Lovable**, design 1:1.

## Stack (zgodny ze spec Lovable)

- **Vite 5 + React 18 + TypeScript 5**
- **Tailwind CSS v3** (`v3.4.x`) + `tailwindcss-animate` — NIE v4
- **shadcn/ui na Radix UI** — wszystkie prymitywy w `src/components/ui/`
- **React Router v6** (`react-router-dom`) — `BrowserRouter` w `App.tsx`, catch-all `*` → `NotFound`
- **@tanstack/react-query v5**
- **react-hook-form + zod** (formularz na `/system`)
- `@vitejs/plugin-react-swc`, port dev **8080**, alias `@` → `./src`

## Design system — HSL tokeny

- Wszystkie kolory przeliczone z oryginalnego OKLCH/hex na **HSL** i zdefiniowane jako CSS variables w `src/index.css` (`--background`, `--primary`, `--brand`, …). Każda zmienna ma komentarz z oryginalnym hexem dla traceability.
- `tailwind.config.ts` mapuje tokeny przez `hsl(var(--…))`.
- Komponenty używają **semantycznych tokenów** (`bg-background`, `text-foreground`, `bg-brand`, `border-border-light`) — bez `bg-white`/`#hex`.
- Dark mode: strategia `class`.
- Gradienty zachowane jako CSS variables (`--gradient-brand`, …) o wartościach 1:1 z oryginałem.
- Skala typografii (`text-display-*`, `text-body-*`, `text-kpi-*`), cienie (`shadow-cta-*`, `drop-shadow-card-*`), radii (`rounded-cta/card/section`), kontenery (`max-w-landing`, …) i niestandardowy spacing przeniesione do `tailwind.config.ts`.

## Uruchomienie

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # produkcyjny build → dist/  (przechodzi czysto)
npm run preview
```

Sanity check przeszedł: `npm install && npm run build` bez błędów, `tsc --noEmit` bez błędów typów.

## Strony (trasy)

| Trasa | Plik | Opis |
|---|---|---|
| `/` | `src/pages/LandingPage.tsx` | Landing — 14 sekcji 1:1 |
| `/system` | `src/pages/SystemPage.tsx` | Katalog Design Systemu (gate hasłem) |
| `/platform/data-platform` | `src/pages/DataPlatformPage.tsx` | Data Platform — 6 sekcji |
| `*` | `src/pages/NotFound.tsx` | 404 catch-all |

> `/system` chroniona hasłem — SHA-256 gate (identyczny hash jak w oryginale), stan w `sessionStorage`.

## Struktura (zgodna ze spec)

```
/
├── index.html                  (root)
├── vite.config.ts              (@ alias, port 8080, react-swc)
├── tailwind.config.ts          (.ts, tokeny via hsl(var(--…)))
├── postcss.config.js
├── tsconfig.json + tsconfig.app.json + tsconfig.node.json
├── components.json             (shadcn config)
├── eslint.config.js            (flat)
├── public/                     (images/, fonts/)
└── src/
    ├── main.tsx · App.tsx · index.css · vite-env.d.ts
    ├── assets/svg/             (importowane: ?raw / ?url)
    ├── components/
    │   ├── ui/                 (24 prymitywy shadcn/Radix + icon-button)
    │   ├── atoms.tsx · molecules.tsx · tabs-organisms.tsx
    │   ├── AppHeader.tsx · AppFooter.tsx · SystemGate.tsx
    ├── pages/                  (Landing · System · DataPlatform · NotFound)
    ├── sections/               (14 landing + data-platform/)
    ├── hooks/use-gsap.ts       (6 portów composables → hooki)
    ├── i18n/                   (en.json + t()/tRaw())
    └── lib/utils.ts            (cn)
```

## shadcn/ui — prymitywy (Radix)

`button`, `badge`, `card`, `input`, `textarea`, `label`, `switch`, `checkbox`, `radio-group`, `separator`, `skeleton`, `avatar`, `alert`, `tooltip`, `tabs`, `dialog`, `sheet`, `popover`, `select`, `dropdown-menu`, `accordion`, `carousel` (embla), `sonner`, `icon-button`.

`Button` zachowuje warianty INVO (primary/secondary/ghost/link + rozmiary cta) przez CVA + Radix `Slot` (`asChild`). `Tabs` (Radix) emituje `data-state`, więc wszystkie sliding-underline/pill w sekcjach działają na `group-data-[state=active]` 1:1.

## Uwagi do konwersji

- **Tailwind v4 → v3**: `@theme` rozłożone na `tailwind.config.ts` (`theme.extend`) + tokeny HSL w `:root`. Skala spacingu rozszerzona o wartości, których v3.4 nie ma natywnie (`4.5`, `7.5`, `13`, `22`, `86`, …) — wszystkie użyte wartości obecne w buildzie.
- **Composables → hooks**: `useGsapContext`, `useCountUp`, `useCardHover`, `useHeaderAutoHide`, `useStickyHeaderBg`, `useSlideIndicator` w `src/hooks/use-gsap.ts`.
- **reka-ui → Radix**: prymitywy `/system` odtworzone prawdziwym shadcn/Radix (nie atrapami). Formularz: `react-hook-form` + `zod` (reguły: username min 2/max 30, email, bio max 140).
- **i18n**: tylko EN (jak oryginał). `t()` wspiera składnię `klucz.tablica[0].pole`.

Brand: `#e8261b` + coral `#ff8780`. Fonty: STK Bureau Serif (lokalny woff2), Satoshi (Fontshare CDN), Inter (Google CDN).
