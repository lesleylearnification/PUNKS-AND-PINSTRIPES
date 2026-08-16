
# Punks & Pinstripes Story Circle

A polished, responsive browser prototype for collaborative storytelling and community conversation.

## Included

- `index.html`: playable same-device Story Circle for 4–6 Punks
- `stories.html`: persistent Story Wall with comments and filters
- `museum.html`: interactive 1980s Relic Room
- `styles.css`: responsive punk-zine visual system
- `app.js`: game logic, localStorage, comments, museum modals
- `assets/punks-pinstripes-logo.png`: supplied Punks & Pinstripes logo

## Test locally

Double-click `index.html`, or run a local server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish on GitHub Pages

1. Create a new public GitHub repository.
2. Upload every file and the `assets` folder.
3. Open **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`.
6. Save. GitHub will display the live URL after deployment.

## Playtest note

Stories and comments use browser `localStorage`. They persist on that browser but are not shared across users or devices. A production version would connect the Story Wall to a database such as Supabase or Firebase.

## Research note

The Relic Room uses original CSS illustrations rather than copied museum photographs. Its text links to reputable object records and contextual sources from the Smithsonian, MoMA, V&A, Computer History Museum, Encyclopaedia Britannica, Wikipedia, the Internet Archive, and Maximum Rocknroll.

## Prototype credit

Concept and learning-game design: Lesley Scott / Learnify Games.

## V2 visual overhaul (2026-08-16)
- Gameplay logic preserved.
- Re-skinned toward the approved 1980s DIY punk-zine / 2026 community concept: black distressed environment, ripped-paper geometry, fluorescent pink/yellow hierarchy, xerox texture, tactile cards, stronger Punk avatar treatment.
- Added persistent BACK TO REPOSITORY control. It currently returns to the Learnify Games portfolio fallback URL. Replace that href with the individual Punks & Pinstripes repository homepage once that page is published.
- Existing Relic Room code/content was deliberately preserved but not redesigned; its dedicated pass remains V3.


## V3
- Locked Story Circle gameplay preserved.
- Final visual art pass: darker xerox/collage environment, real Punk portrait assets, distressed panels.
- Relic Room rebuilt around 10 permanent cultural categories.
- REMIX selects one of 10 items in every category (100-item pool total), avoids immediate repeats where possible, and automatically selects a relic for the detail view.
- Three Polaroids per desktop row with sticky detail panel; mobile uses a single-column zine scroll.
- Relic imagery loads from Wikipedia page summaries when available, with a built-in punk-poster fallback.
- Every relic includes an authoritative category source plus a Wikipedia context link.
- REMIX and BACK are prominent safety-yellow controls at upper left.


## V4
- Removed Why It Works from the immersive game interface.
- Moved Story Circle Status to the right rail beneath The Un-Rules.
- Restyled Punk status portraits as overlapping pinned photos with clear DONE / YOUR TURN / WAITING states.
- Added restrained analog distress while preserving clean interaction surfaces.
- Preserved Story Circle gameplay and Relic Room REMIX behavior.

### V4.1 finishing pass
- Increased paper opacity so collage texture no longer competes with reading or form controls.
- Made The Un-Rules and active interaction surfaces intentionally clean and high-legibility.
- Contained all four pinned Story Circle Status portraits within the board at desktop/tablet/mobile sizes.
- Strengthened status hierarchy: YOUR TURN is full-intensity yellow; DONE is pink; WAITING recedes through desaturation.
- Preserved gameplay and removed no/added no features.

## V4.2 final art-direction pass
The interaction and game logic remain locked. V4.2 reconstructs the presentation layer around the approved punk-zine collage target: integrated NYC collage header, black collage frames, pasted paper reading surfaces, stronger navigation, physical photo-board treatment, analog distress, and a more immersive Story Wall while preserving accessibility and responsive behavior.
