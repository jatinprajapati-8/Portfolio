# Animation Architecture

The portfolio uses a canvas particle network for ambient page decoration and a
separate Framer Motion/CSS treatment for the Home hero. No animation dependency
was added; the project uses its existing Framer Motion installation.

## Particle network

`src/components/ParticleNetwork.jsx` renders a fixed, full-viewport canvas.
Particle positions and velocities live outside React state and are updated by a
single `requestAnimationFrame` loop. The canvas is `aria-hidden` and uses
`pointer-events: none`, so it does not interfere with page content, controls, or
scrolling.

Each particle has its own speed, heading, gradual turn rate, and small
independent variation. Particles keep drifting when the pointer is stationary
or outside the viewport, bounce gently at canvas edges, and update their
connections as they move. Pointer movement adds a small, rapidly decaying
repulsion impulse; it is not the source of the baseline motion.

The network adapts to screen area and pointer type:

- Maximum 96 particles; minimum 24 on fine-pointer screens and 16 on
  coarse-pointer screens.
- Target density is one particle per 18,000 viewport pixels on desktop and one
  per 24,000 pixels on coarse-pointer devices.
- Connection distance is based on the square root of the viewport area and
  clamped to 84–138 pixels on desktop or 70–138 pixels on coarse pointers.
- Device pixel ratio is capped at `1.5`.
- Rendering targets 60 FPS on desktop and 30 FPS on coarse-pointer devices.
- Desktop pointer movement gently repels particles within a 150-pixel radius.
  Touch/coarse-pointer devices use lighter autonomous movement and do not rely
  on cursor interaction.

The canvas reads `--particle-rgb`, `--particle-opacity`,
`--particle-line-opacity`, and `--particle-glow-opacity` from the permanent
dark tokens in `src/index.css`. These resolve to the shared emerald accent
token. The component does not observe theme changes or contain theme-specific
logic.

Connection checks use squared distance to avoid most square-root calculations.
Canvas `globalAlpha` applies connection and particle opacity without creating
color strings for each particle or line.

Rendering pauses when the document is hidden or the canvas is not intersecting
the viewport. It also stops its animation frame when reduced motion is enabled,
leaving a static network. Resize redraws the canvas as needed. Unmounting
cancels the frame and removes listeners and observers.

## Home hero

`src/sections/Home.jsx` keeps the page's existing identity, project/contact
actions, and profile image. The headline enters word-by-word with a stagger;
the technology highlight uses a subtle CSS gradient animation in
`src/index.css`. The skill badge finds React Native in `skillCategories` rather
than duplicating skill data. Supporting copy, CTAs, portrait, and the About
scroll indicator have restrained entrance/scroll motion.

The hero is distinct from the particle canvas and does not use a rotating text
sequence or continuously moving decorative cards.

## Accessibility and reduced motion

- The canvas is hidden from assistive technology and does not capture pointer
  events.
- `prefers-reduced-motion` is honored by the canvas, hero, and global CSS.
  Reduced motion produces a static particle frame, removes the animated text
  highlight and scroll indicator motion, skips hero entrance motion, and
  disables smooth scrolling.
- Existing semantic headings, buttons, links, focus styles, and section
  navigation remain in the foreground above the decorative canvas.

## Validation

There is no automated test runner configured. Use `npm run lint` and
`npm run build`; for browser checks, inspect desktop and narrow viewports,
pointer movement, and the reduced-motion media setting. Confirm that page
content stays above the canvas and that the document does not overflow
horizontally.
