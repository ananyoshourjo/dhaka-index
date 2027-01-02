# Changelog

All notable changes are documented here.

## 1.9.9 - 2027-01-02

- Hide the older copy of a job when the feed moves it to another link, and carry bookmarks over to the current listing.

## 1.9.8 - 2026-12-29

- Rename the job detail action to Back and return to the previous page, including Bookmarks.

## 1.9.7 - 2026-12-27

- Hide jobs once their application deadline passes, even when the job feed has not changed.

## 1.9.6 - 2026-12-24

- Reduce database reads in the admin user list to help prevent outages when the daily database limit is reached.

## 1.9.5 - 2026-12-24

- Give the cover letter a photo-free header aligned with the letter body, with website and GitHub links in preview and PDF.

## 1.9.4 - 2026-12-24

- Match the cover letter header to the resume in preview and PDF, including the website and GitHub label and link wrapping.
- Preserve rich text formatting in job descriptions added through the admin portal.
- Update Better Auth to 1.7.16 in the web app and admin portal.

## 1.9.3 - 2026-12-14

- Preserve individual IDLC job links when importing vacancies so distinct roles no longer collapse into one careers page.

## 1.9.2 - 2026-11-27

- Match resume preview bullet wrapping and spacing to the exported PDF.

## 1.9.1 - 2026-11-27

- Keep PDF typography consistent with the resume and cover letter canvas.
- Update Next.js to address security advisories.

## 1.9.0 - 2026-11-15

- Add a public sitemap of active job pages for independent discovery and live publication verification.

## 1.8.4 - 2026-11-09

- Add an optional GitHub contact field with clickable links in resume and cover-letter previews and PDFs.
- Let the resume summary use the full document width when the photo is turned off.

## 1.8.3 - 2026-11-05

- Use Apply for every application button and remove the note beneath the original-posting fallback.

## 1.8.2 - 2026-11-05

- Offer the original job posting when a direct Apply link is unavailable, block confirmed broken destinations, and preserve application links across unchecked feed updates.

## 1.8.1 - 2026-11-03

- Update Better Auth in both applications to address security advisories.
- Improve profile editing with photo visibility, inclusion switches, resizable text editors, and clearer editable section titles.
- Smooth profile reordering and keep text selection separate from dragging.
- Clean pasted clipboard markers and encoded characters, and omit empty company separators in resumes.
- Improve whole-card job navigation and coordinate loading states with reduced-motion support.
- Wait for Cloudflare bindings before starting the local development app.

## 1.8.0 - 2026-10-26

- Introduce a responsive ASCII city landing page with interactive character trails.
- Animate job company and role text between cards and detail pages.
- Add automatic seniority tagging and live search with instant category and seniority filters.
- Add bookmark and archive tooltips.

## 1.7.4 - 2026-10-26

- Update runtime dependencies to address published security vulnerabilities.

## 1.7.3 - 2026-10-19

- Keep resume contact labels and their links together when the contact line wraps.

## 1.7.2 - 2026-10-10

- Improve job description readability and separate hiring stages from application instructions.
- Show Login to Apply for signed-out visitors and rename the category filter to All Categories.
- Keep usable job descriptions when optional content fields are malformed.

## 1.7.1 - 2026-10-08

- Polish job cards and detail pages with consistent Open and Apply actions, a flat divided layout, and balanced spacing.
- Use descriptive company and job URLs with redirects for existing links and a copy-link action.
- Normalize job descriptions into rich text and remove original-listing links.

## 1.7.0 - 2026-10-08

- Read complete job descriptions inside Dhaka Index and apply directly through employer application or candidate login links.
- Collect descriptions and application destinations in the daily crawler; support the same fields for admin job entry.
- Update Next.js and image/source-map dependencies to pass current production security checks.

## 1.6.6 - 2026-09-26

- Add a public landing page for logged-out visitors.
- Simplify sign-up by removing redundant helper copy.

## 1.6.5 - 2026-09-16

- Polish profile photo controls and layout
- Clarify editor and preview headings

## 1.6.4 - 2026-09-12

- Remove PostHog analytics, event tracking, configuration, and dependency from the member app.

## 1.6.3 - 2026-08-27

- Remember profile section collapse state after refresh

## 1.6.2 - 2026-08-26

- Repair retained future-deadline jobs even when the feed returns an unchanged snapshot.

## 1.6.1 - 2026-08-26

- Keep jobs with current or future deadlines visible and restore them when a feed snapshot temporarily omits them.

## 1.6.0 - 2026-08-22

- Add privacy-safe PostHog product analytics for member journeys, funnels, errors, and Web Vitals.
- Disable automatic capture, replay, heatmaps, surveys, raw-content collection, IP storage, and GeoIP enrichment.

## 1.5.2 - 2026-08-20

- Fix optimistic bookmark, archive, and restore actions so changes persist after refresh.

## 1.5.1 - 2026-08-19

- Make bookmarking, archiving, and restoring jobs respond immediately with optimistic UI and clear rollback errors.
- Speed up signed-in navigation with short-lived session caching, route prefetching, parallel page work, and responsive loading feedback.

## 1.5.0 - 2026-08-16

- Add manual job creation to the admin portal.
- Publish manually added jobs immediately while keeping them protected from feed refreshes.

## 1.4.0 - 2026-08-15

- Refresh the production job feed every 15 minutes so newly published jobs reach D1 without waiting for signed-in traffic.
- Align the signed-in fallback sync and Cloudflare deployment template with the faster autonomous refresh cadence.

## 1.3.1 - 2026-08-12

- Add an admin Trash page with recoverable soft-deleted jobs

## 1.3.0 - 2026-08-09

- Add collapsible resume editor sections and entries for compact profile editing
- Add optional Cloudflare Web Analytics with documented privacy and configuration boundaries
- Expose structured scheduled job-sync status and timing logs for Cloudflare Worker observability

## 1.2.0 - 2026-08-08

- Add rich-text editing to the summary, cover letter, bullet points, and descriptions
- Render formatted resume content safely in previews and PDF exports
- Remove redundant editor placeholders and helper labels

## 1.1.9 - 2026-08-04

- Keep the resume preview toolbar on one row on mobile

## 1.1.8 - 2026-08-04

- Replace separate resume and cover-letter download buttons with one conditional Download menu

## 1.1.7 - 2026-08-04

- Fix cover-letter PDF downloads with a dedicated download action

## 1.1.6 - 2026-08-04

- Render cover-letter names in uppercase to match resume headers.

## 1.1.5 - 2026-08-04

- Add descriptive labels to cover-letter contact details
## 1.1.4 - 2026-08-04

- Add an option to justify cover-letter body text in the preview and PDF export.

## 1.1.3 - 2026-08-04

- Make cover-letter phone, email, and LinkedIn contact details clickable

## 1.1.2 - 2026-08-03

- Remove the placeholder URL from the resume builder link field for a cleaner, consistent form.

## 1.1.1 - 2026-08-03

- Remove unintended drop shadows from shared input fields across the member and admin apps.

## 1.1.0 - 2026-08-03

- Add optional links to custom resume entries in the editor, preview, and PDF export.
- Make resume email and phone references clickable in PDF exports.

## 1.0.0 - 2026-08-03

- Launch Dhaka Index 1.0.0 on its official domain with a clear mission centered on high-quality jobs, thoughtful UX, and simplicity
- Present the built-in resume builder as a direct path from finding an opportunity to creating a professional application
- Make openness and transparency explicit across the product, privacy, contribution, and job-data story
- Serve current profile photos reliably in the admin portal and route production builds to the official admin domain

## 0.7.0 - 2026-08-02

- Add admin job search and job-function filtering with shared controls.
- Make local admin development reuse D1 state and apply shared migrations automatically.
- Harden profile-photo binary responses and refine resume selects and auto-growing bullet editors.

## 0.6.0 - 2026-08-01

- Expand the resume builder with publications, certifications, custom sections, editable titles, and flexible section ordering.
- Refresh job discovery controls, local D1 bootstrap, and shared select and navigation UI.
- Update Dhaka Index branding and improve resume PDF links, validation, and rendering.

## 0.5.0 - 2026-08-01

- Add job-function interests, search, company and function filters, sorting, and indexed pagination.
- Move profile photos into dedicated D1 storage with optimized uploads and efficient avatar and PDF delivery.
- Reduce hosted Worker load and add authenticated route health monitoring.

## 0.4.0 - 2026-07-31

- Refresh the public job feed every 30 minutes with Cloudflare Cron, independent of signed-in visitors.
- Prevent overlapping feed updates with an expiring D1 synchronization lease.
- Prepare repeatable Cloudflare Git builds for the main app and admin portal.

## 0.3.0 - 2026-07-30

- Reframe Dhaka Index as an experimental project and publish the live public demo
- Replace the local SQLite and Docker deployment contract with Cloudflare Workers and shared D1 storage
- Keep registration open while assigning the first registered account as the sole administrator
- Generate authenticated PDFs with Cloudflare Browser Rendering and seed only the sanitized public job feed

## 0.2.0 - 2026-07-30

- Refresh settings, job cards, and administrator workflows
- Make resume pagination automatic and add an administrator deadline calendar
- Deliver a mobile-friendly application with preview-local pinch and trackpad zoom
- Align administrator job cards with the main app and add protected user deletion
- Add agent-managed release versioning and automated GitHub releases

## 0.1.0

- Initial local-first multi-user job index
- Public CC0 job-feed synchronization with offline caching
- First-user administrator claim using a one-time setup code
- Separate administrator portal for users and local job corrections
- Resume and cover-letter builder with authenticated local PDF export
- Account data export and permanent deletion
- Docker and Node.js self-hosting workflows
