# Metal Gear Solid: The Twin Snakes — Korean Patch Site

Public release site for the Korean localization patch of **Metal Gear Solid: The Twin Snakes** (Nintendo GameCube / Japan).

- GitHub: `https://github.com/gagnonjung/patch_release`
- GitHub Pages: `https://gagnonjung.github.io/patch_release/`
- Current release: **v1.12**

## Structure

- `index.html` — CODEC-style CALL landing page
- `patch.html` — main patch introduction, patch notes, install guide, license, downloads, and credits
- `assets/css/intro.css` — landing page presentation
- `assets/css/style.css` — main release page presentation
- `assets/js/intro.js` — landing page CALL interaction/audio
- `assets/js/site.js` — release metadata, download links, CODEC presentation, and BGM controls
- `assets/images/` — logo, CODEC portraits, package artwork, and feature screenshots
- `assets/audio/` — landing page CALL/answer audio

## Current release

### Metal Gear Solid: The Twin Snakes Korean Patch v1.12

Release archive:

`MGS_TTS_KO_v1.12_xdelta_windows.zip`

- Size: `139,063,490 bytes / 132.63 MiB`
- SHA-256: `f6a38a8059305b6d1881b2f03aaa6312ab6f24d21f926d5cbb3fd2b4caa077cf`
- Download: `https://hanmarus.tistory.com/162`

v1.12 fixes a bug in the original game code (24px glyph renderer in `shared/mgso.rel`) that drew every other glyph with its pixel pairs swapped, making Korean (and Japanese) text in CODEC, cutscene subtitles and memory-card screens look broken. Only 4 bytes of code change; translation, font and graphics data are identical to v1.11. v1.11 introduced the text/display fixes, speaker/register corrections and the ending message display fix that remain included.

**v1.12 is not an incremental patch for v1.1 or any earlier version.** Apply it directly to supported Japanese retail Disc 1 / Disc 2 images.

## Supported originals

### Disc 1

- MD5: `796319a44e67e9d34e90482d36b26e18`
- SHA-256: `c514c3a672cf3587be87af9874629dfe31b21f92a46e760a9d7ba317f0399591`

### Disc 2

- MD5: `4b0bc9bfe1c4098725bef272f5e03f4d`
- SHA-256: `e1fac2270a95eb40781af29db67d2c741931bc96e884931e42371c036e94a4e4`

## Expected patched ISO hashes

### Disc 1

- SHA-256: `8a29ec8617bb48ec8b98aca86ccac81af4410df4de4a77c280965717b8c6c18f`

### Disc 2

- SHA-256: `82a7dda78f4c4d4d6d55ca634ded63e93d80582848cd430cd0c5d28eaa83e96f`

Expected output filenames:

- `Metal Gear Solid - The Twin Snakes (Korea) (Disc 1).iso`
- `Metal Gear Solid - The Twin Snakes (Korea) (Disc 2).iso`

## Updating a release

Release metadata and external download links are defined at the top of `assets/js/site.js`. Keep the corresponding fallback values in `patch.html` synchronized so the page remains correct even before JavaScript runs.

Catalog release tag policy:

- New title / first public release: use the default red `NEW` tag.
- Existing patch version update: use a green `UPDATE` tag with the `.is-update` variant so version updates are visually distinct from first releases.
- Apply the green `UPDATE` tag whenever a published patch version is incremented, starting with Majora's Mask v1.01 (2026-08-26).

**Mandatory:** Follow [SITE_DETAIL_LAYOUT_STANDARD.md](SITE_DETAIL_LAYOUT_STANDARD.md) for all game detail pages. The 2026-10-10 user-approved **simple Persona 2 layout** (reaffirmed 2026-10-20) takes precedence over legacy CODEC-style layouts: left facts + right cover; short introduction/facts; localization scope; verified original checksums; download/install only if released; creators + bold red testing statement; rights notice. No long overviews, decorative numbered sections, duplicate histories, or invented release claims.

The following labels reflect a historical release format only and are not mandatory for new pages:

1. `04-A / PATCH NOTES`
2. `04-B / INSTALL GUIDE`
3. `04-C / DISTRIBUTION LICENSE`
4. `04-D / RELEASE`
5. `04-E / CREDITS`

Do not add empty or `PENDING` game pages unless they are explicitly requested.

## Verification

At minimum, run static checks after changes:

```text
node --check assets/js/site.js
git diff --check
```

Before publishing, verify the changed files, commit them, push `main`, fetch the remote, and confirm the local branch is synchronized with `origin/main`.

## Asset policy

Do not commit original game data, disc images, or reconstructed game binaries. Public-facing screenshots and artwork should be limited to assets appropriate for the patch release page.
