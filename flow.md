# End-to-End Guest User Journey (`flow.md`)

> **Scope:** Step-by-step interaction, authorization, animation, schedule exploration, and RSVP lifecycle for every guest role visiting the Digital Wedding Invitation Platform.

---

## Journey Overview

```text
[1. Personalized Link Open] ──▶ [2. Server Token & RBAC Resolution]
                                         │
                 ┌───────────────────────┴───────────────────────┐
                 ▼ (Invalid / Missing Code)                      ▼ (Valid Guest Code)
        [2a. Private Access Gate]                       [3. Sealed Wax Envelope]
     Manual guest code entry only                    Personalized nameplate +
     (no other guest codes shown)                   invite count + 3D wax seal
                                                                 │
                                                                 ▼ (Tap / Press Enter)
                                                    [4. Seal Break & Card Reveal]
                                                     Flap opens 180deg, card rises
                                                                 │
                                                                 ▼
[7. RSVP Confirmation] ◀── [6. Weather & Travel] ◀── [5. Personalized Portal]
  Per-event choices +        Feb 9–11 forecast &       Hero greeting, live timer,
  headcount + dietary        wardrobe guidance         RBAC-filtered Event Timeline,
  persistence                                          Dress Code & Map embeds
```

---

## Step 1: Opening the Personalized Link or Entering a Guest Code

1. A guest receives either a private guest code in a message or a direct personalized URL—supported in all of these formats:
   - **Path Guest Code:** `https://domain.com/guest_code=<code>` (or `https://domain.com/<code>`)
   - **Query Parameter:** `https://domain.com/?guest_code=<code>` or `https://domain.com/?guest=<code>`
   - **Invite Route:** `https://domain.com/invite/<code>`
2. Next.js serves the prerendered static parchment shell immediately while `<Suspense>` streams the personalized guest context resolved from `src/data/guests.json`.
3. **Edge Case — Direct Visit Without Guest Code (`/` or unrecognized code):**
   - The system never defaults to showing private family events and **never reveals or lists any other guest codes**.
   - Instead, `AccessGate` greets the visitor with a private manual guest-code input box (which accepts raw codes or pasted links) so they can enter the code shared in their invitation message.

---

## Step 2: Server-Side Personalization & RBAC Filtering

Before any invitation UI reaches the browser:

1. `InvitationService.resolveInvitationBySlug(slug)` normalizes the slug and queries `JsonGuestRepository`.
2. It fetches the matching `GuestProfile` (e.g., `displayName: "Mr. Khanna & Family"`, `maxPartySize: 4`, `invitedEventIds: [...]`).
3. It loads all events from `JsonEventRepository` and **filters strictly** to `event.id ∈ guest.invitedEventIds`, sorted chronologically across February 9–11, 2027.
4. It groups events by wedding date (`2027-02-09`, `2027-02-10`, `2027-02-11`) and marks matching days in the 3-day weather forecast (`JsonWeatherRepository`).
5. **Result:** An Engagement-only guest receives **1 event** (`Engagement`); a Pre-Wedding + Wedding guest receives **5 events** (Feb 10–11); `Mr. Khanna & Family` receives **all 6 events** (Feb 9–11). Unauthorized functions are never rendered or leaked into client props.

---

## Step 3: The Interactive Wax-Seal Envelope Experience

1. First-time visitors (whose `sessionStorage` does not record the envelope as opened) land on `WaxSealEnvelope` greeted at the top by the auspicious **Ganpati Ji emblem (`|| Shree Ganeshaya Namah ||`)** framed against crimson silk and gold zari accents.
2. **Envelope Front Personalization:**
   - Top crest displays the Ganpati Ji blessing followed by *"Freya & Rachit · February 9 – 11, 2027 · Kapurthala"*.
   - Central gold-framed nameplate reads dynamically:
     > **Exclusively Prepared For**  
     > *Mr. Khanna & Family*
   - Below the nameplate, a discreet pill reflects their tailored scope (e.g., `"6 Celebrations · Feb 9–11, 2027"` or `"Engagement Celebration · Feb 9, 2027"`).
3. **Unlocking Interaction & Wedding Music:**
   - The guest taps the embossed crimson & gold **Wax Seal Emblem (`F & R`)** (or activates via `Enter`/`Space`), which synchronously starts the ambient wedding music (`WeddingMusicPlayer` playing either a configured MP3 or built-in Raag Bhupali synth) or lets them click **"Open quietly"** to enter muted.
   - **Animation Sequence (~1.3s, skipped cleanly if `prefers-reduced-motion` is enabled):**
     1. *Seal Release (0–300ms):* Wax seal lifts with a golden shimmer ring and fades outward.
     2. *Flap Unfolding (250–800ms):* Triangular upper envelope flap rotates `rotateX(-180deg)` in 3D space, revealing the crimson paisley inner lining.
     3. *Invitation Card Rise (650–1250ms):* The inner ivory invitation card glides upward out of the pocket before transitioning smoothly into the full invitation portal.
4. Returning guests within the same browser session enter the portal directly and may click **"View Envelope"** in the header at any time to replay the reveal.

---

## Step 4: Personalized Family Greeting & Live Countdown

Once unlocked, the guest lands inside `GuestInvitationShell`:

1. **Header Navigation:** Displays the couple monogram, active guest pill (`"Mr. Khanna & Family"`), quick section anchors (`Invitation`, `Moments`, `Schedule`, `Weather`, `RSVP`), and a `"Re-seal Envelope"` control, accompanied by the floating bottom-right music toggle.
2. **Personalized Hero & Couple Scrapbook (`PersonalizedHero` + `CoupleGallery`):**
   - Renders the ornate Ganpati Ji blessing centerpiece flanked by wedding doodles and customized greeting: *"Dearest Mr. Khanna & Family, with joyful hearts we invite you to celebrate..."*
   - Displays the host families' personal message tailored specifically for that guest group (`guest.personalNote`), VIP logistics hint (`guest.tableAssignmentHint`), and the **Moments & Illustrated Doodles** photo scrapbook (`CoupleGallery` with click-to-zoom lightbox).
3. **Live Countdown Timer (`CountdownTimer`):**
   - Automatically targets the guest's **first upcoming invited event** (e.g., Feb 9 Engagement for Engagement-only guests, Feb 10 Haldi for Pre-Wedding + Wedding guests, Feb 11 Wedding Ceremony for Wedding-day guests) and lets multi-day guests toggle between *"Your First Event"* and *"Wedding Ceremony"*.
   - Counts down live in `Days · Hours · Minutes · Seconds` via `useCountdown`, hydrated exclusively on the client.

---

## Step 5: Exploring the Role-Filtered Event Timeline

Scrolling to `#events` presents `EventTimeline`:

1. **Date Grouping & Filter Tabs:**
   - Displays day-selector pills **only for dates containing at least one permitted event**:
     - **Feb 9, 2027:** *Engagement* (Best Western Kapurthala)
     - **Feb 10, 2027:** *Haldi*, *Mehendi*, and *Sangeet & Jaago* (45 Karol Bagh, Kapurthala)
     - **Feb 11, 2027:** *Wedding Ceremony* & *Reception* (Hotel Ramada Kapurthala)
   - Guests invited only to Feb 9 see a focused single-day showcase without empty day tabs for Feb 10–11.
2. **Ceremony Cards (`EventCard`):**
   - Styled dynamically via `EVENT_THEME_REGISTRY` based on `event.themeKey`.
   - Each card presents:
     - Ceremony name, subtitle, exact start–end time (`IST`), and key cultural rituals (e.g., *Choora & Varmala*, *Phoolon Ki Holi*, *Dhol & Gidda*).
     - **Dress Code (`DressCodeBadge`):** Theme name, interactive visual color palette swatches, and tailored outfit suggestions.
     - **Venue & Live Map (`VenueMapEmbed`):** Venue name, address, valet/shuttle instructions, a **"Show Interactive Map"** toggle that lazily mounts a Google Maps embed iframe, and an **"Open in Google Maps"** external button.

---

## Step 6: Checking the Wedding Weather Preview

In `#weather`, `WeddingWeatherWidget` previews the Kapurthala, Punjab seasonal outlook for **February 9, 10, and 11, 2027**:

1. Displays daytime highs (~21–22°C), crisp evening lows (~9–10°C), sky conditions, humidity, and golden-hour sunset timings.
2. Visually badges the specific days matching the guest's invited functions (`"Your Celebration Day"`) and provides practical packing notes (e.g., *"Bright sunshine for Haldi & Mehendi at 45 Karol Bagh; bring a warm shawl for chilly Punjab evenings"*).

---

## Step 7: Submitting the Tailored RSVP

At `#rsvp`, `RsvpForm` renders an interactive, RBAC-scoped RSVP card:

1. **Pre-Loaded Existing Response:** Checks `localStorage` (`wedding-rsvp:<guestSlug>`) on mount so returning guests immediately see their saved confirmation summary with an **"Update RSVP"** option.
2. **Per-Event Attendance & Headcount Controls:**
   - Lists **only** the ceremonies in the guest's `invitedEventIds` (e.g., 1 event for Engagement-only guests, 6 events for all-celebration guests).
   - For each function, the guest selects `Attending` or `Unable` and picks how many guests are coming (`1` up to `guest.maxPartySize`, e.g., max 4 for Mr. Khanna & Family).
3. **Validation & Confirmation:**
   - Submitting sends a typed `RsvpSubmissionPayload` to `POST /api/rsvp` (verifying guest slug, event authorization, and party-size bounds on the server, then optionally forwarding to Google Forms) and persists the confirmation locally in `localStorage`.
   - Upon `200 OK`, the form transitions to a celebratory **Digital RSVP Pass** summarizing confirmed functions, guest counts, and a confirmation reference code.
