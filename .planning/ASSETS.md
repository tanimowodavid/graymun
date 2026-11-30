# GRAY MÜN --- Page-by-page visual asset specification

**Status:** all 55 photographs and the user-supplied hero video integrated on 2026-11-30: 41 user-supplied photographs and 14 generated with explicit user authorization using the supplied photographs as references. **Inventory:** 55 unique photographs across 16 routes, plus one hero video.

The delivered files retain their canonical paths and source dimensions. PNG payloads supplied under `.webp` filenames were encoded as actual WebP without renaming. H03, D01, E02, E03, SI05 and E08 have source ratios different from their specified display frames; centered cover crops preserve the layouts. Generated IDs: EX03, EX04, EX05, EX06, SI03, SI04, SI06, F14, F16, F17, E05, E06, E07 and E09. These fill only previously empty slots and preserve the 41 supplied files. Generated outputs use the target 1200×900 or 1500×1000 dimensions. All photograph and video flags are true. Final image prompts and reference inputs are recorded in `docs/IMAGE_GENERATION.md`.

## Agent implementation contract

- Paths are browser URLs; prepend `public` for repository paths. All photographs use `.webp`. Do not create duplicate files for reused IDs.
- Use a shared typed asset manifest with ID, URL, aspect ratio, alt and readiness flag. Until an asset is delivered, render a neutral monochrome placeholder with its ID and filename in development; never request a missing file or show broken images. Preserve layout dimensions and responsive crops.
- Use Next.js Image with explicit dimensions or fill inside an aspect-ratio container, responsive sizes, and object-fit cover. Lazy-load below-fold images; prioritize only the main hero. Keep important subjects inside the central safe area for mobile crops.
- Target 1920×1080 for 16:9 hero, 1500×1000 for 3:2, 1200×900 for 4:3; optimize WebP quality and avoid unnecessarily large files. These are target source dimensions, not fixed display sizes.
- Alt text below is for informative images. Use empty alt for decorative repeats or background imagery when equivalent text already exists. Place captions and labels outside images; no generated text, logos or watermarks.
- Use consistent architecture: concrete/glass mid-rise, walnut, limestone, charcoal accents, cream textiles, natural color, warm lighting. Essential 32 m², Executive 48 m², Signature 75 m²; king beds only; jacuzzi only Executive/Signature. Keep room geometry consistent across angles. Staff wear tailored charcoal/black.
- Gallery filters: All, Architecture, Rooms, Dining, Facilities, People. Derive categories from asset content. Use original files for tiles and lightbox.
- Menu dishes below are proposed illustrative content; align menu names with these assets, keep prices in typed data, and do not add ordering. Boutique images showcase the physical space only.

## Hero video

- Source/poster: `/images/rooms/executive-hero.webp` (H01).
- Final path: `/videos/executive-hero-loop.mp4`; optional WebM alternative only if needed.
- Duration: 10 seconds; muted, seamless subtle movement; slow camera drift and gentle curtain motion, no geometry changes or text. Desktop 16:9 source, responsive cover crop.
- Render the poster until video exists; provide pause control and reduced-motion fallback. Headline "Stay on your terms." is HTML at bottom-left, not baked into media.
- Delivered: 1280×720 MP4, 10.027 seconds, 4,246,775 bytes. The user upload is preserved under its delivered filename; a byte-identical copy serves the canonical path above. No replacement footage generated. The camera pushes forward, so the loop restarts with a visible framing reset rather than a seamless join. Preserve the supplied footage; this remains a review limitation.

## Page specifications

### `/`

80vh cinematic hero; search immediately below; alternating light/dark editorial sections, three room cards, arrival explanation, dining, facilities, staff, gallery and closing CTA.

#### H01 --- `executive-hero.webp`

- **Placement:** Full-width hero poster and future video source.
- **Path:** `/images/rooms/executive-hero.webp`
- **Aspect ratio:** 16:9
- **Description:** Wide Executive bedroom at dusk, king bed on right, walnut panels, desk and floor-to-ceiling city windows; keep lower-left area visually quiet for white headline.
- **Alt text:** Executive bedroom with a king bed and city skyline at dusk.
- **Reuse:** `/rooms/executive`, `/gallery`

#### H02 --- `lobby-wide.webp`

- **Placement:** Philosophy section, large image beside copy.
- **Path:** `/images/hotel/lobby-wide.webp`
- **Aspect ratio:** 3:2
- **Description:** Double-height glass lobby, limestone reception desk, walnut walls, neutral lounge seating, daylight.
- **Alt text:** Sunlit hotel lobby with stone reception desk and lounge seating.
- **Reuse:** `/gallery`, `/about`

#### R01 --- `essential-overview.webp`

- **Placement:** Rooms section, essential card.
- **Path:** `/images/rooms/essential-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 32 m² room, king bed, compact dedicated desk, city window, warm walnut and cream linen
- **Alt text:** Essential room with king bed and dedicated desk.
- **Reuse:** `/rooms`, `/rooms/essential`, `/gallery`, `/stay`, `/checkout`, `/checkout/confirmation`

#### R02 --- `executive-overview.webp`

- **Placement:** Rooms section, executive card.
- **Path:** `/images/rooms/executive-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 48 m² room, king bed, larger desk, lounge chair, panoramic city windows, daylight
- **Alt text:** Executive room with king bed, lounge chair and city view.
- **Reuse:** `/rooms`, `/rooms/executive`, `/gallery`, `/stay`, `/checkout`, `/checkout/confirmation`

#### R03 --- `signature-overview.webp`

- **Placement:** Rooms section, signature card.
- **Path:** `/images/rooms/signature-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 75 m² suite, separate living area visible through wide opening, king bed, panoramic glazing
- **Alt text:** Signature suite with separate living area and panoramic windows.
- **Reuse:** `/rooms`, `/rooms/signature`, `/gallery`, `/stay`, `/checkout`, `/checkout/confirmation`

#### H03 --- `arrival-card.webp`

- **Placement:** Arrival explanation beside three-step copy.
- **Path:** `/images/hotel/arrival-card.webp`
- **Aspect ratio:** 3:2
- **Description:** Unbranded charcoal room card resting on neatly folded white bed linen; no visible codes or numbers.
- **Alt text:** Charcoal room card resting on white bed linen.
- **Reuse:** `/gallery`

#### D01 --- `restaurant-wide.webp`

- **Placement:** Dining editorial feature.
- **Path:** `/images/dining/restaurant-wide.webp`
- **Aspect ratio:** 3:2
- **Description:** Elegant restaurant with walnut tables, charcoal upholstery, warm pendants and city windows; no alcohol emphasis.
- **Alt text:** Hotel restaurant with warm lighting and city-facing tables.
- **Reuse:** `/dining`, `/gallery`

#### D02 --- `cafe-wide.webp`

- **Placement:** Secondary dining image.
- **Path:** `/images/dining/cafe-wide.webp`
- **Aspect ratio:** 4:3
- **Description:** Quiet café with stone counter, espresso machine, window seats and daylight.
- **Alt text:** Quiet café with a stone counter and window seating.
- **Reuse:** `/dining`, `/gallery`

#### E01 --- `pool-wide.webp`

- **Placement:** Facilities feature, large image.
- **Path:** `/images/experiences/pool-wide.webp`
- **Aspect ratio:** 3:2
- **Description:** Small indoor heated pool, limestone walls, restrained lighting and two loungers.
- **Alt text:** Indoor pool surrounded by limestone and lounge chairs.
- **Reuse:** `/experiences`, `/gallery`

#### E02 --- `fitness-wide.webp`

- **Placement:** Facilities secondary tile.
- **Path:** `/images/experiences/fitness-wide.webp`
- **Aspect ratio:** 4:3
- **Description:** Compact fitness studio with treadmill, stationary bike, dumbbells and daylight.
- **Alt text:** Compact fitness studio with cardio equipment and weights.
- **Reuse:** `/experiences`, `/gallery`

#### E03 --- `boutique-wide.webp`

- **Placement:** Facilities secondary tile.
- **Path:** `/images/experiences/boutique-wide.webp`
- **Aspect ratio:** 4:3
- **Description:** Physical boutique with tailored jackets, shirts and premium casual garments on restrained racks.
- **Alt text:** Hotel boutique with tailored and casual clothing on display.
- **Reuse:** `/experiences`, `/gallery`

#### A01 --- `staff-concierge.webp`

- **Placement:** Staff editorial section.
- **Path:** `/images/hotel/staff-concierge.webp`
- **Aspect ratio:** 3:2
- **Description:** Professional receptionist in tailored charcoal uniform at limestone desk, natural candid pose.
- **Alt text:** Reception staff member at the hotel desk.
- **Reuse:** `/gallery`, `/about`, `/contact`

#### A02 --- `exterior-dusk.webp`

- **Placement:** Closing CTA background.
- **Path:** `/images/hotel/exterior-dusk.webp`
- **Aspect ratio:** 16:9
- **Description:** Mid-rise concrete and glass hotel in fictional business district, warm entrance lighting at dusk.
- **Alt text:** Concrete and glass hotel exterior at dusk.
- **Reuse:** `/gallery`, `/about`

#### A02 --- `exterior-dusk.webp`

- **Placement:** Gallery preview tile.
- **Path:** `/images/hotel/exterior-dusk.webp`
- **Aspect ratio:** 16:9
- **Description:** Mid-rise concrete and glass hotel in fictional business district, warm entrance lighting at dusk.
- **Alt text:** Concrete and glass hotel exterior at dusk.
- **Reuse:** `/gallery`, `/about`

#### EX02 --- `executive-bathroom.webp`

- **Placement:** Gallery preview tile.
- **Path:** `/images/rooms/executive-bathroom.webp`
- **Aspect ratio:** 4:3
- **Description:** Natural stone bathroom, rainfall shower, mirror and folded towels with separate jacuzzi tub
- **Alt text:** Stone bathroom with rainfall shower and jacuzzi tub.
- **Reuse:** `/rooms/executive`, `/gallery`

#### E04 --- `pool-detail.webp`

- **Placement:** Gallery preview tile.
- **Path:** `/images/experiences/pool-detail.webp`
- **Aspect ratio:** 4:3
- **Description:** Poolside loungers, folded towels and water reflections.
- **Alt text:** Poolside loungers and folded towels.
- **Reuse:** `/experiences`, `/gallery`

#### F07 --- `salmon.webp`

- **Placement:** Gallery preview tile.
- **Path:** `/images/dining/menu/salmon.webp`
- **Aspect ratio:** 4:3
- **Description:** Seared salmon with greens and potatoes; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Seared salmon with greens and potatoes.
- **Reuse:** `/dining`, `/gallery`

#### A04 --- `architecture-detail.webp`

- **Placement:** Gallery preview tile.
- **Path:** `/images/hotel/architecture-detail.webp`
- **Aspect ratio:** 4:3
- **Description:** Close architectural view of walnut slats, limestone and daylight across glass.
- **Alt text:** Walnut and limestone architectural details in daylight.
- **Reuse:** `/gallery`, `/about`

### `/rooms`

Editorial header, three room cards, comparison table and CTA; no additional decorative imagery.

#### R01 --- `essential-overview.webp`

- **Placement:** Room category card.
- **Path:** `/images/rooms/essential-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 32 m² room, king bed, compact dedicated desk, city window, warm walnut and cream linen
- **Alt text:** Essential room with king bed and dedicated desk.
- **Reuse:** `/`, `/rooms/essential`, `/gallery`, `/stay`, `/checkout`, `/checkout/confirmation`

#### R02 --- `executive-overview.webp`

- **Placement:** Room category card.
- **Path:** `/images/rooms/executive-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 48 m² room, king bed, larger desk, lounge chair, panoramic city windows, daylight
- **Alt text:** Executive room with king bed, lounge chair and city view.
- **Reuse:** `/`, `/rooms/executive`, `/gallery`, `/stay`, `/checkout`, `/checkout/confirmation`

#### R03 --- `signature-overview.webp`

- **Placement:** Room category card.
- **Path:** `/images/rooms/signature-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 75 m² suite, separate living area visible through wide opening, king bed, panoramic glazing
- **Alt text:** Signature suite with separate living area and panoramic windows.
- **Reuse:** `/`, `/rooms/signature`, `/gallery`, `/stay`, `/checkout`, `/checkout/confirmation`

### `/rooms/essential`

Large hero, room introduction, image gallery, amenities, pricing and stay CTA.

#### R01 --- `essential-overview.webp`

- **Placement:** Room hero (wide crop; preserve subject).
- **Path:** `/images/rooms/essential-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 32 m² room, king bed, compact dedicated desk, city window, warm walnut and cream linen
- **Alt text:** Essential room with king bed and dedicated desk.
- **Reuse:** `/`, `/rooms`, `/gallery`, `/stay`, `/checkout`, `/checkout/confirmation`

#### ES01 --- `essential-workspace.webp`

- **Placement:** Workspace feature.
- **Path:** `/images/rooms/essential-workspace.webp`
- **Aspect ratio:** 4:3
- **Description:** Dedicated walnut desk with task lamp, chair and city window; compact layout
- **Alt text:** Dedicated workspace with desk, chair and task lighting.
- **Reuse:** `/gallery`

#### ES02 --- `essential-bathroom.webp`

- **Placement:** Bathroom gallery.
- **Path:** `/images/rooms/essential-bathroom.webp`
- **Aspect ratio:** 4:3
- **Description:** Natural stone bathroom, rainfall shower, mirror and folded towels
- **Alt text:** Stone bathroom with rainfall shower.
- **Reuse:** `/gallery`

#### ES03 --- `essential-bed-detail.webp`

- **Placement:** Gallery detail.
- **Path:** `/images/rooms/essential-bed-detail.webp`
- **Aspect ratio:** 4:3
- **Description:** King bed with white linen, upholstered headboard and warm bedside lighting.
- **Alt text:** King bed with white linen and warm bedside lighting.
- **Reuse:** None.

#### ES04 --- `essential-window-view.webp`

- **Placement:** Gallery city view.
- **Path:** `/images/rooms/essential-window-view.webp`
- **Aspect ratio:** 3:2
- **Description:** View through the room window over fictional business district in morning light.
- **Alt text:** City skyline viewed through the room window.
- **Reuse:** None.

### `/rooms/executive`

Large hero, room introduction, image gallery, amenities, pricing and stay CTA.

#### H01 --- `executive-hero.webp`

- **Placement:** Room hero (wide crop; preserve subject).
- **Path:** `/images/rooms/executive-hero.webp`
- **Aspect ratio:** 16:9
- **Description:** Wide Executive bedroom at dusk, king bed on right, walnut panels, desk and floor-to-ceiling city windows; keep lower-left area visually quiet for white headline.
- **Alt text:** Executive bedroom with a king bed and city skyline at dusk.
- **Reuse:** `/`, `/gallery`

#### R02 --- `executive-overview.webp`

- **Placement:** Gallery daylight overview.
- **Path:** `/images/rooms/executive-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 48 m² room, king bed, larger desk, lounge chair, panoramic city windows, daylight
- **Alt text:** Executive room with king bed, lounge chair and city view.
- **Reuse:** `/`, `/rooms`, `/gallery`, `/stay`, `/checkout`, `/checkout/confirmation`

#### EX01 --- `executive-workspace.webp`

- **Placement:** Workspace feature.
- **Path:** `/images/rooms/executive-workspace.webp`
- **Aspect ratio:** 4:3
- **Description:** Dedicated walnut desk with task lamp, chair and city window; generous work surface
- **Alt text:** Dedicated workspace with desk, chair and task lighting.
- **Reuse:** None.

#### EX02 --- `executive-bathroom.webp`

- **Placement:** Bathroom gallery.
- **Path:** `/images/rooms/executive-bathroom.webp`
- **Aspect ratio:** 4:3
- **Description:** Natural stone bathroom, rainfall shower, mirror and folded towels with separate jacuzzi tub
- **Alt text:** Stone bathroom with rainfall shower and jacuzzi tub.
- **Reuse:** `/`, `/gallery`

#### EX03 --- `executive-bed-detail.webp`

- **Placement:** Gallery detail.
- **Path:** `/images/rooms/executive-bed-detail.webp`
- **Aspect ratio:** 4:3
- **Description:** King bed with white linen, upholstered headboard and warm bedside lighting.
- **Alt text:** King bed with white linen and warm bedside lighting.
- **Reuse:** None.

#### EX04 --- `executive-window-view.webp`

- **Placement:** Gallery city view.
- **Path:** `/images/rooms/executive-window-view.webp`
- **Aspect ratio:** 3:2
- **Description:** View through the room window over fictional business district in morning light.
- **Alt text:** City skyline viewed through the room window.
- **Reuse:** None.

#### EX05 --- `executive-lounge.webp`

- **Placement:** Living area feature.
- **Path:** `/images/rooms/executive-lounge.webp`
- **Aspect ratio:** 3:2
- **Description:** Comfortable lounge chair and small table beside panoramic window.
- **Alt text:** Lounge chair beside the city-facing window.
- **Reuse:** `/gallery`

#### EX06 --- `executive-jacuzzi.webp`

- **Placement:** Bath amenity detail.
- **Path:** `/images/rooms/executive-jacuzzi.webp`
- **Aspect ratio:** 4:3
- **Description:** Close view of built-in jacuzzi in natural stone bathroom, clean towels and soft light.
- **Alt text:** Jacuzzi tub in a stone bathroom.
- **Reuse:** `/gallery`

### `/rooms/signature`

Large hero, room introduction, image gallery, amenities, pricing and stay CTA.

#### R03 --- `signature-overview.webp`

- **Placement:** Room hero (wide crop; preserve subject).
- **Path:** `/images/rooms/signature-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 75 m² suite, separate living area visible through wide opening, king bed, panoramic glazing
- **Alt text:** Signature suite with separate living area and panoramic windows.
- **Reuse:** `/`, `/rooms`, `/gallery`, `/stay`, `/checkout`, `/checkout/confirmation`

#### SI01 --- `signature-workspace.webp`

- **Placement:** Workspace feature.
- **Path:** `/images/rooms/signature-workspace.webp`
- **Aspect ratio:** 4:3
- **Description:** Dedicated walnut desk with task lamp, chair and city window; generous work surface
- **Alt text:** Dedicated workspace with desk, chair and task lighting.
- **Reuse:** None.

#### SI02 --- `signature-bathroom.webp`

- **Placement:** Bathroom gallery.
- **Path:** `/images/rooms/signature-bathroom.webp`
- **Aspect ratio:** 4:3
- **Description:** Natural stone bathroom, rainfall shower, mirror and folded towels with separate jacuzzi tub
- **Alt text:** Stone bathroom with rainfall shower and jacuzzi tub.
- **Reuse:** `/gallery`

#### SI03 --- `signature-bed-detail.webp`

- **Placement:** Gallery detail.
- **Path:** `/images/rooms/signature-bed-detail.webp`
- **Aspect ratio:** 4:3
- **Description:** King bed with white linen, upholstered headboard and warm bedside lighting.
- **Alt text:** King bed with white linen and warm bedside lighting.
- **Reuse:** None.

#### SI04 --- `signature-window-view.webp`

- **Placement:** Gallery city view.
- **Path:** `/images/rooms/signature-window-view.webp`
- **Aspect ratio:** 3:2
- **Description:** View through the room window over fictional business district in morning light.
- **Alt text:** City skyline viewed through the room window.
- **Reuse:** None.

#### SI05 --- `signature-lounge.webp`

- **Placement:** Living area feature.
- **Path:** `/images/rooms/signature-lounge.webp`
- **Aspect ratio:** 3:2
- **Description:** Separate living room with sofa and coffee table.
- **Alt text:** Separate suite living room.
- **Reuse:** `/gallery`

#### SI06 --- `signature-jacuzzi.webp`

- **Placement:** Bath amenity detail.
- **Path:** `/images/rooms/signature-jacuzzi.webp`
- **Aspect ratio:** 4:3
- **Description:** Close view of built-in jacuzzi in natural stone bathroom, clean towels and soft light.
- **Alt text:** Jacuzzi tub in a stone bathroom.
- **Reuse:** `/gallery`

### `/dining`

Restaurant hero, restaurant and café editorial sections, categorized sample menu with prices; selected dishes illustrated, no ordering controls.

#### D01 --- `restaurant-wide.webp`

- **Placement:** Restaurant hero.
- **Path:** `/images/dining/restaurant-wide.webp`
- **Aspect ratio:** 3:2
- **Description:** Elegant restaurant with walnut tables, charcoal upholstery, warm pendants and city windows; no alcohol emphasis.
- **Alt text:** Hotel restaurant with warm lighting and city-facing tables.
- **Reuse:** `/`, `/gallery`

#### D02 --- `cafe-wide.webp`

- **Placement:** Café feature.
- **Path:** `/images/dining/cafe-wide.webp`
- **Aspect ratio:** 4:3
- **Description:** Quiet café with stone counter, espresso machine, window seats and daylight.
- **Alt text:** Quiet café with a stone counter and window seating.
- **Reuse:** `/`, `/gallery`

#### D03 --- `chef-kitchen.webp`

- **Placement:** Kitchen craftsmanship section.
- **Path:** `/images/dining/chef-kitchen.webp`
- **Aspect ratio:** 3:2
- **Description:** Chef in clean uniform plating a dish in a modern stainless-steel kitchen.
- **Alt text:** Chef plating a dish in the hotel kitchen.
- **Reuse:** `/gallery`

#### F01 --- `breakfast-eggs.webp`

- **Placement:** Breakfast menu featured dish.
- **Path:** `/images/dining/menu/breakfast-eggs.webp`
- **Aspect ratio:** 4:3
- **Description:** Eggs, toast, mushrooms and grilled tomatoes; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Eggs, toast, mushrooms and grilled tomatoes.
- **Reuse:** None.

#### F02 --- `breakfast-pancakes.webp`

- **Placement:** Breakfast menu featured dish.
- **Path:** `/images/dining/menu/breakfast-pancakes.webp`
- **Aspect ratio:** 4:3
- **Description:** Pancakes with berries and yogurt; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Pancakes with berries and yogurt.
- **Reuse:** None.

#### F03 --- `breakfast-fruit.webp`

- **Placement:** Breakfast menu featured dish.
- **Path:** `/images/dining/menu/breakfast-fruit.webp`
- **Aspect ratio:** 4:3
- **Description:** Fresh seasonal fruit and granola bowl; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Fresh seasonal fruit and granola bowl.
- **Reuse:** None.

#### F04 --- `jollof-chicken.webp`

- **Placement:** Regional specialties menu featured dish.
- **Path:** `/images/dining/menu/jollof-chicken.webp`
- **Aspect ratio:** 4:3
- **Description:** Jollof rice with grilled chicken and plantain; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Jollof rice with grilled chicken and plantain.
- **Reuse:** `/gallery`

#### F05 --- `pepper-soup.webp`

- **Placement:** Regional specialties menu featured dish.
- **Path:** `/images/dining/menu/pepper-soup.webp`
- **Aspect ratio:** 4:3
- **Description:** Bowl of regional pepper soup with herbs; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Bowl of regional pepper soup with herbs.
- **Reuse:** None.

#### F06 --- `grilled-fish.webp`

- **Placement:** Regional specialties menu featured dish.
- **Path:** `/images/dining/menu/grilled-fish.webp`
- **Aspect ratio:** 4:3
- **Description:** Grilled fish with vegetables and rice; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Grilled fish with vegetables and rice.
- **Reuse:** None.

#### F07 --- `salmon.webp`

- **Placement:** International mains menu featured dish.
- **Path:** `/images/dining/menu/salmon.webp`
- **Aspect ratio:** 4:3
- **Description:** Seared salmon with greens and potatoes; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Seared salmon with greens and potatoes.
- **Reuse:** `/`, `/gallery`

#### F08 --- `steak.webp`

- **Placement:** International mains menu featured dish.
- **Path:** `/images/dining/menu/steak.webp`
- **Aspect ratio:** 4:3
- **Description:** Grilled steak with roasted vegetables; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Grilled steak with roasted vegetables.
- **Reuse:** None.

#### F09 --- `pasta.webp`

- **Placement:** International mains menu featured dish.
- **Path:** `/images/dining/menu/pasta.webp`
- **Aspect ratio:** 4:3
- **Description:** Pasta with tomato sauce and basil; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Pasta with tomato sauce and basil.
- **Reuse:** None.

#### F10 --- `salad.webp`

- **Placement:** Light meals menu featured dish.
- **Path:** `/images/dining/menu/salad.webp`
- **Aspect ratio:** 4:3
- **Description:** Fresh mixed salad with avocado and vegetables; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Fresh mixed salad with avocado and vegetables.
- **Reuse:** None.

#### F11 --- `sandwich.webp`

- **Placement:** Light meals menu featured dish.
- **Path:** `/images/dining/menu/sandwich.webp`
- **Aspect ratio:** 4:3
- **Description:** Toasted chicken sandwich with salad; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Toasted chicken sandwich with salad.
- **Reuse:** None.

#### F12 --- `soup.webp`

- **Placement:** Light meals menu featured dish.
- **Path:** `/images/dining/menu/soup.webp`
- **Aspect ratio:** 4:3
- **Description:** Creamy vegetable soup with bread; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Creamy vegetable soup with bread.
- **Reuse:** None.

#### F13 --- `chocolate-dessert.webp`

- **Placement:** Desserts menu featured dish.
- **Path:** `/images/dining/menu/chocolate-dessert.webp`
- **Aspect ratio:** 4:3
- **Description:** Chocolate dessert with berries; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Chocolate dessert with berries.
- **Reuse:** None.

#### F14 --- `cheesecake.webp`

- **Placement:** Desserts menu featured dish.
- **Path:** `/images/dining/menu/cheesecake.webp`
- **Aspect ratio:** 4:3
- **Description:** Slice of cheesecake with fruit; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Slice of cheesecake with fruit.
- **Reuse:** `/gallery`

#### F15 --- `coffee.webp`

- **Placement:** Café menu featured dish.
- **Path:** `/images/dining/menu/coffee.webp`
- **Aspect ratio:** 4:3
- **Description:** Cup of coffee on a stone café table; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Cup of coffee on a stone café table.
- **Reuse:** `/gallery`

#### F16 --- `pastry.webp`

- **Placement:** Café menu featured dish.
- **Path:** `/images/dining/menu/pastry.webp`
- **Aspect ratio:** 4:3
- **Description:** Fresh croissant on a ceramic plate; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Fresh croissant on a ceramic plate.
- **Reuse:** None.

#### F17 --- `juice.webp`

- **Placement:** Beverages menu featured dish.
- **Path:** `/images/dining/menu/juice.webp`
- **Aspect ratio:** 4:3
- **Description:** Glass of fresh orange juice; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Glass of fresh orange juice.
- **Reuse:** None.

### `/experiences`

Editorial introduction, asymmetric facility features, service descriptions and parking; boutique is physical only.

#### E01 --- `pool-wide.webp`

- **Placement:** Pool feature.
- **Path:** `/images/experiences/pool-wide.webp`
- **Aspect ratio:** 3:2
- **Description:** Small indoor heated pool, limestone walls, restrained lighting and two loungers.
- **Alt text:** Indoor pool surrounded by limestone and lounge chairs.
- **Reuse:** `/`, `/gallery`

#### E02 --- `fitness-wide.webp`

- **Placement:** Fitness feature.
- **Path:** `/images/experiences/fitness-wide.webp`
- **Aspect ratio:** 4:3
- **Description:** Compact fitness studio with treadmill, stationary bike, dumbbells and daylight.
- **Alt text:** Compact fitness studio with cardio equipment and weights.
- **Reuse:** `/`, `/gallery`

#### E03 --- `boutique-wide.webp`

- **Placement:** Boutique feature.
- **Path:** `/images/experiences/boutique-wide.webp`
- **Aspect ratio:** 4:3
- **Description:** Physical boutique with tailored jackets, shirts and premium casual garments on restrained racks.
- **Alt text:** Hotel boutique with tailored and casual clothing on display.
- **Reuse:** `/`, `/gallery`

#### E04 --- `pool-detail.webp`

- **Placement:** Pool secondary image.
- **Path:** `/images/experiences/pool-detail.webp`
- **Aspect ratio:** 4:3
- **Description:** Poolside loungers, folded towels and water reflections.
- **Alt text:** Poolside loungers and folded towels.
- **Reuse:** `/`, `/gallery`

#### E05 --- `fitness-detail.webp`

- **Placement:** Fitness secondary image.
- **Path:** `/images/experiences/fitness-detail.webp`
- **Aspect ratio:** 4:3
- **Description:** Neatly arranged dumbbells and exercise mats in compact studio.
- **Alt text:** Dumbbells and mats in the fitness studio.
- **Reuse:** None.

#### E06 --- `boutique-detail.webp`

- **Placement:** Boutique secondary image.
- **Path:** `/images/experiences/boutique-detail.webp`
- **Aspect ratio:** 4:3
- **Description:** Tailored shirts and folded knitwear on walnut shelves; no price tags or product cards.
- **Alt text:** Shirts and knitwear displayed on boutique shelves.
- **Reuse:** `/gallery`

#### E07 --- `housekeeping.webp`

- **Placement:** Housekeeping and laundry editorial feature.
- **Path:** `/images/experiences/housekeeping.webp`
- **Aspect ratio:** 3:2
- **Description:** Housekeeping staff member arranging fresh white linens in a guest room.
- **Alt text:** Housekeeping staff arranging fresh bed linen.
- **Reuse:** `/gallery`

#### E08 --- `laundry.webp`

- **Placement:** Laundry and ironing supporting image.
- **Path:** `/images/experiences/laundry.webp`
- **Aspect ratio:** 4:3
- **Description:** Pressed shirts and neatly folded towels on a clean service counter.
- **Alt text:** Pressed shirts and folded towels on a service counter.
- **Reuse:** None.

#### E09 --- `parking.webp`

- **Placement:** Complimentary parking section.
- **Path:** `/images/experiences/parking.webp`
- **Aspect ratio:** 3:2
- **Description:** Clean covered hotel parking area with marked bays and warm lighting.
- **Alt text:** Covered hotel parking area with marked bays.
- **Reuse:** None.

### `/gallery`

Filterable masonry gallery with keyboard-accessible lightbox; reuse original assets, no duplicate files.

#### A02 --- `exterior-dusk.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/hotel/exterior-dusk.webp`
- **Aspect ratio:** 16:9
- **Description:** Mid-rise concrete and glass hotel in fictional business district, warm entrance lighting at dusk.
- **Alt text:** Concrete and glass hotel exterior at dusk.
- **Reuse:** `/`, `/about`

#### H02 --- `lobby-wide.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/hotel/lobby-wide.webp`
- **Aspect ratio:** 3:2
- **Description:** Double-height glass lobby, limestone reception desk, walnut walls, neutral lounge seating, daylight.
- **Alt text:** Sunlit hotel lobby with stone reception desk and lounge seating.
- **Reuse:** `/`, `/about`

#### H03 --- `arrival-card.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/hotel/arrival-card.webp`
- **Aspect ratio:** 3:2
- **Description:** Unbranded charcoal room card resting on neatly folded white bed linen; no visible codes or numbers.
- **Alt text:** Charcoal room card resting on white bed linen.
- **Reuse:** `/`

#### R01 --- `essential-overview.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/rooms/essential-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 32 m² room, king bed, compact dedicated desk, city window, warm walnut and cream linen
- **Alt text:** Essential room with king bed and dedicated desk.
- **Reuse:** `/`, `/rooms`, `/rooms/essential`, `/stay`, `/checkout`, `/checkout/confirmation`

#### R02 --- `executive-overview.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/rooms/executive-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 48 m² room, king bed, larger desk, lounge chair, panoramic city windows, daylight
- **Alt text:** Executive room with king bed, lounge chair and city view.
- **Reuse:** `/`, `/rooms`, `/rooms/executive`, `/stay`, `/checkout`, `/checkout/confirmation`

#### R03 --- `signature-overview.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/rooms/signature-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 75 m² suite, separate living area visible through wide opening, king bed, panoramic glazing
- **Alt text:** Signature suite with separate living area and panoramic windows.
- **Reuse:** `/`, `/rooms`, `/rooms/signature`, `/stay`, `/checkout`, `/checkout/confirmation`

#### H01 --- `executive-hero.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/rooms/executive-hero.webp`
- **Aspect ratio:** 16:9
- **Description:** Wide Executive bedroom at dusk, king bed on right, walnut panels, desk and floor-to-ceiling city windows; keep lower-left area visually quiet for white headline.
- **Alt text:** Executive bedroom with a king bed and city skyline at dusk.
- **Reuse:** `/`, `/rooms/executive`

#### ES01 --- `essential-workspace.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/rooms/essential-workspace.webp`
- **Aspect ratio:** 4:3
- **Description:** Dedicated walnut desk with task lamp, chair and city window; compact layout
- **Alt text:** Dedicated workspace with desk, chair and task lighting.
- **Reuse:** `/rooms/essential`

#### ES02 --- `essential-bathroom.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/rooms/essential-bathroom.webp`
- **Aspect ratio:** 4:3
- **Description:** Natural stone bathroom, rainfall shower, mirror and folded towels
- **Alt text:** Stone bathroom with rainfall shower.
- **Reuse:** `/rooms/essential`

#### EX02 --- `executive-bathroom.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/rooms/executive-bathroom.webp`
- **Aspect ratio:** 4:3
- **Description:** Natural stone bathroom, rainfall shower, mirror and folded towels with separate jacuzzi tub
- **Alt text:** Stone bathroom with rainfall shower and jacuzzi tub.
- **Reuse:** `/`, `/rooms/executive`

#### EX05 --- `executive-lounge.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/rooms/executive-lounge.webp`
- **Aspect ratio:** 3:2
- **Description:** Comfortable lounge chair and small table beside panoramic window.
- **Alt text:** Lounge chair beside the city-facing window.
- **Reuse:** `/rooms/executive`

#### EX06 --- `executive-jacuzzi.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/rooms/executive-jacuzzi.webp`
- **Aspect ratio:** 4:3
- **Description:** Close view of built-in jacuzzi in natural stone bathroom, clean towels and soft light.
- **Alt text:** Jacuzzi tub in a stone bathroom.
- **Reuse:** `/rooms/executive`

#### SI02 --- `signature-bathroom.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/rooms/signature-bathroom.webp`
- **Aspect ratio:** 4:3
- **Description:** Natural stone bathroom, rainfall shower, mirror and folded towels with separate jacuzzi tub
- **Alt text:** Stone bathroom with rainfall shower and jacuzzi tub.
- **Reuse:** `/rooms/signature`

#### SI05 --- `signature-lounge.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/rooms/signature-lounge.webp`
- **Aspect ratio:** 3:2
- **Description:** Separate living room with sofa and coffee table.
- **Alt text:** Separate suite living room.
- **Reuse:** `/rooms/signature`

#### SI06 --- `signature-jacuzzi.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/rooms/signature-jacuzzi.webp`
- **Aspect ratio:** 4:3
- **Description:** Close view of built-in jacuzzi in natural stone bathroom, clean towels and soft light.
- **Alt text:** Jacuzzi tub in a stone bathroom.
- **Reuse:** `/rooms/signature`

#### D01 --- `restaurant-wide.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/dining/restaurant-wide.webp`
- **Aspect ratio:** 3:2
- **Description:** Elegant restaurant with walnut tables, charcoal upholstery, warm pendants and city windows; no alcohol emphasis.
- **Alt text:** Hotel restaurant with warm lighting and city-facing tables.
- **Reuse:** `/`, `/dining`

#### D02 --- `cafe-wide.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/dining/cafe-wide.webp`
- **Aspect ratio:** 4:3
- **Description:** Quiet café with stone counter, espresso machine, window seats and daylight.
- **Alt text:** Quiet café with a stone counter and window seating.
- **Reuse:** `/`, `/dining`

#### D03 --- `chef-kitchen.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/dining/chef-kitchen.webp`
- **Aspect ratio:** 3:2
- **Description:** Chef in clean uniform plating a dish in a modern stainless-steel kitchen.
- **Alt text:** Chef plating a dish in the hotel kitchen.
- **Reuse:** `/dining`

#### F04 --- `jollof-chicken.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/dining/menu/jollof-chicken.webp`
- **Aspect ratio:** 4:3
- **Description:** Jollof rice with grilled chicken and plantain; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Jollof rice with grilled chicken and plantain.
- **Reuse:** `/dining`

#### F07 --- `salmon.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/dining/menu/salmon.webp`
- **Aspect ratio:** 4:3
- **Description:** Seared salmon with greens and potatoes; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Seared salmon with greens and potatoes.
- **Reuse:** `/`, `/dining`

#### F14 --- `cheesecake.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/dining/menu/cheesecake.webp`
- **Aspect ratio:** 4:3
- **Description:** Slice of cheesecake with fruit; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Slice of cheesecake with fruit.
- **Reuse:** `/dining`

#### F15 --- `coffee.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/dining/menu/coffee.webp`
- **Aspect ratio:** 4:3
- **Description:** Cup of coffee on a stone café table; natural editorial lighting, neutral ceramic tableware, realistic serving.
- **Alt text:** Cup of coffee on a stone café table.
- **Reuse:** `/dining`

#### E01 --- `pool-wide.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/experiences/pool-wide.webp`
- **Aspect ratio:** 3:2
- **Description:** Small indoor heated pool, limestone walls, restrained lighting and two loungers.
- **Alt text:** Indoor pool surrounded by limestone and lounge chairs.
- **Reuse:** `/`, `/experiences`

#### E04 --- `pool-detail.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/experiences/pool-detail.webp`
- **Aspect ratio:** 4:3
- **Description:** Poolside loungers, folded towels and water reflections.
- **Alt text:** Poolside loungers and folded towels.
- **Reuse:** `/`, `/experiences`

#### E02 --- `fitness-wide.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/experiences/fitness-wide.webp`
- **Aspect ratio:** 4:3
- **Description:** Compact fitness studio with treadmill, stationary bike, dumbbells and daylight.
- **Alt text:** Compact fitness studio with cardio equipment and weights.
- **Reuse:** `/`, `/experiences`

#### E03 --- `boutique-wide.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/experiences/boutique-wide.webp`
- **Aspect ratio:** 4:3
- **Description:** Physical boutique with tailored jackets, shirts and premium casual garments on restrained racks.
- **Alt text:** Hotel boutique with tailored and casual clothing on display.
- **Reuse:** `/`, `/experiences`

#### E06 --- `boutique-detail.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/experiences/boutique-detail.webp`
- **Aspect ratio:** 4:3
- **Description:** Tailored shirts and folded knitwear on walnut shelves; no price tags or product cards.
- **Alt text:** Shirts and knitwear displayed on boutique shelves.
- **Reuse:** `/experiences`

#### A01 --- `staff-concierge.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/hotel/staff-concierge.webp`
- **Aspect ratio:** 3:2
- **Description:** Professional receptionist in tailored charcoal uniform at limestone desk, natural candid pose.
- **Alt text:** Reception staff member at the hotel desk.
- **Reuse:** `/`, `/about`, `/contact`

#### E07 --- `housekeeping.webp`

- **Placement:** Masonry tile and full-screen view.
- **Path:** `/images/experiences/housekeeping.webp`
- **Aspect ratio:** 3:2
- **Description:** Housekeeping staff member arranging fresh white linens in a guest room.
- **Alt text:** Housekeeping staff arranging fresh bed linen.
- **Reuse:** `/experiences`

#### A03 --- `staff-team.webp`

- **Placement:** Staff gallery tile.
- **Path:** `/images/hotel/staff-team.webp`
- **Aspect ratio:** 3:2
- **Description:** Small group of hotel staff in tailored black and charcoal uniforms in the lobby, candid professional composition.
- **Alt text:** Hotel staff in charcoal uniforms standing in the lobby.
- **Reuse:** `/about`

#### A04 --- `architecture-detail.webp`

- **Placement:** Architecture gallery tile.
- **Path:** `/images/hotel/architecture-detail.webp`
- **Aspect ratio:** 4:3
- **Description:** Close architectural view of walnut slats, limestone and daylight across glass.
- **Alt text:** Walnut and limestone architectural details in daylight.
- **Reuse:** `/`, `/about`

### `/about`

Brand story, architecture, hospitality philosophy and staff editorial portraits.

#### A02 --- `exterior-dusk.webp`

- **Placement:** Architecture hero.
- **Path:** `/images/hotel/exterior-dusk.webp`
- **Aspect ratio:** 16:9
- **Description:** Mid-rise concrete and glass hotel in fictional business district, warm entrance lighting at dusk.
- **Alt text:** Concrete and glass hotel exterior at dusk.
- **Reuse:** `/`, `/gallery`

#### H02 --- `lobby-wide.webp`

- **Placement:** Brand philosophy image.
- **Path:** `/images/hotel/lobby-wide.webp`
- **Aspect ratio:** 3:2
- **Description:** Double-height glass lobby, limestone reception desk, walnut walls, neutral lounge seating, daylight.
- **Alt text:** Sunlit hotel lobby with stone reception desk and lounge seating.
- **Reuse:** `/`, `/gallery`

#### A01 --- `staff-concierge.webp`

- **Placement:** Hospitality staff feature.
- **Path:** `/images/hotel/staff-concierge.webp`
- **Aspect ratio:** 3:2
- **Description:** Professional receptionist in tailored charcoal uniform at limestone desk, natural candid pose.
- **Alt text:** Reception staff member at the hotel desk.
- **Reuse:** `/`, `/gallery`, `/contact`

#### A03 --- `staff-team.webp`

- **Placement:** Team editorial image.
- **Path:** `/images/hotel/staff-team.webp`
- **Aspect ratio:** 3:2
- **Description:** Small group of hotel staff in tailored black and charcoal uniforms in the lobby, candid professional composition.
- **Alt text:** Hotel staff in charcoal uniforms standing in the lobby.
- **Reuse:** `/gallery`

#### A04 --- `architecture-detail.webp`

- **Placement:** Architecture detail beside brand story.
- **Path:** `/images/hotel/architecture-detail.webp`
- **Aspect ratio:** 4:3
- **Description:** Close architectural view of walnut slats, limestone and daylight across glass.
- **Alt text:** Walnut and limestone architectural details in daylight.
- **Reuse:** `/`, `/gallery`

### `/contact`

Simple support information and FAQ link; no live contact form or real contact details.

#### A01 --- `staff-concierge.webp`

- **Placement:** Optional editorial support image beside text; use same file.
- **Path:** `/images/hotel/staff-concierge.webp`
- **Aspect ratio:** 3:2
- **Description:** Professional receptionist in tailored charcoal uniform at limestone desk, natural candid pose.
- **Alt text:** Reception staff member at the hotel desk.
- **Reuse:** `/`, `/gallery`, `/about`

### `/faq`

Text-first accessible accordion; no photographs.

**No photographic assets required.**

### `/stay`

Date, duration and guest controls; three demo room choices with calculated totals.

#### R01 --- `essential-overview.webp`

- **Placement:** Room selection card.
- **Path:** `/images/rooms/essential-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 32 m² room, king bed, compact dedicated desk, city window, warm walnut and cream linen
- **Alt text:** Essential room with king bed and dedicated desk.
- **Reuse:** `/`, `/rooms`, `/rooms/essential`, `/gallery`, `/checkout`, `/checkout/confirmation`

#### R02 --- `executive-overview.webp`

- **Placement:** Room selection card.
- **Path:** `/images/rooms/executive-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 48 m² room, king bed, larger desk, lounge chair, panoramic city windows, daylight
- **Alt text:** Executive room with king bed, lounge chair and city view.
- **Reuse:** `/`, `/rooms`, `/rooms/executive`, `/gallery`, `/checkout`, `/checkout/confirmation`

#### R03 --- `signature-overview.webp`

- **Placement:** Room selection card.
- **Path:** `/images/rooms/signature-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 75 m² suite, separate living area visible through wide opening, king bed, panoramic glazing
- **Alt text:** Signature suite with separate living area and panoramic windows.
- **Reuse:** `/`, `/rooms`, `/rooms/signature`, `/gallery`, `/checkout`, `/checkout/confirmation`

### `/checkout`

Light, functional review and simulated payment; no personal or card fields.

#### R01 --- `essential-overview.webp`

- **Placement:** Selected category thumbnail only; conditional.
- **Path:** `/images/rooms/essential-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 32 m² room, king bed, compact dedicated desk, city window, warm walnut and cream linen
- **Alt text:** Essential room with king bed and dedicated desk.
- **Reuse:** `/`, `/rooms`, `/rooms/essential`, `/gallery`, `/stay`, `/checkout/confirmation`

#### R02 --- `executive-overview.webp`

- **Placement:** Selected category thumbnail only; conditional.
- **Path:** `/images/rooms/executive-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 48 m² room, king bed, larger desk, lounge chair, panoramic city windows, daylight
- **Alt text:** Executive room with king bed, lounge chair and city view.
- **Reuse:** `/`, `/rooms`, `/rooms/executive`, `/gallery`, `/stay`, `/checkout/confirmation`

#### R03 --- `signature-overview.webp`

- **Placement:** Selected category thumbnail only; conditional.
- **Path:** `/images/rooms/signature-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 75 m² suite, separate living area visible through wide opening, king bed, panoramic glazing
- **Alt text:** Signature suite with separate living area and panoramic windows.
- **Reuse:** `/`, `/rooms`, `/rooms/signature`, `/gallery`, `/stay`, `/checkout/confirmation`

### `/checkout/confirmation`

Success message, selected room summary, illustrative access information and explicit demo disclosure.

#### R01 --- `essential-overview.webp`

- **Placement:** Selected category image only; conditional.
- **Path:** `/images/rooms/essential-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 32 m² room, king bed, compact dedicated desk, city window, warm walnut and cream linen
- **Alt text:** Essential room with king bed and dedicated desk.
- **Reuse:** `/`, `/rooms`, `/rooms/essential`, `/gallery`, `/stay`, `/checkout`

#### R02 --- `executive-overview.webp`

- **Placement:** Selected category image only; conditional.
- **Path:** `/images/rooms/executive-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 48 m² room, king bed, larger desk, lounge chair, panoramic city windows, daylight
- **Alt text:** Executive room with king bed, lounge chair and city view.
- **Reuse:** `/`, `/rooms`, `/rooms/executive`, `/gallery`, `/stay`, `/checkout`

#### R03 --- `signature-overview.webp`

- **Placement:** Selected category image only; conditional.
- **Path:** `/images/rooms/signature-overview.webp`
- **Aspect ratio:** 4:3
- **Description:** 75 m² suite, separate living area visible through wide opening, king bed, panoramic glazing
- **Alt text:** Signature suite with separate living area and panoramic windows.
- **Reuse:** `/`, `/rooms`, `/rooms/signature`, `/gallery`, `/stay`, `/checkout`

### `/privacy`

Text-only accurate demo disclosure; no photography.

**No photographic assets required.**

### `/terms`

Text-only fictional concept terms; no photography.

**No photographic assets required.**

## Production order

1.  Establish H01, H02, A02 and R01--R03 as architectural anchors before generating other angles.
2.  Generate room details, dining spaces and facilities.
3.  Generate menu photographs and staff imagery.
4.  Produce the hero video from H01; verify crops, alt text, consistency and file paths.

## Scope and verification

The user explicitly authorized generation of the 14 missing photographs after supplying the first 41. Those 14 were generated with the built-in image tool using the supplied photographs as references; none of the 41 supplied files were replaced. All 55 images use canonical paths, manifest readiness flags and unchanged components/layouts. No stock imagery was sourced.
