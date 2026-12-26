# NilvaMoon — Production Readiness Report

Date: 2026-12-26
Project: `C:\Users\Ava\Desktop\Nilvamoon website` (Next.js 16.4.6, React 19.3, TypeScript, Tailwind CSS 4)
Working tree: based on `main` @ `3259b42`. The cleanup and final production-preparation changes were committed before deployment; see Section 11 for the commit hash and final state.
Rollback point: tag `pre-production-cleanup-2026-12-26` (points to `3259b42`, the clean state before changes).
No audit report (`cleanup-audit.md`) existed in this workspace. All findings below were re-verified directly against the project.

---

## 1. Executive summary

### What was inspected
- Project layout, `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.gitignore`, `.env.local` (variable names only, no values printed).
- All 395 files in `public/` (references in `src/`, `scripts/`, `tests/`, CSS, data registries, template literals, tarot image mapper, dream-symbol registry, atlas data, metadata, sitemap, robots).
- All 219 files in `src/`, import graph from every route/script/test, 6 candidate unused modules.
- AI API routes (`src/app/api/tabir-khab/*`), provider chain, quota module (`src/lib/quota.ts`), signed cookies, rate limiter.
- Psychology tests and scoring libraries (DASS-42, GAD-7, CES-D), test runner and test loader.
- SEO: `src/lib/site.ts`, `src/app/layout.tsx`, `src/app/sitemap.ts`, OG metadata references.
- File signatures of every image in `public/`.

### What was fixed
- Removed **111 unused public assets** (36,177,709 B ≈ 34.50 MiB, including the 78 raw tarot PNGs = 31.59 MiB) and **6 unused source modules** (20,941 B).
- Verified and resolved **18 exact duplicate groups** (SHA-256).
- Found **181 files named `.webp` that were not WebP** (179 JPEG bytes, 2 PNG bytes). 25 were unused and removed; **158 used files were converted in place to real WebP** (same paths, same dimensions, quality 84), reducing them from 38,206,207 B to 20,387,292 B (−17.02 MiB).
- Created a branded **Open Graph image** at `public/og-image.jpg` (1200×630, 63,446 B) using the project's own font and palette.
- Fixed the missing **GAD-7 hero image** reference by pointing it to the existing approved `gad-7-card.webp` (the exact image the old fallback showed).
- Removed the dead `dass-42.webp` field (the file never existed). Kept `imageAlt` because `Dass42Experience.tsx` uses it.
- Rebuilt the **SEO indexing gate**: canonical default is now `https://nilvamoon.ir`; indexing is **off by default** and turns on only when `NEXT_PUBLIC_IS_LIVE=true` is set at build time; preview and development never index. Added `src/app/robots.ts`, which does not block crawlers when indexing is off.
- Hardened the **AI quota cookie secret**: production now fails closed (503) when `QUOTA_COOKIE_SECRET` is missing or shorter than 32 characters; development keeps a local-only fallback. Verified that tampered cookies are rejected and the 2-per-day limit works.
- Fixed all **ESLint errors and warnings** (10 errors, 14 warnings → 0 errors, 0 warnings) without changing behaviour or disabling rules.
- Made the scoring test loader **transpile TypeScript with the installed `typescript` package**, so the tests no longer depend on Node's native `.ts` support (the Node 20 failure cause).
- Enabled **`output: "standalone"`** and verified the build, the generated `server.js`, and a real production server run.
- Hardened `.gitignore` for env files, temp folders, local databases and development artifacts.

### What remains unresolved
- `gad-7-hero.webp` dedicated artwork does not exist. The page now uses `gad-7-card.webp`; creating a dedicated hero image is an optional design task.
- External AI providers were **not** called with real credentials (no valid keys or external network test). Only request validation, configuration checks and fail-closed paths were verified.
- The quota tests were run on Node 26.14.0 (the only Node installed here). The Node 20 fix is a loader change using `typescript.transpileModule`; it was not executed on a physical Node 20 runtime.
- The in-memory rate limiter is per-process only (documented below).
- Production secrets and hosting values (quota secret, AI keys, D1/SQLite) must be set in the hosting panel. They were not and must not be committed.

### Deployment readiness
**Ready for deployment after the host environment variables are configured** (Section 9). No critical blocker remains in the code: build, typecheck, lint, scoring tests, SEO both modes, OG image, quota fail-closed behaviour, and local routes were verified.

---

## 2. Deleted files

Totals: **117 files, 36,198,650 B** (111 assets = 36,177,709 B; 6 source modules = 20,941 B).

Deletion rules used: a file was deleted only when (a) no literal reference existed in `src/`, `scripts/`, `tests/`, CSS, metadata, sitemap, or data files, (b) no dynamic builder could produce its path (tarot mapper, dream registry, atlas data, psychology data, template literals were checked explicitly), and (c) for duplicate groups, the retained canonical copy was the referenced file. All 78 tarot PNGs were verified unreferenced while all 78 expected `.webp` names exist.

| Path | Bytes | Reason | Evidence |
|---|---:|---|---|
| `public/images/tarot/cards/tarot-cards (1).PNG` | 421,252 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (10).PNG` | 400,883 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (11).PNG` | 464,097 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (12).PNG` | 437,564 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (13).PNG` | 412,734 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (14).PNG` | 429,972 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (15).PNG` | 417,426 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (16).PNG` | 423,454 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (17).PNG` | 406,578 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (18).PNG` | 438,522 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (19).PNG` | 400,358 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (2).PNG` | 415,815 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (20).PNG` | 434,224 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (21).PNG` | 443,459 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (22).PNG` | 446,891 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (23).PNG` | 436,132 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (24).PNG` | 410,992 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (25).PNG` | 427,681 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (26).PNG` | 439,739 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (27).PNG` | 431,755 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (28).PNG` | 438,805 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (29).PNG` | 436,682 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (3).PNG` | 421,409 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (30).PNG` | 439,862 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (31).PNG` | 403,093 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (32).PNG` | 428,080 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (33).PNG` | 442,714 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (34).PNG` | 439,678 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (35).PNG` | 431,351 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (36).PNG` | 425,572 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (37).PNG` | 420,465 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (38).PNG` | 421,552 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (39).PNG` | 439,828 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (4).PNG` | 448,414 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (40).PNG` | 420,750 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (41).PNG` | 403,069 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (42).PNG` | 435,751 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (43).PNG` | 444,415 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (44).PNG` | 412,505 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (45).PNG` | 432,814 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (46).PNG` | 445,496 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (47).PNG` | 433,209 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (48).PNG` | 451,995 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (49).PNG` | 450,699 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (5).PNG` | 419,897 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (50).PNG` | 427,303 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (51).PNG` | 437,391 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (52).PNG` | 398,813 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (53).PNG` | 405,595 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (54).PNG` | 423,323 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (55).PNG` | 417,685 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (56).PNG` | 429,394 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (57).PNG` | 427,973 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (58).PNG` | 415,347 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (59).PNG` | 389,392 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (6).PNG` | 434,155 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (60).PNG` | 407,978 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (61).PNG` | 422,902 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (62).PNG` | 425,098 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (63).PNG` | 442,199 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (64).PNG` | 426,198 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (65).PNG` | 423,500 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (66).PNG` | 431,297 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (67).PNG` | 411,720 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (68).PNG` | 407,225 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (69).PNG` | 414,500 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (7).PNG` | 463,806 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (70).PNG` | 430,628 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (71).PNG` | 440,729 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (72).PNG` | 422,424 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (73).PNG` | 457,096 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (74).PNG` | 195,937 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (75).PNG` | 443,374 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (76).PNG` | 445,131 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (77).PNG` | 413,175 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (78).PNG` | 417,078 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (8).PNG` | 432,025 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/images/tarot/cards/tarot-cards (9).PNG` | 418,651 | Raw tarot scan PNG. Runtime uses the matching .webp via tarotImageSrc(). | grep for '.PNG' and 'tarot-cards (' in src/scripts/tests found 0 references; all 78 expected .webp files exist. |
| `public/dream/dream-falling.webp` | 87,175 | Unreferenced copy. Atlas symbol pages use /images/atlas/dream/<same name>. | grep for '/dream/<name>' in src/scripts/tests found 0 references; canonical file exists in public/images/atlas/dream/. |
| `public/dream/dream-flying.webp` | 157,067 | Unreferenced copy. Atlas symbol pages use /images/atlas/dream/<same name>. | grep for '/dream/<name>' in src/scripts/tests found 0 references; canonical file exists in public/images/atlas/dream/. |
| `public/dream/dream-house.webp` | 178,238 | Unreferenced copy. Atlas symbol pages use /images/atlas/dream/<same name>. | grep for '/dream/<name>' in src/scripts/tests found 0 references; canonical file exists in public/images/atlas/dream/. |
| `public/dream/dream-mirror.webp` | 98,777 | Unreferenced copy. Atlas symbol pages use /images/atlas/dream/<same name>. | grep for '/dream/<name>' in src/scripts/tests found 0 references; canonical file exists in public/images/atlas/dream/. |
| `public/dream/dream-shadow.webp` | 1,572 | Unreferenced copy. Atlas symbol pages use /images/atlas/dream/<same name>. | grep for '/dream/<name>' in src/scripts/tests found 0 references; canonical file exists in public/images/atlas/dream/. |
| `public/dream/dream-snake.webp` | 216,361 | Unreferenced copy. Atlas symbol pages use /images/atlas/dream/<same name>. | grep for '/dream/<name>' in src/scripts/tests found 0 references; canonical file exists in public/images/atlas/dream/. |
| `public/dream/dream-water.webp` | 71,534 | Unreferenced copy. Atlas symbol pages use /images/atlas/dream/<same name>. | grep for '/dream/<name>' in src/scripts/tests found 0 references; canonical file exists in public/images/atlas/dream/. |
| `public/images/ancient/ancient-ankh.webp` | 102,134 | Unreferenced copy. Atlas data uses /images/atlas/ancient/*. | grep for '/images/ancient/' in src/scripts/tests found 0 references. |
| `public/images/ancient/ancient-evil-eye.webp` | 201,792 | Unreferenced copy. Atlas data uses /images/atlas/ancient/*. | grep for '/images/ancient/' in src/scripts/tests found 0 references. |
| `public/images/ancient/ancient-serpent.webp` | 224,748 | Unreferenced copy. Atlas data uses /images/atlas/ancient/*. | grep for '/images/ancient/' in src/scripts/tests found 0 references. |
| `public/images/ancient/ancient-spiral.webp` | 80,939 | Unreferenced copy. Atlas data uses /images/atlas/ancient/*. | grep for '/images/ancient/' in src/scripts/tests found 0 references. |
| `public/images/ancient/ancient-tree-of-life.webp` | 127,001 | Unreferenced copy. Atlas data uses /images/atlas/ancient/*. | grep for '/images/ancient/' in src/scripts/tests found 0 references. |
| `public/images/psychology/articles/depression.webp` | 46,234 | Unreferenced psychology article image (old name or duplicate copy). | grep for '/images/psychology/articles/depression' in src/scripts/tests found 0 references; data files reference the named canonical files. |
| `public/images/psychology/articles/extera.webp` | 41,898 | Unreferenced psychology article image (old name or duplicate copy). | grep for '/images/psychology/articles/extera' in src/scripts/tests found 0 references; data files reference the named canonical files. |
| `public/images/psychology/articles/extera2.webp` | 54,651 | Unreferenced psychology article image (old name or duplicate copy). | grep for '/images/psychology/articles/extera2' in src/scripts/tests found 0 references; data files reference the named canonical files. |
| `public/images/psychology/articles/loveyourself.webp` | 87,761 | Unreferenced psychology article image (old name or duplicate copy). | grep for '/images/psychology/articles/loveyourself' in src/scripts/tests found 0 references; data files reference the named canonical files. |
| `public/images/psychology/articles/psychology.webp` | 79,410 | Unreferenced psychology article image (old name or duplicate copy). | grep for '/images/psychology/articles/psychology' in src/scripts/tests found 0 references; data files reference the named canonical files. |
| `public/images/psychology/articles/psychology2.webp` | 144,720 | Unreferenced psychology article image (old name or duplicate copy). | grep for '/images/psychology/articles/psychology2' in src/scripts/tests found 0 references; data files reference the named canonical files. |
| `public/images/psychology/articles/psychology3.webp` | 63,323 | Unreferenced psychology article image (old name or duplicate copy). | grep for '/images/psychology/articles/psychology3' in src/scripts/tests found 0 references; data files reference the named canonical files. |
| `public/images/psychology/articles/psychology5.webp` | 21,321 | Unreferenced psychology article image (old name or duplicate copy). | grep for '/images/psychology/articles/psychology5' in src/scripts/tests found 0 references; data files reference the named canonical files. |
| `public/images/psychology/articles/psychology6.webp` | 72,619 | Unreferenced psychology article image (old name or duplicate copy). | grep for '/images/psychology/articles/psychology6' in src/scripts/tests found 0 references; data files reference the named canonical files. |
| `public/images/psychology/articles/psychologytest.webp` | 87,320 | Unreferenced psychology article image (old name or duplicate copy). | grep for '/images/psychology/articles/psychologytest' in src/scripts/tests found 0 references; data files reference the named canonical files. |
| `public/images/psychology/articles/relationship.webp` | 52,202 | Unreferenced psychology article image (old name or duplicate copy). | grep for '/images/psychology/articles/relationship' in src/scripts/tests found 0 references; data files reference the named canonical files. |
| `public/images/psychology/articles/selfconfidence.webp` | 160,798 | Unreferenced psychology article image (old name or duplicate copy). | grep for '/images/psychology/articles/selfconfidence' in src/scripts/tests found 0 references; data files reference the named canonical files. |
| `public/images/psychology/tests/dass-42-backup.webp` | 87,320 | Unreferenced backup copy of an unreferenced image. | grep for 'dass-42-backup' found 0 references; tests use dass-42-card.webp / dass-42-hero.webp. |
| `public/images/sections/cooking-editorial.jpg` | 101,444 | Unreferenced section image. | grep for 'cooking-editorial' in src/scripts/tests found 0 references. |
| `public/images/sections/psychology-calm.jpg` | 37,894 | Unreferenced section image. | grep for 'psychology-calm' in src/scripts/tests found 0 references. |
| `public/images/hafez/hafez-2.jpg` | 361,467 | Unreferenced Hafez image. | grep for 'hafez-2' in src/scripts/tests found 0 references; poem-images.ts does not use it. |
| `public/file.svg` | 391 | create-next-app boilerplate SVG. | grep for 'file.svg' in src/scripts/tests found 0 references. |
| `public/globe.svg` | 1,035 | create-next-app boilerplate SVG. | grep for 'globe.svg' in src/scripts/tests found 0 references. |
| `public/next.svg` | 1,375 | create-next-app boilerplate SVG. | grep for 'next.svg' in src/scripts/tests found 0 references. |
| `public/vercel.svg` | 128 | create-next-app boilerplate SVG. | grep for 'vercel.svg' in src/scripts/tests found 0 references. |
| `public/window.svg` | 385 | create-next-app boilerplate SVG. | grep for 'window.svg' in src/scripts/tests found 0 references. |
| `src/components/dream/DreamHistory.tsx` | 0 | Conclusively unused source module. | Import-graph scan from all src/app routes, scripts and tests found 0 reachable importers; grep for the module name found no importers. |
| `src/components/fortune/shared/FortuneActionCard.tsx` | 1,340 | Conclusively unused source module. | Import-graph scan from all src/app routes, scripts and tests found 0 reachable importers; grep for the module name found no importers. |
| `src/components/fortune/shared/FortuneCard.tsx` | 2,330 | Conclusively unused source module. | Import-graph scan from all src/app routes, scripts and tests found 0 reachable importers; grep for the module name found no importers. |
| `src/components/fortune/shared/PageLinks.tsx` | 9,356 | Conclusively unused source module. | Import-graph scan from all src/app routes, scripts and tests found 0 reachable importers; grep for the module name found no importers. |
| `src/components/fortune/shared/SymbolReading.tsx` | 7,377 | Conclusively unused source module. | Import-graph scan from all src/app routes, scripts and tests found 0 reachable importers; grep for the module name found no importers. |
| `src/lib/use-client-ready.ts` | 538 | Conclusively unused source module. | Import-graph scan from all src/app routes, scripts and tests found 0 reachable importers; grep for the module name found no importers. |

---

## 3. Modified files

### 3.1 Source, configuration and test files

| Path | What changed | Why |
|---|---|---|
| `src/lib/site.ts` | Default `SITE_URL` changed from `https://nilvamoon.netlify.app` to `https://nilvamoon.ir`; `IS_LIVE` is true only when `NEXT_PUBLIC_IS_LIVE=true` in a production build; never indexes in preview contexts (`CONTEXT`, `VERCEL_ENV`, `DEPLOY_ENV`) or development; added `IS_PREVIEW_DEPLOYMENT`. | Remove hardcoded Netlify preview domain; indexing off by default, preview noindex. |
| `src/app/robots.ts` (new) | Generates `robots.txt`: in both modes allows `/` and disallows `/api/` so crawlers can read page-level noindex; adds `Host` and `Sitemap` only when live. | `robots.txt` did not exist. Now matches the indexing gate and sitemap without blocking noindex crawlers. |
| `src/lib/quota.ts` | Added `quotaSecretStatus()` and `quotaConfigError()`; production requires `QUOTA_COOKIE_SECRET` ≥ 32 chars, otherwise fail closed; development uses an explicit local-only fallback (no Cloudflare-token-derived secret); `createQuotaContext()` issues no cookie without a valid secret; `reserveQuota()` returns `unavailable` in production without a valid secret; no secret values logged. | The old fallback used `nilvamoon-quota:<CLOUDFLARE_API_TOKEN or "local-dev">`, which is predictable when unset and forgeable. |
| `src/app/api/tabir-khab/route.ts` | Added `quotaConfigError()` pre-check returning HTTP 503 `{code:"quota_unavailable"}` with `Cache-Control: no-store` and a server log line without secret values. | Fail closed before any model is called. |
| `src/app/api/tabir-khab/quota/route.ts` | Same configuration pre-check returning 503 `quota_unavailable`. | Status endpoint must not claim enforcement when configuration is invalid. |
| `src/data/psychology-tests/dass-42.ts` | Removed dead `image: "/images/psychology/tests/dass-42.webp"` field; kept `imageAlt`. | File never existed and field was never read; `Dass42Experience.tsx` uses `imageAlt` with `dass-42-hero.webp`. |
| `src/data/psychology-tests/gad-7.ts` | `heroImage` changed to `/images/psychology/tests/gad-7-card.webp`. | `gad-7-hero.webp` does not exist; the existing `existsSync` fallback rendered `gad-7-card.webp`. Rendering is unchanged; fallback code preserved. |
| `src/components/home/Footer.tsx` | Internal `<a href="/...">` links changed to `next/link` `<Link>` (brand, cards, nav, `/#experiences`, `/#about`); external Telegram links unchanged; added `import Link`. | Fixed 6 ESLint `@next/next/no-html-link-for-pages` errors without visual change. |
| `src/components/home/About.tsx` | Internal `<a>` links (`/experiences`, `/magazine`, `/fal`, `/tabir-khab`, `/atlas`) changed to `Link`; added import. | Fixed ESLint error and kept navigation consistent. |
| `src/components/layout/FloatingDock.tsx` | Moved `measure()` inside the `useLayoutEffect` that uses it. | Fixed `react-hooks/exhaustive-deps` warning without changing behaviour. |
| `src/components/psychology/QuestionnaireRunner.tsx` | `confirm` and `skipOptional` now take the click event timestamp instead of calling `Date.now()` in component scope; result rendering moved into a small `ResultView` component. | Fixed 3 React Compiler lint errors (`react-hooks/purity`, `react-hooks/refs`) while keeping the same 350 ms double-click guard and result UI. |
| `src/components/psychology/Dass42Test.tsx` | Removed unused `DASS42_TOTAL_QUESTIONS` import. | Lint warning. |
| `src/app/psychology/tests/page.tsx` | Removed unused `faNumber` import. | Lint warning. |
| `tests/alias-loader.mjs` | Added a `load()` hook that transpiles `.ts`/`.tsx` with `typescript.transpileModule` (ESNext, react-jsx). Existing alias `resolve()` kept. | Node 20 cannot import `.ts` natively; this makes tests independent of Node's native TypeScript support. |
| `tests/scoring.test.mjs` | Removed unused `_value` element from the GAD-7 boundary case tuples. | Lint warning. Scoring expectations unchanged. |
| `next.config.ts` | Added `output: "standalone"`. Existing `distDir`, `cacheComponents`, `partialPrefetching`, `turbopack`, `allowedDevOrigins` unchanged. | Verified standalone build and `server.js` startup for Passenger/cPanel hosting. |
| `.gitignore` | Added `.env.*.local`, `/.tmp-*/`, `/tmp/`, `/freebuff-sites-build/`, `/.cloud-attachments/`, `*.db`, `*.db-wal`, `*.db-shm`, `*.sqlite*`. | Exclude local databases and dev artifacts; `.env*` already ignored. |
| `fix-refinement.mjs`, `scripts/import-dream-articles.mjs` | Removed unused imports/parameters/variables only. | Remaining ESLint warnings; logic unchanged. These are development-only scripts. |

### 3.2 Converted image files

158 referenced `.webp` files that contained JPEG or PNG bytes were re-encoded **in place** as real WebP with `sharp` (quality 84, effort 4). Width and height are identical for every file (checked programmatically during conversion). Total: 38,206,207 B → 20,387,292 B. Samples from dream symbols, atlas, cooking, psychology and tarot were opened and visually checked; images are intact.

| Path | Before (B) | After (B) | Dimensions |
|---|---:|---:|---|
| `public/images/atlas/ancient/ancient-ankh.webp` | 102,134 | 84,050 | 736×1104 |
| `public/images/atlas/ancient/ancient-serpent.webp` | 224,748 | 196,046 | 736×1104 |
| `public/images/atlas/ancient/ancient-spiral.webp` | 80,939 | 54,852 | 736×981 |
| `public/images/atlas/dream/dream-falling.webp` | 87,175 | 75,050 | 736×736 |
| `public/images/atlas/dream/dream-flying.webp` | 157,067 | 126,280 | 736×1104 |
| `public/images/atlas/dream/dream-house.webp` | 178,238 | 153,914 | 819×1200 |
| `public/images/atlas/dream/dream-mirror.webp` | 98,777 | 79,084 | 749×939 |
| `public/images/atlas/dream/dream-water.webp` | 71,534 | 59,970 | 735×919 |
| `public/images/cooking/cooking-breakfast.webp` | 235,129 | 272,010 | 1408×768 |
| `public/images/cooking/cooking-desserts.webp` | 170,193 | 166,610 | 1248×832 |
| `public/images/cooking/cooking-drinks.webp` | 135,539 | 142,040 | 1600×900 |
| `public/images/cooking/cooking-healthy.webp` | 191,459 | 201,178 | 1376×768 |
| `public/images/cooking/cooking-international.webp` | 510,031 | 497,472 | 2500×1667 |
| `public/images/cooking/cooking-iranian.webp` | 993,363 | 1,138,576 | 2500×1668 |
| `public/images/cooking/recipes/acai-bowl.webp` | 227,130 | 248,782 | 735×1102 |
| `public/images/cooking/recipes/chia-pudding.webp` | 118,293 | 96,742 | 1024×1024 |
| `public/images/cooking/recipes/dubai-chocolate.webp` | 149,195 | 90,120 | 736×1104 |
| `public/images/cooking/recipes/ghormeh-sabzi.webp` | 336,186 | 369,954 | 1080×1081 |
| `public/images/cooking/recipes/homemade-lemonade.webp` | 94,423 | 73,642 | 1200×800 |
| `public/images/cooking/recipes/hot-honey-beef-bowl.webp` | 155,681 | 150,456 | 1200×675 |
| `public/images/cooking/recipes/iced-matcha-latte.webp` | 64,563 | 46,746 | 1000×684 |
| `public/images/cooking/recipes/kabab-koobideh.webp` | 195,968 | 144,494 | 736×1318 |
| `public/images/cooking/recipes/lasagna-soup.webp` | 144,769 | 131,512 | 736×1104 |
| `public/images/cooking/recipes/marry-me-chicken.webp` | 172,414 | 223,814 | 1080×1080 |
| `public/images/cooking/recipes/shakshuka.webp` | 208,977 | 130,482 | 736×1104 |
| `public/images/dream-symbols/ablution.webp` | 236,083 | 85,472 | 1024×1024 |
| `public/images/dream-symbols/airplane.webp` | 203,581 | 74,156 | 1024×1024 |
| `public/images/dream-symbols/angel.webp` | 224,453 | 81,992 | 1024×1024 |
| `public/images/dream-symbols/animals.webp` | 335,940 | 147,644 | 1024×1024 |
| `public/images/dream-symbols/apple.webp` | 241,563 | 88,918 | 1024×1024 |
| `public/images/dream-symbols/bee.webp` | 214,931 | 72,034 | 1024×1024 |
| `public/images/dream-symbols/big-chicken.webp` | 267,855 | 109,186 | 1024×1024 |
| `public/images/dream-symbols/blood.webp` | 228,945 | 74,714 | 1024×1024 |
| `public/images/dream-symbols/boat.webp` | 239,191 | 88,546 | 1024×1024 |
| `public/images/dream-symbols/book.webp` | 293,511 | 124,386 | 1024×1024 |
| `public/images/dream-symbols/bread.webp` | 318,509 | 153,142 | 1024×1024 |
| `public/images/dream-symbols/bridge.webp` | 213,272 | 81,902 | 1024×1024 |
| `public/images/dream-symbols/bugs.webp` | 285,678 | 118,418 | 1024×1024 |
| `public/images/dream-symbols/butterfly.webp` | 255,561 | 106,578 | 1024×1024 |
| `public/images/dream-symbols/candle-tabir-khab.webp` | 233,318 | 81,440 | 1024×1024 |
| `public/images/dream-symbols/casket.webp` | 245,492 | 96,152 | 1024×1024 |
| `public/images/dream-symbols/cat.webp` | 145,357 | 40,432 | 1024×1024 |
| `public/images/dream-symbols/cave.webp` | 289,428 | 128,022 | 1024×1024 |
| `public/images/dream-symbols/chain.webp` | 145,559 | 31,520 | 1024×1024 |
| `public/images/dream-symbols/chair.webp` | 126,437 | 33,356 | 1024×1024 |
| `public/images/dream-symbols/chicken.webp` | 316,973 | 134,468 | 1024×1024 |
| `public/images/dream-symbols/cloths.webp` | 304,534 | 127,522 | 1024×1024 |
| `public/images/dream-symbols/cloud.webp` | 159,930 | 47,468 | 1024×1024 |
| `public/images/dream-symbols/coin.webp` | 503,217 | 285,134 | 1024×1024 |
| `public/images/dream-symbols/crescent-moon.webp` | 141,623 | 38,244 | 1024×1024 |
| `public/images/dream-symbols/crown.webp` | 179,739 | 62,154 | 1024×1024 |
| `public/images/dream-symbols/cup.webp` | 173,474 | 51,912 | 1024×1024 |
| `public/images/dream-symbols/dead.webp` | 320,766 | 143,494 | 1024×1024 |
| `public/images/dream-symbols/dog.webp` | 380,641 | 183,596 | 1024×1024 |
| `public/images/dream-symbols/doll.webp` | 282,222 | 112,840 | 1024×1024 |
| `public/images/dream-symbols/earthquake.webp` | 302,418 | 139,638 | 1024×1024 |
| `public/images/dream-symbols/egg.webp` | 419,002 | 377,516 | 941×1672 |
| `public/images/dream-symbols/elephant.webp` | 248,156 | 99,598 | 1024×1024 |
| `public/images/dream-symbols/fire.webp` | 262,528 | 103,190 | 1024×1024 |
| `public/images/dream-symbols/fish.webp` | 211,664 | 75,638 | 1024×1024 |
| `public/images/dream-symbols/flood.webp` | 334,103 | 153,110 | 1024×1024 |
| `public/images/dream-symbols/food.webp` | 518,140 | 276,842 | 1024×1024 |
| `public/images/dream-symbols/fox.webp` | 311,022 | 145,562 | 1024×1024 |
| `public/images/dream-symbols/gift.webp` | 245,040 | 78,684 | 1024×1024 |
| `public/images/dream-symbols/glass.webp` | 362,920 | 175,748 | 1024×1024 |
| `public/images/dream-symbols/gold.webp` | 448,540 | 233,702 | 1024×1024 |
| `public/images/dream-symbols/grave.webp` | 326,455 | 151,192 | 1024×1024 |
| `public/images/dream-symbols/henna.webp` | 248,280 | 93,928 | 1024×1024 |
| `public/images/dream-symbols/home.webp` | 531,492 | 302,928 | 1024×1024 |
| `public/images/dream-symbols/honey.webp` | 429,893 | 210,124 | 1024×1024 |
| `public/images/dream-symbols/horse.webp` | 246,077 | 71,990 | 1024×1024 |
| `public/images/dream-symbols/hospital.webp` | 203,911 | 70,208 | 1024×1024 |
| `public/images/dream-symbols/hoz.webp` | 613,432 | 367,518 | 1024×1024 |
| `public/images/dream-symbols/hurricane.webp` | 270,941 | 114,296 | 1024×1024 |
| `public/images/dream-symbols/ice.webp` | 374,013 | 196,222 | 1024×1024 |
| `public/images/dream-symbols/infant.webp` | 184,695 | 53,666 | 1024×1024 |
| `public/images/dream-symbols/jewels.webp` | 314,044 | 132,332 | 1024×1024 |
| `public/images/dream-symbols/joseph-prophet.webp` | 355,404 | 168,864 | 1024×1024 |
| `public/images/dream-symbols/jungle.webp` | 408,572 | 205,450 | 1024×1024 |
| `public/images/dream-symbols/key.webp` | 184,455 | 66,444 | 1024×1024 |
| `public/images/dream-symbols/kid.webp` | 135,651 | 36,230 | 1024×1024 |
| `public/images/dream-symbols/light.webp` | 246,613 | 87,180 | 1024×1024 |
| `public/images/dream-symbols/lime.webp` | 312,344 | 141,520 | 1024×1024 |
| `public/images/dream-symbols/lion.webp` | 359,520 | 150,538 | 1024×1024 |
| `public/images/dream-symbols/milk.webp` | 171,551 | 46,676 | 1024×1024 |
| `public/images/dream-symbols/mirror.webp` | 373,129 | 176,942 | 1024×1024 |
| `public/images/dream-symbols/moon.webp` | 177,274 | 44,788 | 1024×1024 |
| `public/images/dream-symbols/mother.webp` | 227,115 | 82,218 | 1024×1024 |
| `public/images/dream-symbols/mountain.webp` | 356,353 | 168,442 | 1024×1024 |
| `public/images/dream-symbols/nest.webp` | 377,806 | 174,470 | 1024×1024 |
| `public/images/dream-symbols/orphan.webp` | 1,237,288 | 69,956 | 1024×1024 |
| `public/images/dream-symbols/pigeon.webp` | 243,049 | 97,220 | 1024×1024 |
| `public/images/dream-symbols/pomegranate.webp` | 329,922 | 143,696 | 1024×1024 |
| `public/images/dream-symbols/pool.webp` | 332,690 | 150,288 | 1024×1024 |
| `public/images/dream-symbols/rabbit.webp` | 426,047 | 209,036 | 1024×1024 |
| `public/images/dream-symbols/rain.webp` | 249,455 | 98,900 | 1024×1024 |
| `public/images/dream-symbols/rainbow.webp` | 216,041 | 77,278 | 1024×1024 |
| `public/images/dream-symbols/ring.webp` | 201,530 | 80,828 | 1024×1024 |
| `public/images/dream-symbols/river.webp` | 345,840 | 167,170 | 1024×1024 |
| `public/images/dream-symbols/road.webp` | 266,526 | 106,544 | 1024×1024 |
| `public/images/dream-symbols/rooster.webp` | 441,883 | 199,082 | 1024×1024 |
| `public/images/dream-symbols/ruby.webp` | 235,679 | 88,824 | 1024×1024 |
| `public/images/dream-symbols/runaway.webp` | 229,880 | 83,494 | 1024×1024 |
| `public/images/dream-symbols/salt.webp` | 351,881 | 176,424 | 1024×1024 |
| `public/images/dream-symbols/scorpion.webp` | 263,511 | 111,868 | 1024×1024 |
| `public/images/dream-symbols/sea.webp` | 427,376 | 227,994 | 1024×1024 |
| `public/images/dream-symbols/sheep.webp` | 269,274 | 117,440 | 1024×1024 |
| `public/images/dream-symbols/shoes.webp` | 291,946 | 122,032 | 1024×1024 |
| `public/images/dream-symbols/sky.webp` | 183,092 | 58,042 | 1024×1024 |
| `public/images/dream-symbols/snake.webp` | 301,496 | 124,004 | 1024×1024 |
| `public/images/dream-symbols/snow.webp` | 324,421 | 156,476 | 1024×1024 |
| `public/images/dream-symbols/soap.webp` | 217,923 | 83,310 | 1024×1024 |
| `public/images/dream-symbols/swimming.webp` | 209,965 | 68,806 | 1024×1024 |
| `public/images/dream-symbols/tasbih.webp` | 215,972 | 71,888 | 1024×1024 |
| `public/images/dream-symbols/teeth.webp` | 120,395 | 33,548 | 1024×1024 |
| `public/images/dream-symbols/thief.webp` | 191,941 | 49,738 | 1024×1024 |
| `public/images/dream-symbols/thunderstorm.webp` | 193,723 | 66,394 | 1024×1024 |
| `public/images/dream-symbols/tiger.webp` | 363,259 | 176,160 | 1024×1024 |
| `public/images/dream-symbols/travel.webp` | 349,774 | 160,690 | 1024×1024 |
| `public/images/dream-symbols/tree.webp` | 312,204 | 146,130 | 1024×1024 |
| `public/images/dream-symbols/umbrella.webp` | 141,169 | 41,262 | 1024×1024 |
| `public/images/dream-symbols/vehicles.webp` | 294,465 | 123,652 | 1024×1024 |
| `public/images/dream-symbols/water.webp` | 264,757 | 94,632 | 1024×1024 |
| `public/images/dream-symbols/wedding.webp` | 180,644 | 53,068 | 1024×1024 |
| `public/images/dream-symbols/well.webp` | 291,172 | 119,056 | 1024×1024 |
| `public/images/dream-symbols/wind.webp` | 192,311 | 60,346 | 1024×1024 |
| `public/images/experiences/ancientsymbols-experience-page.webp` | 127,721 | 79,338 | 1200×1599 |
| `public/images/experiences/calander-experience-page.webp` | 18,183 | 11,166 | 736×736 |
| `public/images/experiences/dream-experience-page.webp` | 283,349 | 277,344 | 736×1307 |
| `public/images/experiences/dream2-experience-page.webp` | 78,430 | 68,510 | 736×736 |
| `public/images/experiences/psychology-experience-page.webp` | 184,188 | 191,208 | 736×920 |
| `public/images/experiences/psychologytest-experience-page.webp` | 105,210 | 84,136 | 1200×840 |
| `public/images/experiences/relationship-experience-page.webp` | 55,331 | 38,010 | 1200×799 |
| `public/images/experiences/selfawareness-experience-page.webp` | 61,495 | 48,100 | 735×490 |
| `public/images/experiences/tarotsymbols-experience-page.webp` | 349,427 | 340,028 | 941×1672 |
| `public/images/other-fals/water.webp` | 116,749 | 87,288 | 1200×675 |
| `public/images/psychology/articles/afsordegi.webp` | 46,234 | 36,108 | 626×626 |
| `public/images/psychology/articles/ezterab-va-estres.webp` | 63,323 | 42,496 | 1200×800 |
| `public/images/psychology/articles/personal-growth-cbt-practical-techniques.webp` | 144,720 | 114,536 | 1080×1080 |
| `public/images/psychology/articles/psychology-tests.webp` | 69,508 | 50,546 | 736×736 |
| `public/images/psychology/articles/raabete-attefi.webp` | 52,202 | 33,642 | 1080×1080 |
| `public/images/psychology/articles/ravanshenasi-omoomi.webp` | 79,410 | 56,902 | 735×919 |
| `public/images/psychology/articles/salamat-ravan.webp` | 54,651 | 29,242 | 1000×1500 |
| `public/images/psychology/articles/scientific-personality-psychology-big-five-hexaco.webp` | 41,898 | 35,042 | 626×626 |
| `public/images/psychology/articles/self-awareness-and-self-knowledge.webp` | 21,321 | 12,874 | 736×736 |
| `public/images/psychology/articles/self-esteem-and-self-confidence.webp` | 160,798 | 143,792 | 1024×1024 |
| `public/images/psychology/tests/cesd-20-card.webp` | 78,177 | 59,176 | 980×980 |
| `public/images/psychology/tests/cesd-20-hero.webp` | 146,124 | 123,454 | 1199×685 |
| `public/images/psychology/tests/dass-42-card.webp` | 69,385 | 50,002 | 1200×800 |
| `public/images/psychology/tests/dass-42-hero.webp` | 45,696 | 34,524 | 736×414 |
| `public/images/psychology/tests/gad-7-card.webp` | 113,954 | 72,970 | 1200×1200 |
| `public/images/psychology/tests/tests-overview-interpretation.webp` | 58,841 | 43,758 | 1536×1024 |
| `public/images/psychology/tests/tests-overview-scoring.webp` | 38,586 | 25,410 | 736×414 |
| `public/images/psychology/tests/tests-overview-source.webp` | 119,133 | 87,126 | 1600×1066 |
| `public/images/tarot/cards/tarot-moon.webp` | 457,976 | 456,454 | 1024×1536 |
| `public/images/tarot/cards/tarot-star.webp` | 194,574 | 188,502 | 735×1105 |
| `public/images/tarot/cards/tarot-sun.webp` | 185,292 | 160,360 | 1024×1024 |
| `public/images/tarot/cards/tarot-wheel.webp` | 171,559 | 157,860 | 736×1104 |

### 3.3 New files
- `public/og-image.jpg` — 1200×630 branded Open Graph image, 63,446 B.
- `src/app/robots.ts` — generated robots.txt.
- `production-readiness-report.md` — this report.

---

## 4. Image cleanup

| Metric | Before | After |
|---|---|---|
| Public directory size | 87,472,481 B (83.42 MiB) | 33,539,303 B (31.99 MiB) |
| Public files | 395 | 285 |
| `public/` images removed | — | 111 assets (36,177,709 B) |
| Files named `.webp` that were not WebP | 181 (179 JPEG-bytes, 2 PNG-bytes) | 0 |
| WebP re-encoded in place | — | 158 files (38.2 MB → 20.4 MB) |
| `src/` size | 4,785,478 B (219 files) | 4,771,683 B (214 files) |

- **Tarot deck**: 78 raw PNG scans (`tarot-cards (1..78).PNG`, 33,126,675 B) removed. All 78 expected `.webp` files (`major-1..22`, `wands/cups/swords/pentacles` × `ace..ten,page,knight,queen,king`) exist and `tarotImageSrc()` maps every card to `.webp`; no code references PNG, and no fallback uses PNG.
- **Duplicate groups (18, SHA-256 verified)**:
  - 5 dream pairs: `public/dream/*.webp` removed; `/images/atlas/dream/*.webp` kept (atlas data references them).
  - 3 ancient pairs: `public/images/ancient/{ankh,serpent,spiral}.webp` removed; `/images/atlas/ancient/*` kept. The remaining two files in `public/images/ancient/` (`ancient-evil-eye.webp`, `ancient-tree-of-life.webp`) were also unreferenced and removed.
  - 9 psychology article pairs: canonical data-referenced names kept (`afsordegi`, `ezterab-va-estres`, `raabete-attefi`, `salamat-ravan`, `ravanshenasi-omoomi`, `self-awareness-and-self-knowledge`, `self-esteem-and-self-confidence`, `scientific-personality-psychology-big-five-hexaco`, `personal-growth-cbt-practical-techniques`); the unreferenced duplicate names removed (`depression`, `extera`, `extera2`, `psychology2`, `psychology3`, `psychology`, `relationship`, `selfconfidence`). Also removed unreferenced non-duplicate article images `loveyourself.webp`, `psychology5.webp`, `psychology6.webp` after reference check.
  - 1 group where **both** copies were unreferenced: `psychology/articles/psychologytest.webp` and `psychology/tests/dass-42-backup.webp` → both removed.
- Other unreferenced files removed: `public/images/sections/cooking-editorial.jpg`, `public/images/sections/psychology-calm.jpg`, `public/images/hafez/hafez-2.jpg`, default create-next-app SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`).
- **Uncertain / preserved**: fonts (`public/fonts/IRANSansWeb.woff2`, `IranNastaliq.ttf`), favicon (`src/app/favicon.ico`), all 101 dream-symbol images (all claimed by the registry), atlas images, Hafez `hafez-3.jpg`, tarot WebPs, AI and experience images. No uncertain asset was deleted.

---

## 5. Security

### Quota secret behaviour (`src/lib/quota.ts`)
- **Production runtime** (`NODE_ENV=production` or hosted env): `QUOTA_COOKIE_SECRET` is required and must be at least **32 characters**. Missing → `quotaConfigError()` says it is not set; too short → "too short". In both cases `reserveQuota()` returns `unavailable`, `createQuotaContext()` issues no cookie, and the API routes return HTTP 503 `quota_unavailable` before any model call.
- **Development**: if `QUOTA_COOKIE_SECRET` has ≥16 chars it is used; otherwise a fixed, explicitly local-only value is used. This value is never accepted in production.
- No hardcoded production secret; no secret is generated per request; no secret value is logged.
- Verified in a production-mode run (end-to-end HTTP): without the secret, `POST /api/tabir-khab` returned **503 `quota_unavailable`** (even with a provider key set) and `GET /api/tabir-khab/quota` returned the same; server log printed the configuration reason only.
- Verified by module test: no secret → fail closed; weak secret → fail closed; strong secret → quota enforced (remaining 1, 0, then `limit`); valid signed cookie → same identity and no new cookie; tampered cookie → rejected, new identity and new cookie issued.

### Cookie validation
- `nv_uid` = `identity.expiry.hmac` signed with HMAC-SHA256; compared with `timingSafeEqual`; identity format and expiry checked; attributes `Path=/; Max-Age=400 days; HttpOnly; SameSite=Lax; Secure` (Secure set when `NODE_ENV=production`). Client-supplied identifiers are never accepted.

### Rate limiter
- The existing in-memory limiter in `src/app/api/tabir-khab/route.ts` remains (15 requests/minute per client key; key from `x-forwarded-for` / `x-real-ip`). **Limitation:** it is per process and resets on restart; it is not shared between multiple app instances. A persistent per-IP daily limit (20/day) also exists in the quota store when D1 or SQLite is configured. For the single Passenger instance on cPanel this is usable; for multi-instance/serverless hosting, move the rate limit to a shared store (D1 table is the natural fit). Do not assume strong abuse protection: a user who clears cookies gets a new identity, bounded only by the per-IP daily limit, and IP headers are trusted as sent by the front proxy.

### AI API security
- API keys are read only on the server (`src/lib/ai/config.ts`), never sent to the client.
- Request validation preserves limits (500 chars/message, 12 messages, 3600 total chars), role validation, and language checks.
- Provider chain unchanged: Gemini → Cloudflare → OpenRouter → Z.ai → Groq → SambaNova → Cohere; model fallback list unchanged.
- With no provider key configured, the API returns 503 `not_configured` listing only environment variable **names** (verified at runtime).
- Error responses never include keys or internal errors.

### Environment variables required for production
Build time: `NEXT_PUBLIC_IS_LIVE`, `NEXT_PUBLIC_SITE_URL`.
Runtime: `QUOTA_COOKIE_SECRET`; storage (`CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_D1_DATABASE_ID`, `CLOUDFLARE_D1_API_TOKEN` or `CLOUDFLARE_API_TOKEN`) **or** (`QUOTA_SQLITE_PATH`, `QUOTA_SQLITE_ALLOW=1`); at least one provider key (`GEMINI_API_KEY`, `CLOUDFLARE_API_TOKEN`+`CLOUDFLARE_ACCOUNT_ID`, `OPENROUTER_API_KEY`, `ZAI_API_KEY`, `GROQ_API_KEY`, `SAMBANOVA_API_KEY`, `COHERE_API_KEY`). No values are written in this report.

---

## 6. SEO

- **Canonical domain**: `https://nilvamoon.ir` (default in `src/lib/site.ts`; overridable with `NEXT_PUBLIC_SITE_URL`). Netlify preview URL removed from code.
- **Indexing rule** (`IS_LIVE`, final behaviour): development → noindex; preview deployments (`CONTEXT=deploy-preview|branch-deploy|preview|development`, `VERCEL_ENV=preview|development`, `DEPLOY_ENV=preview`) → noindex even if `NEXT_PUBLIC_IS_LIVE=true`; production build → **noindex by default**, and `index` only when `NEXT_PUBLIC_IS_LIVE=true` is set at build time.
  Verified matrix (module test, final phase): development false; production (unset) false; production + `NEXT_PUBLIC_IS_LIVE=false` false; production + `NEXT_PUBLIC_IS_LIVE=true` true; preview + `NEXT_PUBLIC_IS_LIVE=true` false; development + `NEXT_PUBLIC_IS_LIVE=true` false.
- **Indexing-enabled build** (`NEXT_PUBLIC_IS_LIVE=true` at build time, run through standalone server):
  - Homepage and checked subpages meta: `index, follow`.
  - `robots.txt`: `User-Agent: *`, `Allow: /`, `Disallow: /api/`, `Host: https://nilvamoon.ir`, `Sitemap: https://nilvamoon.ir/sitemap.xml`.
  - `sitemap.xml`: **220 URLs** (static pages, fortunes, atlas symbols, psychology categories/articles/tests, dream archive pages and published symbols). All URLs use `https://nilvamoon.ir`; no `/api/` URL.
- **Indexing-disabled build (default; `NEXT_PUBLIC_IS_LIVE` unset or `false`)**: homepage and subpages `noindex, nofollow`; `robots.txt` allows `/` and disallows `/api/`, with **no** `Disallow: /` and no `Sitemap` line, so crawlers can read the page-level noindex; `sitemap.xml` is empty (`<urlset>` with 0 URLs).
- **Final phase note**: the earlier version of this section described indexing on by default. The final phase reversed that to off by default, as requested. See Section 11 for the exact final test results.
- **Open Graph**: `public/og-image.jpg` exists (1200×630, 63,446 B, image/jpeg). All 4 reference sites (layout, homepage, test page metadata) now resolve to `https://nilvamoon.ir/og-image.jpg`. Fetched through the production server: 200, `image/jpeg`. No broken metadata image URLs remain. Twitter card image uses the same file.
- Existing JSON-LD and canonical tags were left intact; no routes were removed.

---

## 7. Psychology tests

- **Original failure reason**: `tests/scoring.test.mjs` imports `src/lib/*.ts` and `src/data/*.ts` directly. On Node 20, `.ts` modules cannot be loaded natively, so the test failed before assertions. `tests/alias-loader.mjs` only resolved `@/` paths; it did not transpile TypeScript. (This environment has Node 26.14.0, where native TypeScript made the test pass; the loader fix removes that version dependency.)
- **Fix**: `tests/alias-loader.mjs` now has a `load()` hook that compiles `.ts`/`.tsx` files with the installed `typescript` package (`transpileModule`, ESNext, react-jsx); `@/` resolution stays. `package.json` test script unchanged. `tests/scoring.test.mjs` only removed an unused variable.
- **Scoring logic untouched**: `src/lib/dass42.ts`, `src/lib/gad7.ts`, `src/lib/cesd20.ts` and their data files were not changed (only the dead `image` field was removed from DASS-42 content).
- **Actual results** (Node 26.14.0, `npm run test:scoring`): **14 tests, 14 pass, 0 fail** — CES-D (reverse items, 15/16 threshold, missing/invalid rejected), GAD-7 (0–21 scaling, boundaries 4/5, 9/10, 14/15, optional impact question not scored, missing rejected), DASS-42 (all-1 gives 14 per domain with expected bands, 0 and 42 extremes, missing rejected).
- **Unverified**: not executed on a physical Node 20 or Node 22 binary; clinical content review (Persian translations/short labels) remains a human task as noted in project docs.

---

## 8. Build and lint

| Check | Before | After |
|---|---|---|
| Production build (`next build`) | Pass, 268/268 pages | Pass, 269/269 pages (new `robots.txt` route), exit 0 |
| Route table rows | 94 | 94 (no existing route removed) |
| Generated page count | 268 | 269 (+1 robots.txt) |
| ESLint | 10 errors, 14 warnings (exit 1) | **0 errors, 0 warnings** (exit 0) |
| TypeScript (`tsc --noEmit`) | not recorded before; config unchanged | Pass, exit 0 |
| Scoring tests | 14/14 pass on Node 26 | 14/14 pass, exit 0 |
| Public size | 87,472,481 B / 395 files | 33,539,303 B / 285 files |
| `src` size | 4,785,478 B / 219 files | 4,771,683 B / 214 files |
| Standalone build output | not enabled | 146.84 MiB incl. public and traced `node_modules` |

- Route and image checks (production standalone server, `PORT=3123 HOSTNAME=127.0.0.1 NODE_ENV=production`): `/`, `/fal/hafez`, `/fal/tarot`, `/fal/coffee`, `/fal/candle`, `/fal/tea`, `/fal/love`, `/tabir-khab`, `/tabir-khab/ai`, `/tabir-khab/library`, `/tabir-khab/library/symbol/ab`, `/psychology`, `/psychology/articles/afsordegi`, `/psychology/tests`, `/psychology/tests/dass-42`, `/psychology/tests/gad-7`, `/psychology/tests/cesd-20`, `/atlas`, `/atlas/dream/water`, `/atlas/dream/snake`, `/atlas/ancient/sun`, `/atlas/tarot/sun`, `/cooking`, `/calendar`, `/calendar/tabdil-tarikh` (308 → `/calendar#date-converter`), `/ai`, `/magazine` → **all 200**. `/nonexistent-page` and `/atlas/dream/not-real` → 404 (proxy validation works). `/calendar/tabdil-tarikh` intentionally redirects to the calendar date-converter section.
- Image optimizer: `/_next/image?url=%2Fimages%2Ftarot%2Fcards%2Fmajor-1.webp&w=640&q=75` → 200 `image/webp`; `/fonts/IRANSansWeb.woff2` → 200; `/og-image.jpg` → 200.
- Static asset reference scan across `src/**/*.{ts,tsx,css,json}`: 96 static local references, **0 missing**; dream-symbol registry 101/101 files claimed, 0 unclaimed, 0 missing; 78/78 tarot WebPs present.
- `src/` import graph: only the 6 deleted modules were unreachable; `src/proxy.ts` is a Next.js proxy entry point and was kept.
- AI API runtime: 503 `quota_unavailable` fail-closed verified without secret; 503 `not_configured` verified with no provider keys. Real provider inference was not tested (requires real keys and network).

---

## 9. Hosting readiness

- **Target**: Iranian Node.js hosting (cPanel Node.js App / Passenger / LiteSpeed), Linux, domain `nilvamoon.ir`.
- **Node.js version**: use **Node 22 LTS or 24**. `node:sqlite` used by the local quota store needs Node ≥ 22.3. Tested locally on Node 26.14.0.
- **Standalone output**: recommended and enabled (`output: "standalone"` in `next.config.ts`). Verified with this Next 16.4.6 project including `cacheComponents`, `partialPrefetching`, App Router, API routes, image optimization (sharp traced into `.next/standalone/node_modules/sharp` + platform `@img` package), and local assets.
- **Build location**: run `npm ci` and `npm run build` **on the Linux host** (or a Linux machine with the same OS/arch) so the traced sharp native binary matches the server. Do not upload `node_modules` or `.next` built on Windows.
- **Startup method**:
  1. On the host: `npm ci`, then build with production public envs set (see below).
  2. Run `npm run prepare:deploy` (final phase). This runs the build, copies `public` into `.next/standalone`, copies `.next/static` into `.next/standalone/.next/static`, checks the startup files, and reports the package size. Next 16 standalone output already contained `public/`; the script copies it again to be sure.
  3. Set the cPanel Node.js App **Application startup file** to `server.js` in the project root. This small wrapper loads `.next/standalone/server.js`, binds to `127.0.0.1`, and does not set a port (Passenger provides `PORT`). Using `.next/standalone/server.js` directly also worked in local tests if the panel accepts a subpath, but the wrapper gives a stable root path and avoids host `HOSTNAME` problems.
  4. Verified locally: the generated `.next/standalone/server.js` and the root `server.js` wrapper both started and served all tested routes. Not tested on Passenger itself.
- **Estimated production disk**: standalone folder ≈ **147 MiB** (32 MiB `public`, Next server + traced modules ≈ 115 MiB) once `.next/static` is copied. A full `node_modules` install is ≈ 467 MiB, so standalone saves about **320 MiB** of deployment disk.
- **Build-time environment variables** (must be set before `next build`; `NEXT_PUBLIC_*` are baked into the build):
  - `NEXT_PUBLIC_IS_LIVE=true` — needed only after launch approval. It enables indexing and a non-empty sitemap. If it is unset or `false`, the production build is `noindex, nofollow` and the sitemap is empty. Changing it needs a new build. Preview contexts stay noindex even when it is `true`.
  - `NEXT_PUBLIC_SITE_URL=https://nilvamoon.ir` — optional override; default is already this domain.
- **Runtime environment variables** (set in cPanel Node.js App environment; never commit):
  - `NODE_ENV=production`
  - `QUOTA_COOKIE_SECRET` — random, at least 32 characters (example generation: `openssl rand -base64 48`).
  - Quota storage, choose one:
    - Local SQLite on this single-instance host: `QUOTA_SQLITE_PATH=/home/<cpuser>/quota.sqlite`, `QUOTA_SQLITE_ALLOW=1` (no Vercel detection on this host; schema tables are created automatically).
    - Or Cloudflare D1: `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_D1_DATABASE_ID`, `CLOUDFLARE_D1_API_TOKEN` (or `CLOUDFLARE_API_TOKEN`); schema in `scripts/quota-schema.sql` (also auto-created).
  - AI provider keys (at least one; each missing key only disables that provider): `GEMINI_API_KEY`, `CLOUDFLARE_API_TOKEN` (+ `CLOUDFLARE_ACCOUNT_ID`), `OPENROUTER_API_KEY`, `ZAI_API_KEY`, `GROQ_API_KEY`, `SAMBANOVA_API_KEY`, `COHERE_API_KEY`.
  - Do not reuse `.env.local` from development as the production config; create production values in the hosting panel or an untracked `.env.production`.
- **Dependencies**: `package.json` and `package-lock.json` unchanged. No unused dependency found: `lucide-react` and `motion` are used in components; `next`, `react`, `react-dom` are runtime; all devDependencies are used by build/lint/test/tailwind/typescript. `sharp@0.35.5` comes from Next itself (`next` → `sharp`), so no new dependency was needed for image conversion or runtime optimization.

---

## 10. Remaining manual tasks

1. **Configure hosting environment variables** listed in Section 9 (build-time and runtime), and generate a new `QUOTA_COOKIE_SECRET` of at least 32 random characters. This needs your hosting panel access.
2. **Build on the Linux host** (or Linux CI), run `npm run prepare:deploy`, and set the cPanel startup file to `server.js` (root wrapper). This needs your server access. Full steps are in `DEPLOYMENT-GUIDE.md`.
3. **Optional**: create a dedicated GAD-7 hero image (`public/images/psychology/tests/gad-7-hero.webp`) and change `heroImage` in `src/data/psychology-tests/gad-7.ts`. Until then, the existing `gad-7-card.webp` is used.
4. **Optional**: verify the AI providers with real keys and network access from the host (the fallback chain compiles and runs, but no real model response was tested here).
5. **Decision**: if the site will run on more than one app instance or serverless, move the in-memory rate limiter (15 req/min) to the existing D1/SQLite quota store. On a single Passenger instance it works as-is.
6. **Review and commit** the changes when satisfied. This is done in the final phase; see Section 11. The rollback point tag `pre-production-cleanup-2026-12-26` points to the original clean commit; no destructive git command was used.

---

## 11. Final production preparation phase (2026-12-26)

### 11.1 What changed in this final phase

| File | Change |
|---|---|
| `src/lib/site.ts` | Indexing is now **disabled by default**. `IS_LIVE` is true only when `NEXT_PUBLIC_IS_LIVE=true` at build time in production; development and preview are always false. |
| `src/app/robots.ts` | When indexing is off, `robots.txt` no longer uses `Disallow: /`; it allows `/`, disallows `/api/`, and omits `Sitemap`. When indexing is on, it adds `Host` and `Sitemap`. |
| `server.js` (new, project root) | Minimal Passenger/cPanel startup wrapper. Loads `.next/standalone/server.js`, binds `127.0.0.1`, and does not set a port. |
| `scripts/prepare-deploy.mjs` (new) | Cross-platform deploy preparation: builds the app, copies `public` into `.next/standalone`, copies `.next/static` into `.next/standalone/.next/static`, checks startup files, and reports package size. Does not delete source files or upload anything. |
| `package.json` | Added script `"prepare:deploy": "node scripts/prepare-deploy.mjs"`. No dependency or version changes. |
| `.env.example` (new) | Grouped variable names and safe placeholders only: website/SEO, AI providers, Cloudflare Workers AI, Cloudflare D1, quota/security, optional SQLite, other runtime settings, test-only base URL overrides. |
| `.gitignore` | Keeps `.env*` ignored, with an exception for `.env.example`. |
| `DEPLOYMENT-GUIDE.md` (new) | Persian deployment guide for the website owner: Node version, app root, startup file, env vars, Linux build, upload lists, install, restart, domain/SSL, checks, troubleshooting, cPanel logs, updates, Git rollback, indexing activation. |
| `production-readiness-report.md` | Updated earlier SEO/hosting statements and added this final section. |

No routes, pages, content, scoring formulas, AI fallback order, D1 integration, styles, animations, or dependencies were changed in this phase.

### 11.2 Verification results (final)

**Environment:** Windows 11 (Git Bash), Node.js **v26.14.0**, npm 11.21.3; Next.js 16.4.6, React 19.3.0. Linux and Node 22/24 were not available and were **not physically tested**.

| Check | Command | Result |
|---|---|---|
| ESLint | `npm run lint` | Exit 0, **0 errors, 0 warnings** |
| TypeScript | `npx tsc --noEmit` | Exit 0 |
| Scoring tests | `npm run test:scoring` | **14/14 pass**, exit 0 (Node 26.14.0; single `DEP0205` warning from existing loader) |
| Production build + package | `npm run prepare:deploy` | Exit 0; **269/269 static pages**; route table unchanged (94 rows) |
| Final deployment package | `.next/standalone` after script | **140.58 MiB (147,410,331 bytes)**; live-mode build was 140.67 MiB (147,506,914 bytes) |
| Asset verification script | Node script | 285 public files; **259/259 `.webp` files are real WebP**; tarot **78/78**; dream symbols **101/101** with 0 missing and 0 unclaimed; **197 local references, 0 missing**; required assets present |
| SEO/quota module checks | Node script | **16/16 pass** (8 `IS_LIVE` matrix cases + 8 quota/secret/cookie checks) |

**Asset notes:** The 24 non-WebP images in `public/` are intentional JPGs plus `og-image.jpg`. One pre-existing file, `public/images/experiences/love.jpg` (619,721 B), is PNG bytes with a `.jpg` extension. It renders correctly and the Next image optimizer accepts it. It was not changed in this task.

**Indexing enabled** (temporary build with `NEXT_PUBLIC_IS_LIVE=true`, tested on the standalone server, then overwritten by the final default build):
- `/`, `/fal/hafez`, `/psychology/tests/dass-42`, `/atlas/dream/water`: `<meta name="robots" content="index, follow">`.
- Canonical and Open Graph URLs use `https://nilvamoon.ir` (e.g. canonical `https://nilvamoon.ir/fal/hafez`; image `https://nilvamoon.ir/og-image.jpg`).
- `robots.txt`: `Allow: /`, `Disallow: /api/`, `Host: https://nilvamoon.ir`, `Sitemap: https://nilvamoon.ir/sitemap.xml`.
- `sitemap.xml`: **220 URLs**, all `https://nilvamoon.ir`, **0** `/api/` URLs.

**Indexing disabled** (final default build, `NEXT_PUBLIC_IS_LIVE` unset):
- `/`, `/fal/tarot`, `/atlas/dream/water`, `/psychology/tests/gad-7`: `<meta name="robots" content="noindex, nofollow">`.
- Canonical `https://nilvamoon.ir` and `og:url` / `og:image` still use the production domain.
- `robots.txt`: `User-Agent: *`, `Allow: /`, `Disallow: /api/`; **no** `Disallow: /` and no `Sitemap` line (crawlers can read the noindex directive).
- `sitemap.xml`: valid XML with **0 URLs**.

**Routes and runtime** (final standalone server started through the root `server.js` wrapper, `NODE_ENV=production`, port 3126 on loopback):
- **200** for `/`, `/fal`, `/fal/hafez`, `/fal/tarot`, `/fal/coffee`, `/fal/candle`, `/fal/tea`, `/fal/love`, `/fal/daily`, `/fal/birth-month`, `/fal/istikhara`, `/tabir-khab`, `/tabir-khab/ai`, `/tabir-khab/library`, `/tabir-khab/library/symbol/ab`, `/psychology`, `/psychology/articles/afsordegi`, `/psychology/tests`, `/psychology/tests/dass-42`, `/psychology/tests/gad-7`, `/psychology/tests/cesd-20`, `/atlas`, `/atlas/dream/water`, `/atlas/dream/snake`, `/atlas/ancient/sun`, `/atlas/tarot/sun`, `/cooking`, `/cooking/iranian`, `/calendar`, `/ai`, `/magazine`, `/experiences`.
- `/calendar/tabdil-tarikh` → **308** redirect to `/calendar#date-converter` (existing intended behaviour).
- `/no-such-page-final2` → **404**; `/atlas/dream/not-real-final2` → **404**.
- `/og-image.jpg` → 200 `image/jpeg`, 63,446 B; `/fonts/IRANSansWeb.woff2` → 200 `font/woff2`; `/_next/image?url=%2Fimages%2Fdream-symbols%2Fwater.webp&w=640&q=75` → 200 `image/webp`; `/favicon.ico` → 200 `image/x-icon`; `/robots.txt` → 200 `text/plain`; `/sitemap.xml` → 200 `application/xml`.

**API and quota security over HTTP:**
- Invalid input `{messages:[]}` → **400** `invalid_input`; malformed JSON → **400**.
- No AI provider keys → **503** `not_configured`, listing environment variable names only.
- No `QUOTA_COOKIE_SECRET` or a weak (14-character) secret, with a fake provider key set: `POST /api/tabir-khab` and `GET /api/tabir-khab/quota` → **503** `quota_unavailable`. Logs contained only the configuration reason, with **0** matches for the fake key value and **0** stack-trace lines.
- Valid secret + local SQLite: `GET /quota` → **200** `{"enforced":true,"limit":2,"remaining":2}` and a `Set-Cookie: nv_uid=…; Path=/; Max-Age=34560000; HttpOnly; SameSite=Lax; Secure` header.
- Valid cookie → same identity, no new cookie; tampered cookie → rejected, new identity and new cookie issued. Module test: 2 reservations allowed, 3rd returns `limit`.
- Real AI provider inference was **not** tested (no valid keys or external provider calls). No mock data replaced real functionality.

**Browser check** (packaged preview Chromium): homepage and `/psychology/tests/dass-42` loaded with **no console messages**; every homepage network request returned 200. A coordinate click on a test radio did not change the selection in this check, so the full interactive questionnaire flow was not re-verified in the browser (its scoring logic is unchanged and scoring tests pass).

### 11.3 Remaining warnings and limitations

- The rate limiter is still an in-memory `Map` (15 requests/minute per client key). It resets on restart and is not shared between processes. It is usable on one Passenger instance; move it to D1/SQLite if the site runs on multiple instances.
- A user who clears cookies gets a new identity; the per-IP daily limit (20) is the only bound for that case. This is the existing design.
- AI provider APIs and Cloudflare D1 may be unreachable or slow from Iranian shared hosting. If D1 is unreachable and local SQLite is not enabled, quota fails closed with 503 and AI chat is unavailable; the rest of the site continues to work. Enabling `QUOTA_SQLITE_PATH` + `QUOTA_SQLITE_ALLOW=1` gives a working single-instance quota store.
- Linux, Node 22/24, and Passenger/LiteSpeed were not available. All runtime checks used Node 26.14.0 on Windows. Native modules such as `sharp` must be installed/built on Linux; do not upload a Windows build.
- `scripts/prepare-deploy.mjs` uses `shell: true` on Windows only to run `npm.cmd`; Node prints a harmless `DEP0190` deprecation warning there.
- The test run prints Node's `DEP0205` deprecation warning for `module.register()` in the existing test loader; tests pass.
- The GAD-7 dedicated hero image is still optional; the page uses the existing `gad-7-card.webp`.
- `public/images/experiences/love.jpg` is PNG data with a `.jpg` name (pre-existing). It renders and optimizes correctly. Not changed.
- `.env.local` exists in the local workspace (ignored, not committed) and was not modified.

### 11.4 Hosting assumptions (not confirmed with the hosting provider)

- The host provides cPanel Node.js App (Passenger/LiteSpeed) with Node 22 or 24, a terminal or file manager, persistent disk (~150 MiB package plus build workspace), and environment variable settings.
- Application root = the project folder; Passenger sets `PORT`; the root `server.js` wrapper is accepted as the startup file and binds to `127.0.0.1`.
- cPanel supports AutoSSL / Let's Encrypt for `nilvamoon.ir` and exposes app logs.
- DNS for `nilvamoon.ir` can point to the hosting IP. If an assumption is false, adjust according to the panel; do not change ports manually.

### 11.5 Final launch checklist

- [ ] Set cPanel runtime env: `NODE_ENV=production`, `QUOTA_COOKIE_SECRET` (at least 32 random characters), quota storage (D1 variables or `QUOTA_SQLITE_PATH` + `QUOTA_SQLITE_ALLOW=1`), and at least one AI provider key.
- [ ] Upload source without `.env.local`, Windows `node_modules`, Windows `.next`, temp folders, or databases.
- [ ] On the Linux host: `npm ci`, then `NEXT_PUBLIC_IS_LIVE=false NEXT_PUBLIC_SITE_URL=https://nilvamoon.ir npm run prepare:deploy`.
- [ ] In cPanel: select Node 22/24, set application root to the project folder, set startup file to `server.js`, and restart the app.
- [ ] Verify `https://nilvamoon.ir/` loads with `noindex, nofollow`; `robots.txt` has no `Disallow: /`; sitemap is empty; `/og-image.jpg` and fonts return 200; a missing page returns 404.
- [ ] Connect `nilvamoon.ir` DNS and enable SSL; confirm HTTPS works.
- [ ] Review the live site while indexing is off; check app logs (`[ai]`, `[quota]`) and cPanel errors.
- [ ] After approval: `NEXT_PUBLIC_IS_LIVE=true NEXT_PUBLIC_SITE_URL=https://nilvamoon.ir npm run prepare:deploy`, restart, verify `index, follow`, the robots `Sitemap` line, and 220 sitemap URLs; submit the sitemap in Google Search Console.
- [ ] Optional: add dedicated GAD-7 hero art; monitor memory and logs; move the rate limiter to shared storage for multiple instances.

### 11.6 Commit record

- **Main production commit:** `597462e2ea4b9e67c34030c42a6fac0eb4c15feb` (`Prepare NilvaMoon for production deployment`). It includes the earlier cleanup plus this final phase source, configuration, env example, wrapper, deploy script, Persian guide, and report before this addendum.
- This Section 11 addendum is saved in a small follow-up commit whose parent is the main production commit.
- Rollback tag preserved: `pre-production-cleanup-2026-12-26` → `3259b42`. Nothing was pushed to GitHub.
