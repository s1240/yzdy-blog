---
name: ina-gilded-aesthetics
description: Apply and maintain the INA 美学 visual design system across all user-facing INA 隐雅博客 pages and components, including third-party widgets and comment systems; preserve third-party structure and behavior while integrating their visual skin with INA semantic tokens.
---

# INA 美学 Skill

## 1. Purpose and identity

This Skill is the canonical visual-design and implementation standard for **INA 隐雅博客**.

- Official Skill name: **INA 美学 Skill**
- English name: **INA Aesthetics Skill**
- Skill identifier: `ina-gilded-aesthetics` (stable internal path/identifier; not the displayed Skill name)
- Brand spelling: **INA**. The Chinese name is **隐雅** (never 阴雅).
- Brand character: 东方雅韵、温润、精致、克制的华丽感；有辨识度，耐看，不俗艳。
- Brand phrase: **大隐隐于市，至雅雅于心。**
- English phrase: **Hidden in the World, Grace Within.**
- Site address: **https://blog.186023.xyz** (the correct domain, confirmed by the owner). `SITE.website` in `src/config.ts` must match it; never change the domain as part of visual work.

The visual system should feel like refined walnut, espresso, warm porcelain, aged bronze and champagne gold. Gold is an accent and focal detail, not a reason to turn every surface metallic. The master color is variable and may be changed by explicit user instruction; the design principles and visual identity remain consistent when the palette changes.

## 2. Global design governance (highest-priority rule)

This Skill is mandatory for every task that changes the visual presentation of the INA blog. It is not limited to explicit color or redesign requests.

- **Before every blog task with a visual impact**, read this Skill and apply the relevant rules before inspecting or editing implementation details. This includes new pages/components and changes to existing pages, copy presentation, images, icons, typography, spacing, layout, responsive behavior, animations, controls and interaction states.
- Treat this Skill as the single design authority. Do not introduce an isolated visual language, one-off component skin or aesthetic preference that conflicts with the established INA system.
- For a purely functional change with no visual impact, follow the project's engineering conventions and preserve the existing INA presentation. If the functional change affects visible states, feedback, controls or content presentation, apply this Skill to those affected states.
- If the user's explicit instruction conflicts with a general design rule, follow the user's instruction only within the explicitly authorized scope; preserve all unrelated properties.
- If a requested visual treatment is not covered by this Skill or the source does not make the intended behavior clear, inspect existing site patterns first. Ask one focused question when a material design decision cannot be resolved safely; do not invent a new style.
- After implementation, perform the applicable consistency review in both light and dark themes and report any checks that could not be completed. Do not claim compliance based only on having read the Skill.

## 3. Design principles

1. **Consistency before novelty.** A new component must look like it belongs to the existing site.
2. **Elegant restraint.** Use the currently selected brand accent for emphasis, active states, fine borders and small details. Avoid excessive gradients, glow, bevels and ornamental clutter.
3. **Cohesive, readable surfaces.** Use the active INA palette with clear hierarchy and readable contrast. Do not introduce unrelated color families or washed-out low-contrast backgrounds.
4. **Content first.** Typography, line length, contrast and spacing must support comfortable reading.
5. **Real assets stay real.** Article covers and inline illustrations should prioritize authentic visual material: real photographs, documentary images, original photographs and properly sourced/licensed assets. Preserve the subject and original character of user-provided images. Do not recolor, distort, crop destructively or apply conspicuous filters. When needed, make restrained adjustments to color tone, light, framing and composition so the image sits naturally within the INA visual language without falsifying the scene.

6. **Responsive by default.** Check mobile and desktop layouts; do not solve wrapping issues by shrinking text without evidence.
7. **Light and dark themes are a matched pair.** Every meaningful component state must remain legible and branded in both themes.
8. **No unrelated regressions.** Change only the requested scope. Do not silently alter avatar shape, button dimensions, radii, spacing, layout, animation or component behavior during a color-only task.

## 3. Global visual hierarchy and acceptance standard

The Story page is the current reference for how INA combines distinctive details with a coherent editorial composition. Apply the same design judgment across the entire site. This section governs overall visual quality; component-specific rules below define intentional exceptions and must not be followed mechanically when they damage the page composition.

### Global composition principles

- **Whole before parts.** Judge every component in the context of its complete page and neighboring content. A component that looks refined in isolation is not successful if it disrupts the page's hierarchy, rhythm, balance or reading flow.
- **Content establishes hierarchy.** The page title, section heading, body content and supporting metadata must have clearly differentiated roles. Give visual prominence according to meaning and importance, not because an element has a special component name.
- **Proportion over arbitrary size rules.** Typography, spacing, alignment, line length and ornament must be judged in relation to nearby elements and the available viewport. Do not make labels tiny merely to classify them as metadata, and do not enlarge decorative details until they compete with the content.
- **Editorial rhythm.** Maintain a deliberate balance of whitespace, text density, image scale and section transitions. Avoid both crowded stacks of badges/labels and large empty gaps that disconnect related content.
- **Distinctiveness with restraint.** A page may have its own recognizable motif, typography or commemorative detail, but these should reinforce the INA visual language rather than create a separate design system.
- **No decoration without purpose.** A number, label, icon, divider or badge must clarify structure, meaning or navigation. Do not add visual markers solely to make a layout appear more designed.
- **Context-sensitive treatment.** Do not force every page or paragraph into the same component template. Reuse design principles and visual language, not identical decoration.

### Numbering and labels

- Use numbering only when the content has a genuine sequence, chapter, stage or navigational structure. Do not automatically number ordinary paragraphs or the first paragraph of an article/story.
- Do not add labels such as “段落 01” merely as decoration. If a label does not help readers understand the content structure, omit it.
- A number must remain visually connected to the title or item it identifies. Do not strand it on a separate line or detach it from its associated text.
- Size numbers in proportion to the text they identify. A section/chapter index that sits beside a heading must be optically balanced with that heading; do not shrink it into an insignificant micro-label. For Story chapter headings, follow the specific same-font-size rule below.
- Do not assume all numbering systems share the same style. Chapter numbers, list numbers, dates, counters and paragraph markers have different semantic roles and should be styled accordingly.

### Mandatory whole-page visual acceptance

Before considering a visual task complete, inspect the result at three levels:

1. **Element level:** Is each changed element legible, correctly aligned and proportionate to its own content?
2. **Page level:** Does it fit the surrounding title, text, images, whitespace and section rhythm? Is the reading order natural? Does any label, ornament or component compete with the main content?
3. **Site level:** Does it belong to the same INA visual language as the other pages without erasing the page's legitimate individuality?

Use these acceptance checks:
- Hierarchy: the most important content is immediately recognizable; secondary labels remain secondary without becoming illegibly small.
- Proportion: heading, number, body text, metadata, icons and controls have coherent relative scale and optical alignment.
- Placement: elements appear where their meaning and reading order require; no decorative marker is inserted in an awkward position.
- Rhythm: spacing and density feel intentional across consecutive sections; repeated patterns do not become monotonous or cluttered.
- Cohesion: palette, typography, line work, icon weight, surfaces and shadows use the active INA design language.
- Content fit: the design supports the actual text, story, photograph or function; content is not distorted to satisfy a component template.
- Responsive integrity: the same hierarchy and balance survive mobile/desktop layouts and light/dark themes, with natural wrapping and no clipping or overflow.

A task passes only when the changed element, its page composition and its site-wide consistency all pass. If a component-specific instruction conflicts with the whole-page composition, preserve the component's purpose but revise its treatment to restore balance; do not treat literal compliance with a component rule as proof of good design. Preserve the currently accepted visual appearance unless the requested change requires otherwise.

## 3. Color system

Use the existing CSS custom properties as the source of truth. Prefer semantic variables over scattered hard-coded colors:

- `--page`: outer page canvas
- `--background`: main content/surface
- `--foreground`: primary text
- `--gold`: signature accent token (its actual hue follows the active palette)
- `--primary` / `--primary-foreground`: primary actions and emphasis
- `--accent` / `--accent-foreground`: subtle highlighted surfaces
- `--muted` / `--muted-foreground`: secondary surfaces and text
- `--border`, `--line`, `--ring`: borders, dividers and focus indication
- `--shadow-color`: theme-aware shadow tint for cards, image frames and elevation
- `--tag-bg`, `--tag-bg-hover`, `--tag-border`, `--tag-text`: tags and chips
- `--scrollbar`, `--scrollbar-bg`: scrollbar accents

### Current canonical theme tokens

The single canonical INA palette is the final master-color block in `src/styles/global.css`. Do not maintain separate legacy light/dark color palettes elsewhere in the stylesheet.

The palette exposes three HSL master channels in each theme:

- `--ina-brand-h`: brand hue.
- `--ina-brand-s`: brand saturation.
- `--ina-brand-l`: brand lightness.

Semantic tokens are derived from those channels for page/background, foreground, primary, accent, muted, border/line, focus ring, shadow tint, tags, skill surfaces and scrollbar. Typography and layout variables are separate from color tokens and must not be removed during palette cleanup.

`src/styles/global.css` keeps one `@theme` font definition and one INA master HSL palette. Component rules must consume semantic tokens rather than define parallel palettes. Before any further edit, inspect the target selector and its theme-specific rules, preserve intentional light/dark differences, and correct the canonical declaration rather than appending a duplicate override.

### Master-color switching contract

The master color is controlled by the HSL channel variables in the final INA palette block in `src/styles/global.css`:

- Light theme: `--ina-brand-h`, `--ina-brand-s`, `--ina-brand-l`.
- Dark theme: inherit the single shared `--ina-brand-h` from `:root`; override only `--ina-brand-s` and `--ina-brand-l` for contrast. Do not define a second dark-mode hue.
- `--gold`, `--primary`, `--accent`, `--muted`, `--border`, `--line`, `--ring`, tags, skill surfaces and scrollbar colors derive from these master channels. Do not create another independent palette block.

When the user names a new master color (for example, “全站主色改为翡翠绿”):

1. Resolve the requested color to an explicit HSL hue, saturation and lightness. If the name is ambiguous, ask which shade they mean instead of guessing.
2. Change the master HSL channels in both light and dark theme definitions. Keep the hue consistent; tune dark-mode saturation/lightness separately for contrast.
3. Preserve the semantic role of every token: page/background remain quiet surfaces, foreground remains readable, primary/accent remain emphasis and actions, border/line remain subtle. Do not tint every surface with the same strong color.
4. Verify contrast for normal text, small text, controls, focus indicators and disabled states in both themes. Adjust derived token offsets only when contrast or visual hierarchy requires it.
5. Keep the current default INA palette unchanged unless the user explicitly requests a palette switch.

This is a source-controlled palette workflow, not a browser-side arbitrary color picker. The user may name a color in natural language; the coding agent must resolve it to explicit HSL channel values, update the master definitions and verify the derived palette.

### Third-party components: visual integration is mandatory

Third-party origin does not exempt a user-facing component from INA visual governance. Any third-party widget or service rendered as part of the blog's ordinary interface—including Twikoo comment systems in the Guestbook and article pages—must visually belong to the active INA design system.

- Apply INA semantic color tokens to all user-facing visual layers that can be styled safely: text, secondary metadata, surfaces, input fields, borders, links, icons, buttons, hover/focus/disabled states and theme-dependent details.
- Support both light and dark themes. Do not retain a separate fixed-color skin that becomes visually disconnected when the INA master color changes.
- Prefer mapping third-party selectors to existing INA tokens (`--page`, `--background`, `--foreground`, `--gold`, `--primary`, `--primary-foreground`, `--accent`, `--muted`, `--muted-foreground`, `--border`, `--line`, `--ring`, `--shadow-color`, and relevant tag tokens). If a required semantic role has no suitable token, add a clearly named derived token to the canonical palette rather than scattering hard-coded colors.
- Third-party components may retain their own DOM, data model, API, content, and functional behavior. Visual integration must use supported theming APIs or narrowly scoped CSS selectors; do not fork, rewrite, or alter vendor JavaScript/DOM behavior merely to apply the INA skin.
- Preserve established geometry and behavior during color-only work: avatar shape, dimensions, padding, margin, border radius, gaps, layout, positioning, transforms, animation and interaction behavior must not change unless explicitly authorized.
- Preserve semantic status colors only where color conveys a meaningful state (for example error, success or warning); verify that they remain accessible and harmonize with INA surfaces.
- A third-party component may keep an independent visual system only when it is clearly an intentionally embedded application or experience (for example a standalone slide player or game) rather than an ordinary site interface, or when technical limitations make styling impossible. Document the exact limitation and keep its surrounding INA-owned container integrated. Do not use third-party origin alone as the reason for exclusion.

### Twikoo integration requirements

Twikoo is part of the INA comment experience, not an exception to the site theme. The Guestbook and article comment sections must use the same INA visual language and active semantic palette.

- Map Twikoo text, metadata, comment/reply surfaces, editor fields, borders, links, icons, tags and action buttons to INA semantic tokens in both themes.
- The Send action is the primary filled INA action; Preview is secondary and visibly quieter. Preserve the existing button dimensions and behavior.
- Keep Guestbook and article comments visually consistent while respecting an explicit request that scopes a change to only one location.
- Twikoo colors in `src/styles/global.css` are mapped to the active INA semantic tokens; preserve this token-based mapping and do not reintroduce a separate fixed light/dark palette. Verify the effective cascade in both themes whenever the comment skin changes.

### Palette scope

The master-color system covers the complete user-facing site interface, not only code authored by INA. This includes the homepage, navigation, Dashboard, article lists and details, Photos and timeline, Guestbook, article comment sections, and ordinary third-party widgets embedded in those pages.

- INA-owned components and safely styleable third-party interface components both follow the active semantic palette.
- Keep third-party implementation structure and functional behavior intact unless the user explicitly authorizes a functional change.
- Do not change layout, avatar shape, component dimensions, spacing, radii, imagery or interaction behavior as a side effect of palette work.

### Color ownership: interface versus illustration

- INA-owned interface colors must use the semantic palette: page/surface backgrounds, text, borders, controls, tooltips, image-frame surfaces, timeline outlines and elevation shadows.
- Use `--shadow-color` for theme-aware shadows; do not leave component shadows tied to a fixed hue or invert them into pale shadows in dark mode.
- Preserve intentional artwork palettes in authored SVG illustrations and animated scenes (for example, character skin/clothing, flowers, props, game icon artwork and story-scene lighting). These are illustration colors, not interface palette tokens. Do not flatten or recolor them when switching the site's master color.
- Preserve semantic status colors where their meaning depends on the status (for example warning, caution, error, success and syntax-highlighting palettes), unless the user explicitly asks to redesign those semantics.
- Preserve purpose-built game palettes where color communicates game state, progression or tile values (for example the traditional-color progression in Meet2048). Theme the surrounding board, controls and overlays with INA tokens, but do not replace the game's value colors with the site's master color.
- A standalone slide player or embedded interactive experience may have its own deliberate visual system. Treat it as an embedded application and leave its internal palette alone unless the user explicitly includes it in the requested scope.
- If an illustration contains a separate UI surface (such as a tooltip or speech bubble), theme that surface only when it is part of the site's interface; do not recolor the illustrated subject itself.

## 3.1 Responsive design across devices and orientations

Responsive behavior is a site-wide design requirement, not an optional mobile polish pass. It applies to **every user-facing page, section, component, interaction and animated scene** in INA 隐雅博客.

### Required device and orientation coverage

- Support phones, tablets and desktop computers. Do not treat a single phone width and a single desktop width as sufficient coverage.
- Support both portrait and landscape orientations wherever the device/browser can use them. A layout that works only in portrait is incomplete; landscape must not produce clipped content, unusable controls or broken composition.
- Apply this requirement across the complete site, including (but not limited to) the homepage, homepage story animation, navigation, Story, Photos, article lists, article details, Guestbook, article comment areas, embedded widgets, dialogs, menus, forms, galleries and all future sections.
- Responsive behavior must preserve the intended content, hierarchy, visual identity and functionality. Do not hide meaningful content or controls merely to avoid solving a layout problem.

### Layout and content adaptation

- Use fluid layouts and content-appropriate breakpoints. Let columns, grids, spacing, typography and media sizing adapt to the available viewport instead of relying on fixed desktop dimensions.
- Reflow multi-column compositions naturally on narrow screens; use the available width effectively on tablets and desktops without stretching content beyond comfortable reading measures.
- Keep headings, paragraphs, metadata, buttons and navigation readable and reachable. Allow natural text wrapping; prevent premature wrapping, clipped text, horizontal page overflow and overlapping elements.
- Ensure images and media retain their intended subject and aspect relationship. Choose responsive sizing or a deliberate alternate composition rather than destructive cropping or distortion.
- Keep touch targets usable on touch devices and pointer/keyboard interaction usable on computers. Menus, controls, forms, galleries and interactive content must remain operable in both orientations.
- Respect safe areas and viewport changes on mobile devices. Avoid layouts that depend on a fixed viewport height when browser chrome or device rotation can change the available space.

### Homepage animation and scene adaptation

The homepage story-stage animation is a first-class responsive experience and must be designed and verified for phone, tablet and desktop viewports in both portrait and landscape orientations.

- Adapt scene composition to the available aspect ratio. Do not merely scale down a wide scene or crop its sides/top/bottom to force it into a portrait viewport.
- Preserve the narrative focal point and the spatial relationships among the lead characters, other characters, scenery and moving objects. Recompose positions, spacing, camera framing and motion paths when the aspect ratio changes.
- Keep the male and female lead silhouettes visually unchanged and recognizable in every viewport and orientation. Responsive adaptation may change their placement, scale as required for legibility, staging and camera framing, but must not redesign their established shapes, proportions, clothing silhouettes or signature features.
- Keep all meaningful animation elements inside the visible scene bounds. Motion paths, entrances/exits, vehicles, birds, sun, decorations, captions and other moving elements must not disappear off-screen or collide unintentionally after rotation or resizing.
- Ensure animation timing, movement distances and visual hierarchy remain coherent at different viewport sizes. Do not let text overlap characters or important scene elements.
- If portrait and landscape require different staging, create intentional responsive compositions that tell the same story and preserve the scene's defining visual idea. Do not invent unrelated content simply to fill a different aspect ratio.
- Keep the scene composition horizontally balanced and aligned within the available viewport. Use the screen width deliberately; avoid unexplained lateral offsets, accidental empty bands or large unused side spaces. Reposition and recompose scene elements for each aspect ratio rather than stretching the artwork.
- On narrow portrait screens, create a deliberate portrait composition; on wide landscape screens, use the available width without leaving the scene awkwardly compressed in the center. Preserve visual balance and the narrative focal point in both orientations.
- Account for reduced-motion preferences where the implementation supports them; preserve the scene's meaning when motion is reduced.

### Verification and acceptance

A responsive task is not complete because CSS media queries exist or because one screenshot looks correct. Verify the actual rendered experience at representative phone, tablet and desktop sizes, in both portrait and landscape orientations. At minimum:

1. Check the homepage and every page/component affected by the change.
2. Check portrait and landscape behavior, including after rotating the device or resizing the browser.
3. Check text wrapping, image framing, scene composition, animation bounds, navigation, touch targets, controls and horizontal overflow.
4. Check both light and dark themes at the relevant viewport sizes.
5. Where a physical device is unavailable, use browser/device emulation and state that limitation accurately; do not claim physical-device verification.
6. Record which viewport classes and orientations were actually tested. If any combination could not be tested, report it explicitly rather than marking full responsive acceptance.

The acceptance target is a coherent, usable and visually intentional experience across **phone + tablet + desktop × portrait + landscape**, not a single desktop layout with a narrow-screen fallback.

## 4. Typography

Current site font intent in `src/styles/global.css`:

- Chinese and general UI: Inter with Noto Sans SC / PingFang SC / Microsoft YaHei fallbacks.
- Latin display headings: Iowan Old Style, Baskerville, Times New Roman, Songti SC, STSong, serif fallbacks.
- Numeric and code-like data: GeistMono, SFMono-Regular, Consolas, monospace fallbacks.

Rules:

- Keep Simplified Chinese as the default Chinese script.
- Use display serif sparingly for editorial headings; use the sans-serif stack for navigation, controls and body copy.
- Use tabular/lining numerals for dates, counts and measurements where alignment matters.
- Do not reduce font size merely to force a heading onto one line.
- Short article titles should not wrap prematurely. Inspect the actual container width, intrinsic sizing, flex/grid constraints, word-breaking and CSS wrapping rules before changing typography.
- Long titles may wrap naturally when they genuinely exceed the available width.
- Preserve readable line height and adequate contrast in both themes.

## 5. Component language

Apply the same design logic across:

- Header and navigation, including the full label **Guestbook** and its `/guestbook` destination.
- Homepage modules, dashboard tiles, cards and photo frames.
- Article list, article detail, title, metadata, tags, cover images and reading controls.
- Guestbook page-owned surfaces and layout, including its page title, spacing container and surrounding background.
- Article pages and comment sections, including the user-facing visual layer of third-party comment engines such as Twikoo.
- Theme toggle, search, icons, focus states, dividers and scrollbars.

Component guidance:

- Use restrained accents from the active INA palette for active, hover and focus states.
- Use surfaces and text colors derived from the active palette while maintaining readable contrast.
- Keep icon family, optical weight, alignment and stroke style consistent.
- Buttons should have clear hierarchy and accessible contrast, without changing established geometry unless explicitly requested.
- Buttons with different action priority must be visually distinguishable. In Twikoo comment actions, **Send** is the primary filled INA action; **Preview** is secondary and must use a visibly softer surface. Preserve button dimensions and interaction behavior.
- Preserve visitor-uploaded avatar geometry unless explicitly requested otherwise. On the Guestbook, generated fallback/cartoon avatars must use a square silhouette to match the established square comment-avatar treatment; mark and style only the generated fallback avatar, not user-uploaded avatars or unrelated profile images.
- Guestbook and article comments are both part of the site-wide visual identity, including their third-party-rendered controls and content surfaces. Do not leave one visually unrelated to the other; also respect a request that explicitly scopes a change to only one of them.
- Photo framing may use a subtle edge and palette-derived shadow, but photographs themselves should retain their natural colors.

### Article covers and inline illustrations

Images are part of the article's editorial meaning, not decorative filler. Apply these rules whenever selecting, creating, editing or publishing an article cover or an in-article image:

- **Authentic material first.** Prefer real photographs, real-world scenes, documentary/editorial imagery, original photographs and other genuine visual sources. Use a generated or self-created illustration only when authentic material is unavailable, unsuitable or cannot communicate the article's subject clearly.
- **Keep image treatment restrained.** If an image needs adaptation, adjust its color tone, exposure, light, framing or composition only as much as necessary to harmonize with INA. Preserve recognizable details, subject identity and the truth of the depicted scene. Never imply that a staged, edited or illustrative image is documentary evidence.
- **Text on images is the exception.** For a cover or illustration created in-house, do not routinely place titles, captions, slogans, dates, logos or decorative typography inside the image. Let the visual subject and composition communicate the idea. Add text only when it is genuinely necessary for comprehension, context or a specific editorial purpose; if used, keep it minimal, legible and integrated rather than turning the image into a poster or text card.
- **Give every article its own visual.** Choose a distinct cover image for each article, and select in-article images individually according to that article's actual subject and narrative. Do not reuse one generic image across different articles merely to maintain a uniform look. A consistent INA treatment should come from restrained color, light and compositional judgment—not repeated imagery.
- **Relevance before decoration.** Every image must support the article's subject, argument, atmosphere or a specific passage. Avoid unrelated stock imagery, generic AI visuals and ornamental pictures that add no editorial meaning. Do not invent details that could misrepresent a real person, place, event or experience.
- **Respect provenance.** For externally sourced material, verify the source and usage license, and provide attribution or license information where required. Do not present an image as the user's own photograph when it is not.
- **Keep covers and body images distinct in purpose.** A cover should establish the article's overall subject and atmosphere; an inline image should support the passage where it appears. Do not use a cover merely as a repeated filler image throughout the article.

### Article tags and REC recommendation marker

- Every published article must have **exactly two content tags** in its frontmatter `tags` array. Choose the two most specific, useful topics that accurately describe the article; avoid redundant, overly broad or decorative tags.
- The `REC` marker is a separate recommendation indicator driven by the article's `recommend` field and `POSTS_CONFIG.recommendText`. It is not a content tag, does not count toward the two-tag limit, and must not be inserted into the `tags` array.
- All content tags use one shared icon: the Lucide `tag` icon. Never assign different icons according to tag names. Keep the icon's size, stroke weight, alignment and INA semantic color consistent wherever article tags appear.
- Keep tag names themselves meaningful and readable. The shared icon is a visual marker only; do not add extra pictograms, emoji or decorative icon backgrounds to individual tags.
- When editing or publishing an article, inspect its frontmatter and ensure there are exactly two content tags. If the article currently has more than two, retain the two most relevant tags; if it has fewer, add only tags supported by the article's actual subject. Never invent a tag merely to satisfy the count.
- Apply the same two-tag rule and shared icon to article detail pages and article cards. Do not change tag routes, tag names, filtering behavior or the separate REC recommendation treatment as a side effect.

### Homepage story-stage character silhouettes

The homepage animated story has two recurring lead characters: the male lead and the female lead. Their existing silhouettes are fixed character-design assets and must remain visually recognizable and stylistically consistent across all scenes and future animation work.

- Preserve the established male and female silhouette designs in `src/components/base/StoryStage.astro`. Treat the existing male body/head contour and the female body/hair contour as canonical character shapes, not disposable scene-specific drawings.
- Do not redesign, replace, reinterpret or casually redraw either character. Preserve their recognizable head shapes, hairstyles, body contours, clothing silhouette, signature accessories and established visual character. In particular, retain the female lead's characteristic small crossbody bag where the scene calls for it, and preserve the established relative height relationship.
- Keep both characters within the same established illustration language: clean, restrained, elegant silhouettes with coherent proportions and consistent visual weight. Their rendering must remain compatible with the active INA palette and the surrounding scene illustration; avoid unrelated cartoon styles, exaggerated anatomy, photorealism or decorative detail that changes their identity.
- Animation may freely develop the story: new scenes, settings, events, gestures, expressions conveyed through posture, interactions, camera composition, pacing and narrative transitions are allowed when they fit the real story context and INA aesthetics.
- New characters may be designed and added when the story requires them. They are additional cast members only: never use a newly designed character to replace, stand in for or visually substitute either established male or female lead.
- The two established lead silhouettes remain fixed assets unless the user explicitly authorizes changing their designs. Adding new characters does not grant permission to alter or replace either lead.
- For new actions, animate the existing character models through pose, limb movement, position, orientation and scene staging. Do not alter the underlying character design to fit a temporary action. Any necessary transformation must preserve the original silhouette identity and proportions.
- Do not confuse character-design continuity with narrative restrictions: the story is allowed to evolve creatively; only the two lead characters' established visual identities are fixed.
- Before changing the homepage animation, inspect the current character construction and compare the proposed result against the existing silhouettes. Afterward, verify both characters remain recognizable in every affected scene and at mobile and desktop sizes.

### Story chapter headings

- In the Story page, each chapter index (for example, “01”) must sit inline immediately before its chapter title (for example, “初秋相遇”); never render the index as a separate line above the title.
- Set the chapter index to exactly the same font size as its chapter title. It may use a different weight or the primary brand color for distinction, but must not be smaller or larger. Align both on a shared baseline and preserve natural wrapping on narrow screens.
- Keep the chapter title as the primary typographic focus. Do not change chapter content, sequence, spacing or animation when fixing this label treatment.

### Photos subtitle Day counter

The **Day** label and its live numeric count mark an emotionally significant shared date. Treat this as a small commemorative date plaque, not a generic pill badge or dashboard chip.

- Use a compact, softly squared plaque with a fine border, a barely tinted surface and a restrained inset hairline. Avoid fully rounded capsule geometry.
- Begin with a refined commemorative icon: a delicate heart outline paired with a tiny star accent, rendered as a restrained line icon. Follow it with a small uppercase “DAY” label and a larger, confident serif numeral. Keep “DAY” and the number close together with a compact natural gap; do not insert a vertical divider or other separator. The number is the focal point; the icon is only a quiet accent.
- Keep the plaque inline before the Photos subtitle and optically aligned with its baseline. Maintain compact dimensions so it reads as a refined date insignia rather than a button or card.
- Use existing INA semantic tokens with controlled transparency. No unrelated colors, heavy gradients, metallic gloss, glow or oversized padding.
- Preserve the existing start date, Beijing-date calculation and counting meaning. Keep `data-days-since` on the wrapper and update only the dedicated `[data-days-value]` element; never replace the wrapper's `textContent`, because that would destroy its internal ornament and typography.
- Check contrast in light and dark themes and natural alignment/wrapping on mobile and desktop.
- This specific Day plaque is an intentional commemorative exception; it does not authorize similar decoration for ordinary dates, counts or metadata elsewhere.
- Inspect the actual Photos page markup and effective styles before editing. Do not alter unrelated PageTitle styling or the Photos subtitle layout.

### Inline metadata, counters and standalone labels

Apply one coherent INA visual language to dates, counts, statistics, metadata, tags, badges and status labels throughout the site.

- Numeric counters and ordinary metadata (for example Day counts, photo totals, dates, reading counts and social statistics) are typographic information, not decorative UI controls. Prefer inline text, the established numeric font and tabular numerals; use restrained emphasis from the active palette where appropriate.
- Do not wrap ordinary metadata or counts in independent pills, capsules, filled chips, mini-cards or colored icon tiles merely to make them stand out. Keep icons and values aligned naturally with surrounding text.
- Semantic interactive tags may remain visually identifiable as links, and genuine status/recommendation badges may retain a compact treatment when it improves meaning. They must use the INA semantic tokens and a consistent type scale, border weight, spacing and hover language; never introduce a one-off palette or unrelated decorative treatment.
- Progress indicators, timelines and data visualizations should use the existing INA tokens rather than unrelated hard-coded colors or gradients.
- Preserve meaning, accessibility, interaction, responsive behavior and the information hierarchy. Unify the skin; do not flatten distinct functions into identical components.
- During a site-wide audit, search shared components and page-specific markup for duplicated badge/chip/counter styles, inspect effective CSS and all theme overrides, then fix the shared source where possible.

## 6. Mandatory implementation workflow

Before editing:

1. Identify the exact page/component and the requested scope.
2. Inspect the actual source files, imports, DOM structure and existing CSS selectors.
3. Trace CSS specificity, source order, theme overrides and responsive breakpoints.
4. Confirm whether the target is shared by other pages (for example, a shared comment component).
5. Record what must not change. For color-only work, explicitly preserve geometry and behavior.

While editing:

1. Make the smallest complete change that meets the request.
2. Prefer existing semantic tokens and component classes.
3. Scope selectors narrowly; avoid broad selectors that unexpectedly recolor unrelated controls.
4. Add both light and dark states when applicable.
5. Do not invent class names or assume a selector matches. Verify it against the actual markup.
6. Do not duplicate CSS overrides as a quick fix. Locate and correct the effective rule.
7. Do not change unrelated files, copy, content, routes or functionality.

After editing:

1. Review the diff and confirm every changed line is within scope.
2. Run the available formatter, type check, lint and/or production build when the environment permits.
3. Check desktop and mobile, light and dark themes, hover/focus/active/disabled states.
4. Inspect the actual rendered result or computed styles when possible; source code alone does not prove the browser result.
5. Check headings for premature wrapping, overflow and clipped content.
6. Check images for distortion, unwanted filters and poor crop.
7. Report what was verified and what could not be verified. Never claim a visual check or build passed if it was not run.

## 7. Publishing and deployment discipline

- Do not deploy or publish unless the user asks.
- When asked to publish, distinguish clearly between: file edited, GitHub commit created, deployment started, deployment succeeded, and production site verified.
- A GitHub commit alone does **not** prove Cloudflare Pages deployment has completed.
- Verify the deployment's commit SHA/status where access is available. If deployment status cannot be checked, say so plainly.
- Never invent preview URLs, deployment IDs, build results or production effects.
- Preserve existing project configuration and deployment settings unless the user explicitly asks to change them.

## 8. User communication

- Respond in Simplified Chinese unless asked otherwise.
- Be direct and precise. Separate verified facts from assumptions.
- If uncertain, say what is unknown instead of filling gaps.
- Explain the exact files and scope changed; do not bury regressions or limitations.
- Do not ask the user to repeat information already present in the repository or current task context.

## 9. Invocation examples

- “使用 INA 美学 Skill，审查首页视觉并提出问题清单，先不要修改。”
- “使用 INA 美学 Skill，将全站主色切换为翡翠绿，保持浅色/深色主题协调。”
- “使用 INA 美学 Skill，统一 Guestbook 与文章评论区的视觉主题；保留 Twikoo 结构和功能，使用 INA 语义色彩变量。”
- “使用 INA 美学 Skill，只调整评论按钮颜色，不改变头像、尺寸、圆角和布局。”
- “使用 INA 美学 Skill，检查文章标题提前换行的原因并修复。”
- “使用 INA 美学 Skill，检查深浅主题的一致性，先报告，不要上线。”
