# Architectural Implementation Guide (`implementation.md`)

> **Project:** Royal Heritage Digital Wedding Invitation Platform — *Freya Jayant Vora & Rachit Khanna (February 9–11, 2027 · Kapurthala, Punjab)*  
> **Stack:** Next.js 16 (App Router, Cache Components & Partial Prefetching), React 19, TypeScript (Strict), Tailwind CSS v4  
> **Architecture Principles:** SOLID Modularity, Server-Enforced RBAC Event Filtering, Mobile-First Luxury Indian Editorial UI

---

## 1. Architectural Vision & Design Aesthetic

The platform delivers a bespoke, tactile digital wedding invitation experience tailored per invited household or group. Inspired by heritage Punjabi royal stationery, the interface blends:

- **Color System:** Warm Ivory Parchment (`#FAF5EB` / `#F3E8D6`), Sindoor Crimson (`#6B1829`), Antique Zari Gold (`#C8A253` / `#E3C578`), Charcoal Ink (`#26181A`), and event-specific jewel accents (Champagne, Marigold Saffron, Botanical Emerald, Vibrant Phulkari, Regal Scarlet, and Midnight Velvet).
- **Typography:** Defined cleanly via Tailwind v4 `@theme inline` custom properties in `src/app/globals.css` (zero external runtime requests, offline-safe builds, and zero layout shift):
  - **Display Serif:** `Cormorant Garamond` / editorial serif stack (`--font-serif`) for ceremonial headings, dates, and family names.
  - **Editorial Calligraphic Script:** `Great Vibes` / calligraphic script stack (`--font-script`) for couple monograms and invitation flourishes.
  - **Clean UI Sans:** `Plus Jakarta Sans` / system sans stack (`--font-sans`) for readable itineraries, form controls, and map metadata.
- **Mobile-First Tactile Patterns:** Single-column portrait-friendly wax-seal envelope centered in the viewport, sticky floating section jump pills on mobile, expandable venue map drawers to prevent scroll hijacking, and WCAG-accessible interactive controls (`prefers-reduced-motion` support included).

---

## 2. Folder Structure

The codebase adopts Next.js's `src/` directory layout so application routes, data stores, domain types, repositories, and UI modules remain cleanly separated from root configuration files.

```text
e:\github\fr-wedding-invite/
├── implementation.md                       # System & UI architecture specification
├── flow.md                                 # End-to-end guest user journey & state transitions
├── next.config.ts                          # Next.js 16 Cache Components + Partial Prefetching + Tailwind Turbopack
├── tsconfig.json                           # Strict TypeScript with `@/*` -> `./src/*` path alias
├── public/
│   └── images/couple/                      # Couple photo frames & illustrated keepsake cards
└── src/
    ├── app/
    │   ├── globals.css                     # Tailwind v4 `@theme inline` tokens, 3D envelope & wax-seal animations
    │   ├── layout.tsx                      # Root HTML shell, theme background, global metadata defaults
    │   ├── page.tsx                        # Primary entry (`/`) supporting `?guest_code=` & `?guest=` behind `<Suspense>`
    │   ├── [guestToken]/
    │   │   └── page.tsx                    # Path-based share links (`/guest_code=<code>` or `/<code>`)
    │   ├── invite/
    │   │   └── [guestId]/
    │   │       └── page.tsx                # Clean slug alias (`/invite/<code>`) sharing the same resolver
    │   └── api/
    │       └── rsvp/
    │           └── route.ts                # `POST /api/rsvp` server-side validation & guest RBAC payload verification
    ├── types/
    │   ├── guest.ts                        # `GuestProfile`, `AccessTier`, `WeddingMetadata`, `WeddingMusicConfig`
    │   ├── event.ts                        # `WeddingEvent`, `EventCategory`, `EventThemeKey`, `DressCodeGuideline`, `EventVenue`
    │   ├── gallery.ts                      # `CouplePhotoMoment`, `DoodleStickerKey`, `FrameStyle`
    │   ├── weather.ts                      # `WeatherForecastDay`, `WeatherCondition`
    │   ├── rsvp.ts                         # `RsvpSubmissionPayload`, `EventRsvpDecision`, `RsvpAttendanceStatus`
    │   └── index.ts                        # Public type exports
    ├── data/
    │   ├── wedding.json                    # Couple names, hosts, music track config, destination metadata
    │   ├── events.json                     # Master Feb 9–11, 2027 event schedule (Open/Closed extensible data schema)
    │   ├── gallery.json                    # Couple scrapbook photos & hand-drawn doodle sticker assignments
    │   ├── weather.json                    # Wedding week (Feb 9–11, 2027) Kapurthala seasonal outlook & styling tips
    │   └── guests.json                     # Guest access tokens/slugs mapped to family greetings & `invitedEventIds`
    ├── lib/
    │   ├── repositories/
    │   │   ├── interfaces.ts               # `IGuestRepository`, `IEventRepository`, `IGalleryRepository`, `IWeatherRepository`
    │   │   ├── jsonGuestRepository.ts      # JSON-backed guest data access
    │   │   ├── jsonEventRepository.ts      # JSON-backed event data access
    │   │   ├── jsonGalleryRepository.ts    # JSON-backed couple gallery moments access
    │   │   └── jsonWeatherRepository.ts    # JSON-backed weather forecast access
    │   ├── services/
    │   │   ├── googleFormsService.ts       # Optional server-side Google Forms `/formResponse` relay
    │   │   └── invitationService.ts        # RBAC filtering, date grouping, & guest-scoped context construction
    │   └── utils/
    │       ├── ambientMelody.ts            # Web Audio Raag Bhupali synthesizer fallback when no MP3 is configured
    │       ├── date.ts                     # Pure countdown math & date/time formatters
    │       ├── guestCode.ts                # Parses `/guest_code=`, `?guest=`, `?guest_code=`, and pasted share URLs
    │       └── rsvpStorage.ts              # Typed `localStorage` persistence keyed per guest slug
    ├── hooks/
    │   └── useCountdown.ts                 # Hydration-safe client-side live countdown timer hook
    └── components/
        ├── audio/
        │   └── WeddingMusicPlayer.tsx      # Persistent floating wedding soundtrack toggle & MP3/synth controller
        ├── layout/
        │   ├── GuestInvitationResolver.tsx # Async Server Component isolating `searchParams`/`params` inside `<Suspense>`
        │   ├── GuestInvitationShell.tsx    # Dynamic wrapper layout: ornamental frame, sticky nav, guest badge
        │   ├── AccessGate.tsx              # Private manual guest code gate with Ganpati Ji opening crest
        │   └── InvitationExperience.tsx    # Client state machine toggling sealed Envelope, Portal & audio
        ├── envelope/
        │   ├── WaxSealEnvelope.tsx         # 3D interactive envelope flap, Ganpati Ji crest & music trigger
        │   └── WaxSealEmblem.tsx           # Custom embossed crimson & gold SVG wax seal (`F & R` crest)
        ├── gallery/
        │   └── CoupleGallery.tsx           # Couple photo scrapbook (`arch`/`polaroid`/`stamp`), doodles & lightbox
        ├── hero/
        │   ├── PersonalizedHero.tsx        # Ganpati Ji centerpiece, household banner, host blessing & countdown
        │   └── CountdownTimer.tsx          # Reusable multi-unit live countdown display
        ├── timeline/
        │   ├── eventThemeRegistry.ts       # Open/Closed theme lookup (`EventThemeKey` -> colors/icons/motifs)
        │   ├── EventTimeline.tsx           # Chronological & day-filterable timeline grouped by Feb 9, 10, 11, 2027
        │   ├── EventCard.tsx               # Individual ceremony card (schedule, rituals, attire, map toggle)
        │   ├── DressCodeBadge.tsx          # Visual color swatches + women's/men's styling guidance
        │   └── VenueMapEmbed.tsx           # Lazy-loaded Google Maps iframe + external directions link + shuttle note
        ├── weather/
        │   └── WeddingWeatherWidget.tsx    # Feb 9–11, 2027 destination forecast preview highlighting invited days
        ├── rsvp/
        │   └── RsvpForm.tsx                # Event-scoped attendance & guest-count RSVP form per invited ceremony
        └── ui/
            ├── GanpatiEmblem.tsx           # Auspicious gold & crimson Lord Ganesha vector emblem
            ├── OrnamentalDivider.tsx       # Bespoke lotus & zari filigree SVG dividers
            └── WeddingDoodles.tsx          # Hand-drawn Indian wedding doodle sticker SVGs
```

---

## 3. Component Hierarchy & Server/Client Boundary

To leverage Next.js 16 App Router with `cacheComponents: true` and `partialPrefetching: true`, runtime URL inspection (`searchParams` or `params`) is isolated behind React `<Suspense>` boundaries, while all RBAC filtering executes exclusively in Server Components before serializing props across the client boundary.

```text
RootLayout (Server Component — theme tokens & global CSS)
└── HomePage / GuestTokenPathPage / InviteSlugPage (Synchronous Server Shell)
    └── <Suspense fallback={<InvitationLoadingFallback />}>
        └── GuestInvitationResolver (Async Server Component — awaits `searchParams` / `params`)
            ├── [No code OR unknown code] -> AccessGate (Private Manual Code Entry Only)
            └── [Valid GuestProfile] -> InvitationExperience (Client Orchestrator + WeddingMusicPlayer)
                ├── Phase: "sealed" | "opening"
                │   └── WaxSealEnvelope (GanpatiEmblem + WaxSealEmblem)
                └── Phase: "opened"
                    └── GuestInvitationShell (Wrapper Layout, Sticky Nav, Re-seal Control)
                        ├── PersonalizedHero (GanpatiEmblem + Doodles + CountdownTimer)
                        ├── CoupleGallery (Scrapbook photos, WeddingDoodles & Lightbox)
                        ├── EventTimeline
                        │   └── EventCard (1..N filtered events only)
                        │       ├── DressCodeBadge
                        │       └── VenueMapEmbed (lazy iframe on demand)
                        ├── WeddingWeatherWidget (3-day outlook, invited days highlighted)
                        └── RsvpForm (scoped strictly to guest's `invitedEventIds` & `maxPartySize`)
```

### Security & RBAC Boundary Guarantee
A guest visiting `/guest_code=mh6r2w9z` (or `/?guest=mh6r2w9z`) receives **only** the `engagement` event object in the serialized RSC payload. Events not listed in `guest.invitedEventIds` are stripped inside `InvitationService.resolveInvitationBySlug()` on the server and are never exposed in client state, timeline cards, or RSVP options. Additionally, `guests.json` is never imported into client bundles and `AccessGate` exposes zero other guest codes or names.

---

## 4. Routing Strategy (`?guest=`, `/guest_code=...`, & Manual Entry)

1. **Path-Based Guest Code Route (`/guest_code=<code >` & `/<code >`):**
   - `src/app/[guestToken]/page.tsx` supports direct share links such as `http://localhost:3000/guest_code=acdbsfs` (handled via `parseGuestCodeFromPathSegment()`).
2. **Query Parameter Route (`/?guest=<code >` & `/?guest_code=<code >`):**
   - `src/app/page.tsx` remains synchronous and passes `props.searchParams` into `<GuestInvitationResolver>` inside `<Suspense>`, preserving Next.js 16 Partial Prerendering (PPR) static shells.
   - `generateMetadata` reads `searchParams` / `params` (alongside the `<Suspense>` deferred boundary) to render personalized Open Graph titles such as *"Mr. Khanna & Family — Invitation to Freya Jayant Vora & Rachit Khanna's Wedding"*.
3. **Clean Path Alias (`/invite/[guestId]`):**
   - `src/app/invite/[guestId]/page.tsx` maps `params.guestId` into the exact same `InvitationService` pipeline.
4. **Missing or Invalid Guest Code Behavior:**
   - Visiting `/` with no code or an unrecognized code renders `<AccessGate />` with a private manual guest-code input (supporting raw codes or pasted invite URLs) and zero visibility into any other guest codes.
5. **API Route (`POST /api/rsvp`):**
   - Accepts an `RsvpSubmissionPayload`, validates the guest token and `invitedEventIds` against `IGuestRepository`, enforces `partySize <= guest.maxPartySize`, optionally relays the submission server-side to Google Forms (`GoogleFormsRsvpService`) when `GOOGLE_FORM_ACTION_URL` is configured, and returns a structured confirmation receipt (`200 OK` / `400` / `403` / `404` / `502`).

---

## 5. State Management Strategy

State is deliberately segmented by ownership rather than centralized in a monolithic store:

| State Category | Owner | Persistence | Notes |
| --- | --- | --- | --- |
| **Guest & RBAC Event Context** | Server (`InvitationService`) | Read-only JSON (`guests.json`, `events.json`) | Computed on server; immutable in client tree. |
| **Envelope Lifecycle (`sealed` -> `opening` -> `opened`)** | `InvitationExperience` | `sessionStorage` (`invite-opened:<guestSlug>`) | Preserves opened state on accidental refresh while allowing "Re-seal Envelope" replay. |
| **Active Day Filter & Map Drawer State** | `EventTimeline` / `EventCard` | Ephemeral React `useState` | Keeps map iframes lazy-mounted until expanded by user. |
| **Live Countdown Tick** | `useCountdown` hook | None (`setInterval` in `useEffect`) | Initializes safely on mount to prevent Next.js SSR/hydration clock mismatches. |
| **Guest RSVP Draft & Confirmation** | `RsvpForm` + `rsvpStorage.ts` | `localStorage` (`wedding-rsvp:<guestSlug>`) + `POST /api/rsvp` | Enables instant returning-guest status summary and modification. |

---

## 6. SOLID Architecture Enforcement

- **Single Responsibility (SRP):** Data repositories only read raw JSON; `InvitationService` only handles authorization filtering and grouping; `WaxSealEnvelope`, `CountdownTimer`, `EventCard`, `VenueMapEmbed`, `WeddingWeatherWidget`, and `RsvpForm` each encapsulate one focused UI responsibility.
- **Open/Closed (OCP):** Ceremonies are defined declaratively in `src/data/events.json` with a `themeKey` mapped via `EVENT_THEME_REGISTRY` (`src/components/timeline/eventThemeRegistry.ts`). Adding a new celebration (e.g., *Sufi Night* or *Chooda*) requires appending an entry to `events.json` and referencing its `id` in a guest's `invitedEventIds`—no changes to `EventTimeline`, `EventCard`, or `RsvpForm` are needed.
- **Interface Segregation (ISP):** `src/types/` splits `GuestProfile`, `WeddingEvent`, `WeatherForecastDay`, and `RsvpSubmissionPayload` into narrow contracts; leaf components accept only the exact sub-interface they render (e.g., `CountdownTimer` takes `targetIso` + `title`, never the full guest object).
- **Liskov Substitution & Dependency Inversion (LSP/DIP):** `InvitationService` accepts `IGuestRepository`, `IEventRepository`, and `IWeatherRepository` interfaces, making future migration from local JSON files to PostgreSQL, Sanity CMS, or Supabase transparent to both server pages and UI components.

---

## 7. Responsive Mobile-First UI Patterns

- **375px-First Envelope Proportions:** The closed envelope scales fluidly (`w-[min(92vw,440px)] aspect-[4/3]`) with an oversized (`68px`) thumb-friendly wax seal tap target.
- **Sticky Section Pill Bar:** Once unlocked, `GuestInvitationShell` provides a compact horizontal scrollable navigation bar (`Overview`, `Schedule`, `Weather`, `RSVP`) pinned cleanly to the top edge.
- **Stacked -> Split Grids:** Event cards stack vertically on mobile with collapsible map embeds and expand into an asymmetric editorial 2-column layout on `md:`/`lg:` viewports.
- **Reduced-Motion Accessibility:** `@media (prefers-reduced-motion: reduce)` bypasses 3D flap rotation delays and fades directly into the unlocked invitation view.
