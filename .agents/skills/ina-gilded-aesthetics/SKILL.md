---
name: ina-gilded-aesthetics
description: Apply and maintain the INA 美学 visual design system across INA 隐雅博客 pages and components. Use for visual audits, styling, master-color palettes, typography, navigation, cards, article pages, the Guestbook outer page, responsive behavior, and light/dark theme consistency; exclude third-party component internals from first-phase palette changes.
---

# INA 美学 Skill

## 1. Purpose and identity

This Skill is the canonical visual-design and implementation standard for **INA 隐雅博客**.

- Official Skill name: **INA 美学 Skill**
- English name: **INA Aesthetics Skill**
- Skill identifier: `ina-gilded-aesthetics` (stable internal path/identifier; not the displayed Skill name)
- Brand spelling: **INA**. The Chinese name is **隐雅** (never 阴雅).
- Brand character: 东方雅韵、温润、精致、克制的华丽感；有辨识度，耐看，不俗艳。
- Brand phrase: **大隐隐于市，至雅存于心。**
- English phrase: **Hidden in the World, Grace Within.**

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
5. **Real assets stay real.** Do not recolor, distort, crop destructively or add filters to photographs unless explicitly requested. Preserve the original character of user-provided images.

### Image composition and cover fitting

- **Subject integrity takes priority over filling a frame.** Do not crop away meaningful parts of a photograph's main subject (for example, a flower, person, building or other focal object) merely to fill a fixed-ratio container.
- Inspect the source image's orientation, aspect ratio and focal composition before choosing its fitting behavior. Do not assume every editorial image is a landscape 16:9/1.9:1 asset.
- Prefer `object-contain` when the complete subject or original composition must remain visible. Use a restrained INA semantic surface or quiet frame behind the image to handle any remaining space; do not stretch or distort the image.
- Use `object-cover` only when the crop is intentional and demonstrably preserves the complete meaningful subject and the photograph's visual intent. Check the actual focal area at desktop and mobile sizes.
- Do not solve a crop problem by changing the original image, applying filters, or altering unrelated layout. If the design requires a crop, use a deliberate focal position only when it keeps the subject intact.
- Apply this rule consistently to article covers, cards, photo galleries and other image containers; choose the fitting mode per image and context rather than imposing one global mode.
6. **Responsive by default.** Check mobile and desktop layouts; do not solve wrapping issues by shrinking text without evidence.
7. **Light and dark themes are a matched pair.** Every meaningful component state must remain legible and branded in both themes.
8. **No unrelated regressions.** Change only the requested scope. Do not silently alter avatar shape, button dimensions, radii, spacing, layout, animation or component behavior during a color-only task.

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

When editing theme variables, inspect the complete cascade in `src/styles/global.css`. This file has historical and later override blocks; do not assume the first declaration is effective. Avoid adding another duplicate token block. Consolidate only when explicitly requested and after verifying every dependent component.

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

### Twikoo legacy color reference (out of first-phase scope)

The following values document the existing Twikoo skin only. They are not part of the master-color token system and must remain untouched during first-phase palette changes. The current color-only Twikoo styling in `src/styles/global.css` uses these established values:

- Light text: `#332719`; secondary text: `#8B765B`
- Light comment surface: `#FFFCF6`; reply surface: `#F5EDE0`
- Light input border: `#D8C29D`
- Button background: `#8B642F`; hover: `#A77D43`
- Button text: `#FFF9EF`; border: `#C6A46A`
- Dark text: `#E9DDC8`; secondary text: `#BBA98C`
- Dark comment surface: `#28221A`; reply surface: `#332A1F`
- Dark button background: `#D0AE70`; hover: `#E1C18A`

For a separately authorized **Twikoo color-only** request outside the first-phase palette scope, modify color-related declarations only (for example `color`, `background-color`, `border-color`, `fill`). Do not change avatar shape, width/height, padding, margin, border radius, gap, display, position, flex/grid rules, transforms, animation or DOM structure.

### First-phase scope boundary

The first phase of the master-color system covers **INA-owned code and components only**:

- Include the homepage, navigation, Dashboard, article lists and article details, Photos and its timeline, and the Guestbook page's own outer layout and visual surfaces.
- The Guestbook page is included. Its page background, title, wrappers and INA-owned elements must follow the active semantic palette.
- Exclude Twikoo internals, including its comment cards, editor, avatars, buttons and internal metadata. Do not change Twikoo selectors or hard-coded Twikoo colors as part of this phase.
- Also exclude third-party plugins, embedded applications and externally hosted website components.
- Do not change layout, avatar shape, component dimensions, spacing, radii, imagery or interaction behavior as a side effect of palette work.

If a third-party component is visually embedded inside an included page, theme only the INA-owned container around it; leave the third-party component's own internals untouched.

### Color ownership: interface versus illustration

- INA-owned interface colors must use the semantic palette: page/surface backgrounds, text, borders, controls, tooltips, image-frame surfaces, timeline outlines and elevation shadows.
- Use `--shadow-color` for theme-aware shadows; do not leave component shadows tied to a fixed hue or invert them into pale shadows in dark mode.
- Preserve intentional artwork palettes in authored SVG illustrations and animated scenes (for example, character skin/clothing, flowers, props, game icon artwork and story-scene lighting). These are illustration colors, not interface palette tokens. Do not flatten or recolor them when switching the site's master color.
- Preserve semantic status colors where their meaning depends on the status (for example warning, caution, error, success and syntax-highlighting palettes), unless the user explicitly asks to redesign those semantics.
- Preserve purpose-built game palettes where color communicates game state, progression or tile values (for example the traditional-color progression in Meet2048). Theme the surrounding board, controls and overlays with INA tokens, but do not replace the game's value colors with the site's master color.
- A standalone slide player or embedded interactive experience may have its own deliberate visual system. Treat it as an embedded application and leave its internal palette alone unless the user explicitly includes it in the requested scope.
- If an illustration contains a separate UI surface (such as a tooltip or speech bubble), theme that surface only when it is part of the site's interface; do not recolor the illustrated subject itself.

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
- Article pages and other INA-owned comment-section wrappers, but not third-party comment-engine internals.
- Theme toggle, search, icons, focus states, dividers and scrollbars.

Component guidance:

- Use restrained accents from the active INA palette for active, hover and focus states.
- Use surfaces and text colors derived from the active palette while maintaining readable contrast.
- Keep icon family, optical weight, alignment and stroke style consistent.
- Buttons should have clear hierarchy and accessible contrast, without changing established geometry unless explicitly requested.
- Buttons with different action priority must be visually distinguishable. In Twikoo comment actions, **Send** is the primary filled INA action; **Preview** is secondary and must use a visibly softer surface. Preserve button dimensions and interaction behavior.
- Preserve visitor-uploaded avatar geometry unless explicitly requested otherwise. On the Guestbook, generated fallback/cartoon avatars must use a square silhouette to match the established square comment-avatar treatment; mark and style only the generated fallback avatar, not user-uploaded avatars or unrelated profile images.
- Guestbook and article comments are both part of the site-wide visual identity. Do not leave one visually unrelated to the other; also respect a request that explicitly scopes a change to only one of them.
- Photo framing may use a subtle edge and palette-derived shadow, but photographs themselves should retain their natural colors.

### Article tags and REC recommendation marker

- Every published article must have **exactly two content tags** in its frontmatter `tags` array. Choose the two most specific, useful topics that accurately describe the article; avoid redundant, overly broad or decorative tags.
- The `REC` marker is a separate recommendation indicator driven by the article's `recommend` field and `POSTS_CONFIG.recommendText`. It is not a content tag, does not count toward the two-tag limit, and must not be inserted into the `tags` array.
- All content tags use one shared icon: the Lucide `tag` icon. Never assign different icons according to tag names. Keep the icon's size, stroke weight, alignment and INA semantic color consistent wherever article tags appear.
- Keep tag names themselves meaningful and readable. The shared icon is a visual marker only; do not add extra pictograms, emoji or decorative icon backgrounds to individual tags.
- When editing or publishing an article, inspect its frontmatter and ensure there are exactly two content tags. If the article currently has more than two, retain the two most relevant tags; if it has fewer, add only tags supported by the article's actual subject. Never invent a tag merely to satisfy the count.
- Apply the same two-tag rule and shared icon to article detail pages and article cards. Do not change tag routes, tag names, filtering behavior or the separate REC recommendation treatment as a side effect.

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
- “使用 INA 美学 Skill，统一 Guestbook 页面外层配色；不要修改 Twikoo 内部样式。”
- “使用 INA 美学 Skill，只调整评论按钮颜色，不改变头像、尺寸、圆角和布局。”
- “使用 INA 美学 Skill，检查文章标题提前换行的原因并修复。”
- “使用 INA 美学 Skill，检查深浅主题的一致性，先报告，不要上线。”
