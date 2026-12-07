Video: ulang tahun Muhammad Cala Sahabi, portrait 1080 × 1920, 60 seconds, 60 fps, silent.

The Hyperframes entry is `index.html`. Its paused GSAP timeline seeks the same renderer used by `scroll.html`, through an isolated video export mode. The video fills the frame and omits scrolling controls, progress indicators, and the audio element. Photographs, copy, poses, crossfades, and party decoration retain the approved design.

Validation before rendering:

- Hyperframes 0.10.18 lint: zero errors or warnings.
- Runtime/layout/contrast gate: passed. The iframe boundary limits automatic inspection of the child artwork; it is not treated as proof that the child typography was audited.
- Seven scene snapshots were reviewed, followed by corrected full-frame snapshots at 0, 26, and 59 seconds. The opening is already readable, photo compositions change, and the final name and We love you. fit.
- The craft detector cannot inspect the iframe artwork and reports an empty first frame and static stretch. The reviewed snapshots show these findings are false positives. Its silent-film warning matches the user's explicit request for no music.
- Existing approved-copy and nineteen-photo coverage assertions passed. All inline scripts compile.
- Render runs locally with a single worker to fit available memory. No user photos are uploaded.

Final MP4 verification: PASS. `verify-hyperframes.cjs` confirms H.264, 1080 × 1920, 60 fps, 3,600 frames, exactly 60 seconds, and zero audio streams. The full video decodes without errors. File size: 100,957,335 bytes. Seven frames extracted from the encoded MP4 are saved in `out/hyperframes-video-review.jpg`; machine-readable results are in `out/hyperframes-validation.json`.
