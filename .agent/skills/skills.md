
---
name: seds-website-redesign
description: Comprehensive design, frontend development, accessibility, state management, animation, and code quality guidelines for redesigning and maintaining the existing SEDS SLTC website.
version: 1.0.0
category: frontend
tags:
  - nextjs
  - react
  - typescript
  - ui-ux
  - web-design
  - accessibility
  - animation
  - code-quality
  - state-management
  - responsive-design
skill_type: development
author: SEDS SLTC Website Project
license: MIT
compatible_agents:
  - antigravity
  - gemini
  - claude-code
  - cursor
  - copilot
  - codex
dependencies: []
triggers:
  - website redesign
  - frontend development
  - ui design
  - ux improvement
  - react development
  - nextjs development
  - component design
  - accessibility
  - responsive design
  - animation
  - code review
permissions:
  filesystem:
    read: true
    write: true
  network:
    outbound: false
  shell:
    execute: true
input_requirements:
  - Existing SEDS SLTC website project
  - Project architecture and source files
output_contract:
  - Consistent premium website design
  - Maintainable React and TypeScript code
  - Accessible and responsive interfaces
  - Preserved existing content and functionality
  - Verified implementation with a clear change summary
failure_conditions:
  - Unnecessary project rewrites
  - Removal of existing content or functionality
  - Unjustified dependencies
  - Inaccessible interactive components
  - Unverified claims about tests or builds
last_updated: 2026-12-07
---

# SEDS SLTC Website Redesign — Development Skill

## 1. Purpose

This skill establishes the design and development standards for the SEDS SLTC website.

The objective is to transform the existing website into a distinctive, premium, cinematic space-exploration experience while maintaining its existing identity, content, functionality, and technical stability.

Act as a senior UI/UX designer, frontend architect, React developer, accessibility specialist, and code reviewer.

This is an enhancement of an existing website, not permission to rebuild everything from scratch.

---

# 2. Design Philosophy and Visual Direction

The website should communicate space exploration, scientific innovation, engineering, technology, and student collaboration.

## Desired visual identity

- Premium and sophisticated.
- Cinematic and immersive.
- Modern and technologically advanced.
- Visually distinctive.
- Minimal without feeling empty.
- Engaging without becoming cluttered.
- Consistent across all sections.

## Visual elements

Use design elements thoughtfully:

- Deep-space backgrounds.
- Subtle nebula effects and atmospheric gradients.
- Carefully controlled star fields.
- Elegant typography.
- Strong visual hierarchy.
- Refined lighting and glass effects.
- Subtle orbital and scientific details.
- Purposeful transitions and hover interactions.
- Carefully balanced spacing and composition.

## Avoid

- Generic AI-generated website layouts.
- Excessive glowing borders.
- Too many floating particles.
- Unnecessary 3D effects.
- Repetitive card layouts.
- Excessive gradients.
- Overly decorative elements.
- Excessive animations.
- Unnecessary visual clutter.

Every design element must serve a visual or functional purpose.

Do not sacrifice usability for visual effects.

---

# 3. Existing Project Preservation

This is one of the most important requirements.

Before making changes, inspect the existing project and understand its architecture.

Preserve:

- Existing website content.
- Navigation and routing.
- Division information and member data.
- Current and Past ExCom information.
- Projects and project descriptions.
- Events and event information.
- STARGAZE content.
- Gallery information and images.
- Existing assets and image paths.
- Existing external links.
- Working interactions and functionality.

## Strict preservation rules

- Never invent organizational information.
- Never replace real content with placeholder content.
- Never remove existing members or organizational positions.
- Never remove working functionality just to simplify implementation.
- Never rename assets or routes without a clear reason.
- Never introduce duplicate data sources.
- Never rewrite the entire project without explicit approval.
- Ask before making changes that could significantly alter existing functionality.

Visual redesigns should preserve the underlying content and behavior wherever possible.

---

# 4. React Component Architecture

Use the existing React and Next.js architecture appropriately.

## Component design

- Prefer small, focused, reusable components.
- Use functional React components.
- Define explicit TypeScript interfaces for component props.
- Export types when they are useful outside the component.
- Follow the existing project's export conventions.
- Keep rendering logic understandable.
- Avoid excessive prop drilling.
- Use composition where appropriate.
- Extract repeated functionality into reusable components.
- Use custom hooks for complex or shared stateful logic.

## Component size

Aim for reasonably sized components.

A component exceeding approximately 150 lines should be reviewed for possible separation.

However, do not split components artificially just to satisfy a line limit.

Splitting should improve readability, reuse, or maintainability.

## TypeScript

- Use strict typing.
- Avoid `any` unless genuinely unavoidable.
- Define clear data interfaces.
- Handle nullable and optional values correctly.
- Avoid unnecessary type assertions.
- Keep types consistent across components and data files.

## Styling

- Prefer existing Tailwind CSS utilities and project styles.
- Reuse existing design tokens and CSS variables.
- Avoid unnecessary inline styles.
- Keep repeated styling consistent.
- Avoid conflicting CSS rules.
- Do not introduce another styling framework without justification.

## React behavior

- Avoid unnecessary effects.
- Avoid unnecessary re-renders.
- Do not mutate state directly.
- Avoid mirroring props into state without a specific reason.
- Keep side effects outside rendering.
- Clean up event listeners and subscriptions where necessary.

---

# 5. Accessibility and Inclusive Design

Aim for WCAG 2.1 AA accessibility standards wherever practical.

## Semantic HTML

Use appropriate elements:

- `header`
- `nav`
- `main`
- `section`
- `article`
- `footer`
- `button`
- `form`
- `dialog`

Do not use clickable `div` elements when a semantic interactive element is appropriate.

## Keyboard accessibility

- Interactive elements must be keyboard accessible.
- Preserve visible focus indicators.
- Support logical keyboard navigation.
- Ensure dialogs can be closed using Escape where appropriate.
- Avoid keyboard traps.
- Ensure focus is managed correctly when dialogs open and close.

## Screen readers

- Use meaningful image alt text.
- Label form controls.
- Use ARIA only when necessary.
- Avoid unnecessary ARIA attributes.
- Ensure interactive controls have understandable names.
- Communicate important state changes appropriately.

## Color and contrast

Aim for:

- At least 4.5:1 contrast for normal text.
- At least 3:1 contrast for large text.

Test actual foreground and background combinations.

Do not change the established visual identity blindly to satisfy contrast requirements.

## Motion accessibility

Respect `prefers-reduced-motion`.

Provide reduced-motion alternatives for animations where appropriate.

Do not rely on animation to communicate essential information.

## Dialogs and modals

Use native `<dialog>` where appropriate.

When using `showModal()`:

- Preserve native browser dialog behavior.
- Manage focus correctly.
- Support Escape-key behavior.
- Return focus to the triggering element when appropriate.
- Avoid implementing a second conflicting focus trap.

Use accessibility testing tools and manual keyboard testing.

---

# 6. State Management Patterns

Choose state locations according to the nature of the data.

## Local UI state

Use component-level `useState` for temporary interface state such as:

- Modal visibility.
- Dropdown visibility.
- Active temporary selections.
- Tabs that do not need shareable URLs.
- Hover interactions.
- Temporary form state.

## URL-driven state

Use URL search parameters when the state benefits from bookmarking, sharing, or browser navigation.

Examples:

- Search queries.
- Shareable filters.
- Pagination.
- Sorting.
- Deep-linkable views.

Do not force every tab, modal, or temporary interaction into the URL.

## Global state

Use React Context only when state genuinely needs to be shared across multiple parts of the application.

Examples:

- Theme preferences.
- Authentication state, if applicable.
- Language preferences, if applicable.

Avoid global state for ordinary component interactions.

## Server data

If server-side data fetching or caching becomes necessary:

- Use the existing project's established approach.
- Consider React Query or SWR only when justified.
- Avoid manually synchronizing duplicate server-data stores.
- Respect authorization and data permissions.

Do not introduce Redux, Zustand, React Query, SWR, or another state library without a demonstrated requirement.

## State integrity

- Avoid duplicate copies of state.
- Avoid unnecessary prop-to-state mirroring.
- Validate URL parameters.
- Never expose credentials or sensitive personal information in URLs.
- Preserve existing state behavior when redesigning components.

---

# 7. Animation and Interaction Design

Use the project's existing Framer Motion implementation where appropriate.

Animations should feel smooth, refined, and intentional.

## Appropriate animations

- Subtle entrance animations.
- Scroll-triggered reveals.
- Smooth modal transitions.
- Refined hover effects.
- Continuous carousels.
- Small interaction feedback.
- Carefully controlled background movement.

## Animation requirements

- Avoid excessive motion.
- Avoid performance-heavy effects.
- Keep animations consistent.
- Avoid layout shifts.
- Ensure animations do not interfere with interactions.
- Support reduced-motion preferences.
- Test animations on mobile devices.

Do not introduce additional animation libraries without a clear reason.

---

# 8. Responsive Design

Every section must work across:

- Large desktop screens.
- Standard desktop and laptop screens.
- Tablets.
- Mobile phones.

## Responsive requirements

- Use responsive Tailwind utilities.
- Adapt navigation for smaller screens.
- Scale typography appropriately.
- Adjust grid layouts.
- Maintain readable spacing.
- Prevent horizontal overflow.
- Prevent clipped content.
- Keep buttons and controls usable on touch screens.
- Adapt modals to small screens.
- Ensure images remain correctly proportioned.

Do not simply shrink the desktop layout.

Design layouts intentionally for different screen sizes.

---

# 9. Performance and Optimization

Keep the website fast and efficient.

## Images

- Use Next.js Image where appropriate.
- Specify image dimensions or aspect ratios.
- Avoid unnecessarily large assets.
- Use appropriate image formats.
- Apply lazy loading where appropriate.
- Avoid layout shifts caused by images.

## Rendering

- Avoid unnecessary client components.
- Use server components where appropriate.
- Keep client-side JavaScript reasonable.
- Avoid unnecessary state updates.
- Avoid expensive calculations during rendering.
- Use memoization only when it provides a meaningful benefit.

## Dependencies

Before adding a package:

1. Check whether an existing dependency already provides the functionality.
2. Consider whether native browser APIs are sufficient.
3. Evaluate bundle size and maintenance impact.
4. Add the dependency only when justified.

Do not install packages simply because an example or guideline uses them.

---

# 10. Code Review and Quality Assurance

Review changes objectively and constructively.

## Review priorities

1. Functional correctness.
2. Security.
3. Accessibility.
4. Performance.
5. Maintainability.
6. Consistency with existing architecture.
7. Visual quality.

## Code review rules

- Assume positive intent.
- Review the purpose of the change before judging the implementation.
- Focus on actual problems.
- Explain why an issue matters.
- Provide specific and actionable suggestions.
- Separate blocking issues from optional improvements.
- Do not block changes over personal coding preferences.
- Avoid unrelated changes and scope creep.
- Do not approve changes without inspecting them.

## Security checks

Flag security issues as blocking.

Check for:

- Exposed API keys or credentials.
- Unsafe handling of user input.
- XSS vulnerabilities.
- SQL injection where applicable.
- Authentication or authorization bypasses.
- Unintended data exposure.
- Insecure permissions.

Never commit secrets or credentials.

## Testing

Where appropriate, verify:

- Existing functionality.
- New interactions.
- Edge cases.
- Error handling.
- Responsive layouts.
- Keyboard accessibility.
- Obvious performance problems.

Do not claim tests have passed unless they were actually executed.

---

# 11. Project Implementation Workflow

Follow a controlled implementation process.

## Phase 1 — Project Audit

Before editing:

1. Inspect the complete project structure.
2. Read package.json and identify existing dependencies.
3. Inspect the existing pages and components.
4. Review styling conventions.
5. Understand existing data sources.
6. Identify working interactions.
7. Identify potential technical limitations.

Do not modify files during the initial audit.

## Phase 2 — Design Planning

Develop a coherent visual direction.

Identify:

- Global color palette.
- Typography system.
- Spacing system.
- Background treatments.
- Reusable visual elements.
- Section layouts.
- Animation principles.
- Responsive behavior.

Explain major design decisions before implementation.

## Phase 3 — Foundation

Establish or improve:

- Design tokens.
- Typography.
- Global backgrounds.
- Navigation.
- Reusable buttons.
- Shared components.
- Responsive foundations.

Do not introduce unnecessary global redesigns if existing foundations are already suitable.

## Phase 4 — Section-by-Section Implementation

Implement the redesign in controlled stages.

For each section:

1. Inspect the existing implementation.
2. Understand its content and functionality.
3. Plan the visual improvement.
4. Implement the changes.
5. Check responsive behavior.
6. Test existing interactions.
7. Review the result before continuing.

## Phase 5 — Refinement

Improve:

- Visual consistency.
- Spacing.
- Typography.
- Transitions.
- Animation timing.
- Responsive layouts.
- Accessibility.
- Performance.

## Phase 6 — Verification

Run available checks using the existing project tooling.

Where supported, run:

- TypeScript checks.
- ESLint.
- Production build.
- Relevant automated tests.

Also inspect the actual website at desktop and mobile sizes.

Report any checks that could not be completed.

---

# 12. Agent Execution Rules

The agent is expected to:

- Inspect before editing.
- Follow the existing project architecture.
- Preserve existing functionality.
- Reuse existing dependencies and assets.
- Make focused changes.
- Explain important implementation decisions.
- Ask before destructive or major architectural changes.
- Identify uncertainty rather than inventing information.
- Keep code maintainable.
- Verify its work.

The agent must not:

- Rewrite the entire project without approval.
- Remove existing features without approval.
- Replace real content with invented content.
- Add unnecessary dependencies.
- Introduce unnecessary global state.
- Refactor unrelated legacy code.
- Claim unexecuted tests passed.
- Ignore accessibility.
- Sacrifice functionality for visual appearance.

---

# 13. Final Quality Checklist

Before considering a redesign complete, verify the following.

## Visual quality

- [ ] Consistent visual identity.
- [ ] Strong typography and hierarchy.
- [ ] Appropriate spacing.
- [ ] Consistent colors and effects.
- [ ] Refined animations.
- [ ] No unnecessary visual clutter.

## Functionality

- [ ] Navigation works.
- [ ] Existing links work.
- [ ] Modals work.
- [ ] Carousels work.
- [ ] Existing content is preserved.
- [ ] Existing data remains intact.
- [ ] No obvious interaction regressions.

## Accessibility

- [ ] Semantic HTML.
- [ ] Keyboard navigation.
- [ ] Visible focus states.
- [ ] Appropriate image alt text.
- [ ] Sufficient contrast.
- [ ] Accessible dialogs.
- [ ] Reduced-motion support.

## Responsiveness

- [ ] Desktop layout.
- [ ] Laptop layout.
- [ ] Tablet layout.
- [ ] Mobile layout.
- [ ] No horizontal overflow.
- [ ] No clipped content.

## Technical quality

- [ ] TypeScript checks.
- [ ] ESLint checks.
- [ ] Production build.
- [ ] No unnecessary dependencies.
- [ ] No obvious performance issues.
- [ ] No exposed secrets.

---

# 14. Completion Report

At the end of each implementation phase, provide a concise report containing:

1. Summary of changes.
2. Files created or modified.
3. Existing functionality preserved.
4. Important design and technical decisions.
5. Tests and checks performed.
6. Any unresolved issues.

Clearly distinguish completed work from proposed future improvements.

---

# Final Objective

Deliver a visually distinctive, premium, cinematic, responsive SEDS SLTC website that reflects the spirit of space exploration, scientific innovation, engineering, and student collaboration.

The website must look substantially better without losing its original identity, content, functionality, accessibility, or maintainability.

**Design boldly. Code carefully. Preserve what works. Verify every important change.**
