---
name: threejs-portfolio-worldbuilding
description: Design and refine performant, accessible Three.js portfolio scenes with deliberate composition, lighting, interaction, and GSAP motion.
---

# Three.js Portfolio Worldbuilding

Use this skill when creating or changing this portfolio's real-time 3D scenes, scene transitions, camera framing, or motion.

## Preserve the existing architecture

- Inspect `src/main.js` and `src/style.css` before changing scene code. This project uses vanilla Three.js, GSAP, a shared renderer, and HTML overlays; extend those patterns rather than migrating frameworks.
- Reuse existing scene builders, materials, animation registries, responsive camera presets, and resize handlers where possible.
- Do not add React Three Fiber, Drei, physics, or other dependencies unless the project has a concrete need that the existing stack cannot meet.
- Keep portfolio content and accessible controls in HTML. The canvas should enrich the story, not replace navigation or readable information.

## Compose scenes with purpose

- Start with one clear focal point and a readable silhouette. Keep that focal point visible beside or above information panels at desktop and mobile sizes.
- Use actual Three.js geometry, depth, perspective, and material differences. Prefer a few meaningful forms over decorative clutter.
- Pick a small palette tied to the section's subject. Use ambient and directional lighting to reveal shape; reserve emissive materials for focal accents.
- Treat camera placement, object scale, negative space, and panel placement as one composition. Check for overlap at the smallest supported viewport.
- Keep visual effects restrained and purposeful; every particle, glow, and animation should support the section's story.

## Motion and interaction

- Animate in response to a clear user action or a deliberate scene transition. Use GSAP timelines for coordinated transitions and the existing render loop for small continuous motion.
- Use eased, time-based motion with bounded amplitude. Avoid abrupt camera jumps, competing tweens, random motion, and animation that makes text or controls hard to use.
- Handle pointer capture and release, pointer cancellation, touch gestures, and resize changes. Never let a decorative canvas layer block HTML controls.
- Respect `prefers-reduced-motion`: shorten or remove nonessential camera movement, stagger, and continuous animation when motion reduction is enabled.

## Performance and lifecycle

- Reuse geometries and materials for repeated props; avoid allocating vectors, materials, or arrays every frame.
- Keep draw calls, shadow-casting lights, texture sizes, and device pixel ratio within a mobile-friendly budget.
- Use the existing renderer and scene lifecycle. If objects or textures are removed, dispose resources they uniquely own.
- Avoid adding large dependencies or remote 3D assets for effects that can be built from existing procedural geometry.

## Validate every change

- Run the existing production build.
- Check the scene and controls at a narrow mobile viewport and a desktop viewport; verify the focal object is not hidden by panels.
- Verify navigation, keyboard focus, touch input, reduced-motion behavior, and the absence of horizontal overflow.
- Review a screenshot after changes and refine obvious clipping, unreadable content, or excessive visual effects.
