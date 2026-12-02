# Website design refresh — December 2, 2026

Reference: the user's current ParablePath app screenshots. Adapted as a public editorial website, not an app shell.

- White canvas, navy Jakarta headings, quieter slate secondary copy, serif wordmark and the existing official icon.
- Shared eight-story palette: green, teal, blue, deep blue, purple, cranberry, burnt orange and deep amber. All labels are white; amber is deepened for contrast. Palette tests cover hover and the translucent curved panel.
- Wider desktop hero with a standalone wheel; responsive top navigation and mobile menu. No fixed bottom tabs, account dashboard, artificial app controls, or nonfunctional search.
- Curved color planes across story cards, parable cards, movement cards, and the app invitation. Public story content, canonical names, safety language, assessment routes, and app deep links remain intact.
- The shared wheel updates Home, Story Types and About consistently. Official medallion crops and source images are untouched.
- Existing assessment panels receive neutral surfaces only. No scoring, response storage, AI, email, schema, or authentication changes. Holiday content, globes and export renderers are unchanged.

Follow-up: hero typography is 84–88px on larger desktops and 50–72px on phones/tablets, with larger lead, navigation and reading text. The wheel's SVG links own the segments, original artwork and labels together; hover/focus feedback, icon lift, descriptive hints and Enter activation are supported. Reduced-motion preferences retain the existing global transition override. Brand spelling WayMaker is retained on wheel labels; canonical route slugs are unchanged.

Verification: 61 automated tests, production build and typecheck; 28 read-only route smoke checks; desktop, 390px and 320px browser review; working menu and wheel-to-story navigation, all eight icon hit areas resolve correctly, keyboard feedback and Enter navigation tested, no observed horizontal overflow or browser console errors.

This branch is for review. Production release is a separate action after approval.
