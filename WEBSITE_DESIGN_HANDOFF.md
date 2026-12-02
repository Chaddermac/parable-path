# Website design refresh — December 2, 2026

Reference: the user's current ParablePath app screenshots. Adapted as a public editorial website, not an app shell.

- White canvas, navy Jakarta headings, quieter slate secondary copy, serif wordmark and the existing official icon.
- Shared eight-story palette: green, teal, blue, deep blue, purple, cranberry, burnt orange and deep amber. All labels are white; amber is deepened for contrast. Palette tests cover hover and the translucent curved panel.
- Wider desktop hero with a standalone wheel; responsive top navigation and mobile menu. No fixed bottom tabs, account dashboard, artificial app controls, or nonfunctional search.
- Curved color planes across story cards, parable cards, movement cards, and the app invitation. Public story content, canonical names, safety language, assessment routes, and app deep links remain intact.
- The shared wheel updates Home, Story Types and About consistently. Official medallion crops and source images are untouched.
- Existing assessment panels receive neutral surfaces only. No scoring, response storage, AI, email, schema, or authentication changes. Holiday content, globes and export renderers are unchanged.

Follow-up: hero typography is 84–88px on larger desktops and 50–72px on phones/tablets, with larger lead, navigation and reading text. The shared wheel uses accessible SVG buttons covering segments, original artwork and labels. Click, tap, Enter or Space selects a canonical story invitation and first practice in place; an explicit link opens the full profile. Hover/focus provide visual feedback without changing selection. The server passes only a small canonical content subset to the client. Reduced-motion preferences retain the existing global transition override. Brand spelling WayMaker is retained on wheel labels; canonical route slugs are unchanged.

Density pass: desktop hero padding reduced to 32/36px and regular sections to 52px; section headings scale to 54px, discovery titles to 28px, and their icons to 86px. The wheel scales to 550px. A low-opacity compass watermark, pale teal hero gradient, blue journey panel and pale blue reflection backdrop add hierarchy. Reflection typography and icon are enlarged, and column gaps are reduced.

The full supplied `ParablePath Glass Maze Logo.png` is the header brand, without a separately typeset replacement wordmark. Its original transparency is preserved in an optimized 1080×360 WebP derivative. The source in Downloads is untouched. Original typology icons and wheel-center logo remain unchanged.

Verification: 62 automated tests, production build and typecheck; 28 read-only route smoke checks; desktop, 390px and 320px browser review; working menu and wheel-to-story navigation, all eight icon hit areas resolve correctly, keyboard feedback and Enter navigation tested, no observed horizontal overflow or browser console errors.

This branch is for review. Production release is a separate action after approval.
