Video: ulang tahun Muhammad Cala Sahabi, portrait 1080 × 1920, 60 seconds, 60 fps, silent.

Typography revision, 2026-12-08: the shared HTML renderer adds eight scrapbook word slips and two local fonts. Four full-frame snapshots were reviewed in out/scrapbook-review. This revision is now rendered to out/cala-scrapbook-tanpa-musik.mp4, with the prior MP4 preserved separately.

The Hyperframes entry is `index.html`. Its paused GSAP timeline seeks the same renderer used by `scroll.html`, through an isolated video export mode. The video fills the frame and omits scrolling controls, progress indicators, and the audio element. Photographs, copy, poses, crossfades, and party decoration retain the approved design.

Validation before rendering:

- Hyperframes 0.10.18 lint: zero errors or warnings.
- Runtime/layout/contrast gate: passed. The iframe boundary limits automatic inspection of the child artwork; it is not treated as proof that the child typography was audited.
- Seven scene snapshots were reviewed, followed by corrected full-frame snapshots at 0, 26, and 59 seconds. The opening is already readable, photo compositions change, and the final name and We love you. fit.
- The craft detector cannot inspect the iframe artwork and reports an empty first frame and static stretch. The reviewed snapshots show these findings are false positives. Its silent-film warning matches the user's explicit request for no music.
- Existing approved-copy and nineteen-photo coverage assertions passed. All inline scripts compile.
- Render runs locally with a single worker to fit available memory. No user photos are uploaded.

Final scrapbook MP4 verification: PASS. `node verify-hyperframes.cjs out/cala-scrapbook-tanpa-musik.mp4` confirms H.264, 1080 × 1920, 60 fps, 3,600 frames, exactly 60 seconds, and zero audio streams. The full video decodes without errors. File size: 101,707,719 bytes. Seven frames extracted from the encoded MP4 are saved in `out/hyperframes-video-review.jpg`; machine-readable results are in `out/hyperframes-validation.json`. These frames show the new handwriting, typewriter and serif paper words in the opening, childhood, English and closing scenes. Hyperframes completed the local render in 5m 25.8s.
