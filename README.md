# Showmee Zhou — Academic Website

A dependency-free GitHub Pages–ready academic site. The site is a single, continuously scrolling academic index with the established typography and neutral light/dark palette.

## Contents

All work is listed on the home page, in this order. The top navigation jumps to the corresponding section.

- Papers & Talks: one flat entry for each actual paper or presentation. All seven documents have their own title and access links. No research-topic headings or nested material entries.
- Projects & Reports: numerical PDE project, independent study, the earlier CNT project, and a physics lab-report subsection ready for PDFs.
- Notes: a flat, alphabetical list of all nine note collections, with no subject grouping.
- A note row with a typeset PDF has three actions: **Preview** (open the typeset PDF), **Download** (download the typeset PDF), and **Original notes** (expand blackboard photographs or scans on the same page). Original-only entries (Fourier Analysis and General Relativity) provide the Original notes action without a nonexistent typeset PDF. Old individual note URLs redirect to their row on the homepage.
- Beyond Numbers: extracurricular activities and personal interests, also at the bottom of the home page.
- CV: links open the supplied PDF directly in a new tab. Review the phone number and email in the PDF before making the repository public.

## Personalize

- `content.js` contains the profile and all academic records. All records appear on the home page automatically; no featured flag is needed.
- To add presentation PDFs, save them in `assets/presentations/` and append a record such as `{"id": "talk-id", "title": "Actual talk title", "type": "Research presentation", "href": "assets/presentations/slides.pdf", "pages": 20}` to `papersAndTalks`.
- To add a physics lab report, save the PDF in `assets/lab-reports/` and append an actual record to the `labReports` array: `{"id": "report-id", "title": "Actual report title", "course": "Course", "link": "assets/lab-reports/report.pdf", "linkLabel": "PDF"}`. It will appear under Projects & Reports.
- Add an approved portrait as `assets/portrait.jpg` and set `profile.photo` to that relative path.
- `assets/papers/` contains the supplied papers and typeset notes. The original PDFs are retained byte for byte.
- `assets/previews/` contains first-page thumbnails.
- `assets/Math_CV.pdf` is your supplied CV.

### Original blackboard photographs and scans

1. Create a subfolder under `assets/original-notes/` for the note ID, e.g. `smooth-manifolds`.
2. Copy the images there with simple filenames, e.g. `01.jpg`, `02.jpg`.
3. Find that note in `content.js` and update its `originals` array:

```javascript
"originals": [
  {"src": "assets/original-notes/smooth-manifolds/01.jpg", "caption": "Lecture 1"},
  {"src": "assets/original-notes/smooth-manifolds/02.jpg", "caption": "Lecture 2"}
]
```

The Original notes option on the notes list automatically expands the gallery, full-size image links and downloads. The uploaded Math 174 and Math 240H photos are grouped by their supplied topic folders; Fourier Analysis and General Relativity include their supplied original PDFs. The original assets are preserved byte for byte. Original PDFs are also supported by supplying a path ending in .pdf (or adding `"kind": "pdf"`). If the array is empty, the page shows a simple pending message instead of a broken link.

## Preview and publish

Open `index.html` directly in a JavaScript-enabled browser or run:

```sh
python3 -m http.server 8000
```

Upload the **contents** of this folder to the root of your GitHub Pages repository, including `.nojekyll`. In Settings → Pages choose Deploy from a branch, your publishing branch, and /(root). All internal links and asset paths are relative, so both user and project Pages URLs are supported.

Before publishing, review the contact information in the CV, confirm the earlier CNT project and standalone Uniform Convergence note should remain public, and confirm permission to post your documents and future blackboard photos. Some notes refer to separate transcription logs, which were not part of this upload and are not included.

The bundled Lora fonts retain their OFL license. No external build step or runtime service is required.

The Sampling on Manifolds deck has a December 29, 2026 title-page date even though its filename refers to 2025. The site uses the CV’s Summer 2025 research-project period and does not claim a presentation date for that deck.
