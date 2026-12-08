# Scroll birthday

Existing authority: the portrait birthday composition in src/Portrait.tsx and src/portrait-motion.mjs, requested by the user as the HTML reference.

Design Read: a personal birthday story with a paper-photo collage, ENERGY 3 / RHYTHM 3 / MOTION 3. The user requested a more festive revision. Antislop applies during implementation, as the user selected.

- Paper, charcoal and burgundy preserve the approved video palette; burgundy marks the celebration chapter.
- Arial bold and Georgia preserve the video's contrast between celebratory statements and personal memory.
- Approved scrapbook typography: selected words in scenes 1, 4, 5 and 7 sit on small yellow, peach or mint paper slips. Caveat supplies the handwritten note, Special Elite the typewriter cutout, and Georgia the serif cutout. Each word has a restrained 2-3 degree tilt and a soft paper shadow. Long sentences and the full recipient name keep their existing type. The two added font files are local with their license texts, and the video waits for them before capture. Text, timing and photos remain unchanged.
- Portrait composition keeps the photos and type in the same relationship as the video, centered on wide screens and fitted to mobile screens.
- Offset, soft shadows only on photo prints explain overlapping layers.
- Seven distinct arrangements follow the seven existing story beats; no marketing sections or invented identities.
- Persistent photos morph between poses as scroll advances and reverse on upward scroll. A short time-based damping smooths wheel input without intercepting native scrolling.
- The frame stops when scroll settles. Hidden pages stop updating. Reading mode and prefers-reduced-motion show the same story without spatial movement.
- Nineteen supplied photos from the user's 8des folder occupy ten persistent frames. Nine supporting photos crossfade inside these frames so the portrait does not become crowded. Photo 1 opens the story; photo 19 closes it. Per-photo focal positions preserve faces. The supplied name Muhammad Cala Sahabi is displayed across two readable lines in the closing composition.
- Photo variants and image alternative text live in photoStory. Visible photo captions and the top toolbar were removed at the user's request. Photo frames use equal paper margins rather than an empty caption strip. A missing image keeps an available photo or a visible fallback, and every asset has loading/error state handling.
- CSS and JavaScript are in the HTML; nineteen unchanged JPEG assets and a one-minute music clip are alongside it under public. A ZIP keeps all assets together for offline use. No hosted publication.

Music: the user-provided Monokrom MP3 is cut from 37 to 97 seconds, with a 0.5-second fade in and 1.5-second fade out. A user-initiated Putar cerita button lets the media clock drive scroll and visuals. Native manual scrolling pauses this mode and lets the user select the resume point. Reading mode supports music without automatic scrolling; hidden tabs pause playback. An HTTP range-aware preview handler supports seeking in the same way as ordinary media hosting.

Final copy: seven user-approved scenes replace the previous narrative. Scenes 1-4 are Indonesian, 5-6 English, and 7 ends with We love you. Scene 4 uses the user's exact wording, Teruslah bermain dan nikmati masa kecilmu. Its last line uses 74 design pixels to fit on one line without overlapping the photos. The second scene gains one second of reading time, with the third scene still given nine seconds. The song is background music; no lyrics are displayed. English reading headings and the closing love message carry language metadata. The visible reading-mode button remains removed; the reduced-motion preference and no-script reading alternatives remain available automatically.

Festive revision: triangular party bunting, paper tape on photo prints, brighter peach/mint/yellow photo placeholders, and a yellow underline make the birthday occasion apparent immediately. Gold and green are confined to party decorations and photo materials; the text and controls retain the original palette. Confetti occupies the margins and top/bottom edges to keep the central copy readable. All party movement is a deterministic function of scroll, so it reverses and stops with the story. Reading mode removes the decorative stage entirely.

Motion budget: ten photo frames with nineteen preloaded image nodes, 56 small confetti pieces, one flat bunting graphic and existing text; no frame-by-frame DOM creation, continuous idle loop, video seeking, external dependency, or animation library. Reading mode contains a semantic gallery of all nineteen photos, not just the currently animated frame.
