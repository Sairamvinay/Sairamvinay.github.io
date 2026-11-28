# Sairamvinay Vijayaraghavan — Academic & ML Portfolio

Six static pages for GitHub Pages. No dependencies, build step, analytics, or backend. Works offline apart from external profile and paper links.

## Preview
Run `python3 -m http.server 8000` in this directory and open http://localhost:8000.

## Pages
- index.html: profile, biography, selected research, and news
- research.html: four dissertation studies and earlier projects
- publications.html: searchable conference, workshop, and manuscript entries
- experience.html: TikTok, Google/YouTube, GBM, UC Davis Health, Innovation Minds, education, and skills
- service.html: EARL, teaching, reviewing, mentorship, certifications

Shared styles are in assets/style.css. Interactions are in assets/site.js. The thesis PDF is in assets/documents/. The resume file, email contact links, and dissertation page have been removed. The site uses system fonts, so no third-party assets are required to render it.

## Source reconciliation
Content was updated from the November 2026 resume, LinkedIn PDF export, dissertation, and the public LinkedIn profile. GBM internship months differ between resume (July–September) and LinkedIn (August–October), so the page shows 2020. The bachelor's wording follows LinkedIn and the original site (Computer Science and Engineering), while the resume shortens it to Computer Science. Current TikTok work is described without internal performance numbers. Google internship metrics are from the supplied resume. Publication statuses follow the resume; manuscripts are labeled explicitly.

The results explorer uses Tables 5.4–5.6 in the dissertation (printed pages 91–93). Relative improvements compare Stage 2 with Stage 1 on the selected dataset. Sports Stage-1 NDCG@5 is 0.1879, as reported in Table 5.6.

## GitHub Pages
Copy the directory contents into the original Sairamvinay.github.io repository. Preserve `.nojekyll`. Choose the correct branch and / (root) in repository Settings → Pages. No hosting credentials or configuration for another provider are included. This local draft does not publish itself.

The original homepage remains in archive/original-homepage.md and original photos remain in images/. The monogram can be replaced with a current portrait later.

The CV is an on-site page at cv.html, with education, experience, service, and honors. No downloadable resume or email address is included. Publications are ordered newest first, with future workshops marked upcoming. The homepage news dates distinguish announcements in 2026 from workshop events in 2027.
