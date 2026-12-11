# Yucheng Cheng — Professional ePortfolio

University of Toronto Computer Science Co-op coursework portfolio for Fall 2026.

- Website: https://dobbycheng.github.io/professional-eportfolio/
- Repository: https://github.com/DobbyCheng/professional-eportfolio

## Local preview

```sh
cd /Users/yuchengcheng/Projects/professional-eportfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

Then run `open http://127.0.0.1:8000` in another terminal. Stop with Ctrl+C. Alternatively, `open index.html` works without a server.

## Implementation

Semantic HTML, responsive CSS, vanilla JavaScript, and original inline SVG. No build, runtime dependencies, analytics, external scripts, or backend. The MTU validator and four-scenario workflow operate only in the browser. Content and decision tables remain readable without JavaScript.

Both work samples are independent educational examples using fictional data. Employer descriptions are conservative general summaries. Internal implementation, infrastructure, merge and laboratory details and unverified employer metrics have been omitted from the website and public resume. Annotations retain the work-term context and learning reflections (254 and 257 words).

The resume is one page, with its original layout, font styles, education, projects, role history, and profile hyperlink destinations retained. Employer bullets were generalized for publication. PDF Author and XMP creator identify Yucheng Cheng. No phone number is included.

## GitHub Pages

Static hosting from `main`, `/ (root)`, with `.nojekyll`; no Actions configuration or build system is necessary. Relative asset paths support the project URL.

For an authorized future update:

```sh
git add -- index.html styles.css script.js assets/resume.pdf README.md .gitignore .nojekyll
git diff --cached --name-only
git diff --cached --check
git commit -m "Update coursework portfolio"
git push origin main
gh api repos/DobbyCheng/professional-eportfolio/pages/builds/latest --jq .status
```

Review changed content for disclosure authorization before every upload. The Git allowlist excludes original input PDFs, private files, reports, credentials, local review notes, and development artifacts. Only the seven intended website files belong in this repository.

## Validation

Checks cover required MTU cases and input-policy precedence, all workflow outcomes and stage statuses, resets, anchors and contact destinations, PDF page count and hyperlinks, and desktop/mobile layouts. Project-prefix testing confirms CSS, JavaScript, and PDF access. After a deployment, verify the HTTPS homepage and `assets/resume.pdf`, then exercise both samples in a browser.
