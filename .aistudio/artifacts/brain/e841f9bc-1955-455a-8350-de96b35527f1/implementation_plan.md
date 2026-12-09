# Florian Weber — Portfolio Landing Page & Section Navigation

A dark-mode personal web developer portfolio website built directly from the provided UI reference, featuring an exact-match hero and services showcase on the Home view alongside dedicated, empty, independently accessible views for **Home**, **About Me**, **Project**, and **Contact**.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> The following architectural and design decisions were confirmed during clarification and will govern the implementation:
> - **View-Switched Section Navigation**: Clicking any navigation item transitions the active view to display only that dedicated section (`Home`, `About Me`, `Project`, or `Contact`) against a consistent dark canvas.
> - **English Navigation Bar Labels**: Top navigation links use **Home**, **About Me**, **Project**, and **Contact** in clean, single-line typography while keeping the landing page content faithful to the reference design.
> - **Cropped Reference Portrait**: The developer portrait on the right side of the Home hero is cleanly cropped from the provided reference image and edge-blended into the dark radial backdrop.
> - **Empty Non-Home Sections**: **About Me**, **Project**, and **Contact** render as completely empty, dedicated section canvases (no placeholder text, cards, or images) sharing the exact visual atmosphere of the landing page.

---

## 1. Overview & Core Concept

- **What It Does**: Presents Florian Weber's freelance web development landing page on the **Home** view—matching the reference composition, typography, icon card row, and technology strip—while providing a persistent top navigation bar to switch cleanly between **Home**, **About Me**, **Project**, and **Contact**.
- **Target Audience / Persona**: Prospective SME (KMU) clients and visitors evaluating Florian Weber's web development, e-commerce, and performance engineering capabilities.
- **Key Value**: Preserves the exact visual polish and layout fidelity of the design reference while establishing a clean, multi-section navigation architecture ready for future section content.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Initial Load (`Home`)**: Visitor lands on the dark obsidian canvas showing the persistent top bar (`FW Florian Weber` logo on the left; `Home`, `About Me`, `Project`, `Contact` links on the right), the two-column hero (`Florian Weber` headline, `FREELANCE WEBENTWICKLER` kicker, 3-line summary, `Projekt anfragen` and `Meine Arbeiten` buttons, and the cropped developer portrait on the right with a subtle deep-blue radial glow), and the bottom 3-column capability card (`Webentwicklung`, `E-Commerce`, `Performance`) plus the `TECHNOLOGIEN` footer row.
  2. **Navigation Switching**: Clicking `About Me`, `Project`, or `Contact` switches the active view state cleanly with a subtle opacity/transform transition, hiding the Home content and displaying the corresponding empty dedicated section while highlighting the active nav item. Clicking `Home` or the `FW Florian Weber` brand mark returns immediately to the landing view.
  3. **Hero CTA Links**: Clicking `Projekt anfragen` switches to the **Contact** view, and clicking `Meine Arbeiten` switches to the **Project** view so every interactive element on the landing page works seamlessly.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Minimalist, high-contrast dark studio portfolio anchored by crisp geometric typography and an electric cobalt focal accent.
  - *Color Palette & Mood* (60-30-10 discipline):
    - **60% Dominant Canvas**: Deep obsidian-navy background (`--background: #090B10`) with subtle dark ambient radial blue lighting behind the portrait (`rgba(30, 64, 175, 0.22)` fading to transparent).
    - **30% Structural Surfaces**: Elevated dark charcoal container surface (`--surface: #11141B`), subtle hairline borders (`rgba(255, 255, 255, 0.08)`), muted body copy (`#9CA3AF`), and soft dark icon wells (`#161D2F`).
    - **10% Focal Accent**: Electric cobalt blue (`--primary: #2B6CEE` / hover `#3B7BF6`) for the `FW` monogram, `FREELANCE WEBENTWICKLER` kicker, `Projekt anfragen` primary CTA, capability icons, and `TECHNOLOGIEN:` label.
  - *Typography & Hierarchy*:
    - Display & Body Font: `Plus Jakarta Sans` (Bold 700 for the `Florian Weber` hero headline with `text-wrap: balance`; SemiBold 600 for card titles; Regular/Medium 400–500 for body copy and navigation links).
    - Secondary Technical Accent: Clean uppercase tracking (`tracking-widest`) for the `FREELANCE WEBENTWICKLER` kicker and `TECHNOLOGIEN:` strip, avoiding artificial code-comment prefixes or pill enclosures.
  - *Component Styling & Layout*:
    - Single-row persistent top bar with `whitespace-nowrap shrink-0` links and subtle active/hover states (no pill wrappers around nav links).
    - Balanced 2-column hero split (`items-center` / `items-stretch` on desktop) paired with a single-elevation full-width bottom capability panel featuring three hairline-divided columns (`Webentwicklung`, `E-Commerce`, `Performance`) and an integrated bottom technology bar.

- **Interactive Feedback & Motion**:
  - Routine hover and active-link transitions settle within `150ms–200ms` using `transform` and `opacity` only.
  - Active navigation link receives crisp high-contrast white text and a subtle bottom indicator so users always know which section is active, including on empty views.
  - Responsive mobile menu toggle on narrow viewports so all four sections remain accessible without wrapping or overflowing the top bar.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Client-Side Active View State vs. Scroll Anchors**
  - *Chosen Approach*: State-driven view switching (`activeSection`: `'home' | 'about' | 'project' | 'contact'`) with optional URL hash synchronization.
  - *Why*: Matches the confirmed requirement to show only the selected section at a time, keeping empty sections completely isolated from the Home view while maintaining instant zero-latency switching.
  - *Alternatives Considered*: Vertically stacked anchor-scrolled sections (rejected because adjacent sections would remain visible via scrolling).

- **Decision 2: Cropped & Edge-Blended Reference Portrait**
  - *Chosen Approach*: Extract/crop the portrait region cleanly from the provided reference asset and apply a smooth radial edge mask over the `#090B10` canvas with a dedicated dark-blue radial glow behind it.
  - *Why*: Preserves exact visual fidelity to the reference subject without generating new imagery or exposing surrounding mockup edges.
  - *Alternatives Considered*: Generative portrait replacement or placeholder box (rejected per user preference).

- **Decision 3: Empty Sections Preserve Shared Shell**
  - *Chosen Approach*: Render each non-Home section (`<section id="about-me">`, `<section id="project">`, `<section id="contact">`) inside the shared dark viewport container with `aria-label` accessibility metadata and zero visible text, images, or placeholder cards.
  - *Why*: Strictly honors "keep all sections empty, without adding text, images, or other content" while preserving consistent background styling and seamless back-and-forth navigation.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:

```text
┌──────────────────────────────────────────────────────────────────────┐
│                       Portfolio Application Shell                     │
│  State: activeSection ('home' | 'about' | 'project' | 'contact')     │
└───────────────┬──────────────────────────────────────┬───────────────┘
                │                                      │
                ▼                                      ▼
┌───────────────────────────────┐      ┌───────────────────────────────┐
│      Persistent Header Bar    │      │     Active Section Viewport   │
│  - Brand: FW + Florian Weber  │      │  ┌─────────────────────────┐  │
│  - Nav: Home | About Me |     │─────▶│  │ 'home' -> HomeLanding   │  │
│         Project | Contact     │      │  │   - HeroSplit + Portrait│  │
│  - Mobile Drawer Toggle       │      │  │   - CapabilitiesCard    │  │
└───────────────────────────────┘      │  └─────────────────────────┘  │
                                       │  ┌─────────────────────────┐  │
                                       │  │ 'about'   -> EmptyView  │  │
                                       │  │ 'project' -> EmptyView  │  │
                                       │  │ 'contact' -> EmptyView  │  │
                                       │  └─────────────────────────┘  │
                                       └───────────────────────────────┘
```

- **Data Model & State**:
  - `SectionId`: `'home' | 'about' | 'project' | 'contact'` managed via React state in the root shell and synchronized with `window.location.hash` (`#home`, `#about-me`, `#project`, `#contact`) so switching is instantaneous and browser history works naturally.
  - Static capability configuration array for the three landing page pillars (`Webentwicklung`, `E-Commerce`, `Performance`) and the technology list (`React`, `Next.js`, `Node.js`, `Tailwind CSS`).

- **Interactive Component & State Mapping**:
  - **Brand Logo Button (`FW Florian Weber`)**: Resets `activeSection` to `'home'` and closes mobile menu if open.
  - **Navigation Links (`Home`, `About Me`, `Project`, `Contact`)**: Sets `activeSection` to the clicked section, updates active visual indicator, updates URL hash, and transitions the viewport cleanly.
  - **Hero Primary CTA (`Projekt anfragen`)**: Navigates directly to `'contact'`.
  - **Hero Secondary CTA (`Meine Arbeiten`)**: Navigates directly to `'project'`.
  - **Empty Section Views (`About Me`, `Project`, `Contact`)**: Separate semantic `<section>` elements rendered conditionally inside the consistent `#090B10` full-height dark canvas with subtle complementary radial atmosphere and zero inner content.
