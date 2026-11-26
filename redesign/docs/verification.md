# Release verification

The November 26, 2026 build passed ESLint with zero warnings, TypeScript strict checking and the Next.js production export. A static audit checked all 28 content routes against the sitemap, resolved local links, image paths and build assets, checked for one primary heading per page and verified the published gallery assets.

The repository audit covers all 71 source images. Full-resolution production files and thumbnail proportions were checked against the originals. The current build uses the folded identity mark because the original transparent portrait was displayed inline in chat but unavailable as a source file.

The interactive React components passed DOM tests for all three discipline filters, both graphic-design subfilters, the all-work reset, four engineering links, expertise disclosures, gallery selection, keyboard wraparound and next/close controls. Navigation tests checked the mobile disclosure state, Escape, focus return and the active route. The DOM emulator supplied the native dialog open/close methods. These checks exercise application state and event handling.

The owner-only review deployment succeeded. An anonymous browser received the expected ChatGPT sign-in gate. The managed local preview relay timed out during startup. Desktop, tablet and phone visual inspection, native dialog focus trapping, WebGL rendering and real-device motion performance remain unverified. Browser performance scores and assistive-technology certification have not been measured.
