# Emmanuele Battista

Personal academic website for [emmanuelebattista.github.io](https://emmanuelebattista.github.io/).

This is a static GitHub Pages site. The fonts, diagrams, photograph, publication records and CV are local. It has no installation step, analytics or API keys. The external links require an internet connection.

## Preview

Extract the ZIP and open `index.html`. Keep the files together. For a local web server, run `python3 -m http.server 8000` from the extracted directory and visit [localhost](http://localhost:8000/).

## Publish to the existing GitHub Pages website

1. Open the **emmanuelebattista.github.io** repository on GitHub. Under **Settings → Pages**, check the branch and folder currently serving the site. Keep these settings if the site is already live.
2. On the **Code** tab, open that branch and the folder containing the current homepage. In a standard setup this is the root of `main`. If Pages uses `/docs`, open that folder instead.
3. Choose **Add file → Upload files**. Drag the extracted files into that folder. The new `index.html` should replace the previous homepage at the same path. Do not upload the ZIP or an enclosing folder. The README can stay at the repository root.
4. Review the changes, especially the contact details and public CV. Commit to the publishing branch, or merge the changes into it using a pull request. Keep any unrelated files and existing Pages configuration.
5. Check the Pages deployment in **Actions**. Once it succeeds, open the homepage in a private browser window. Check the photograph, View CV, publication filters and contact links. The original section anchors `#About`, `#Research`, `#Publications` and `#Contacts` remain available.

For a custom GitHub Actions workflow, place the files in the static source directory used by that workflow. See [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Keep the site current

- Edit the text and links directly in `index.html`. Update the JSON-LD near the top if your affiliation changes.
- The publication list is a snapshot from December 2026. Copy the first full `<li data-topics="...">` entry under `<ol class="papers">` and update its year, title, authors, journal and links. The title and DOI link should both use the same publisher DOI. Mark highlights with `data-selected`. Use one or more space-separated topic keys from `waves`, `compact`, `quantum`, `geometry` and `orbits`. The paper count and search update automatically.
- Replace `CV_Battista.pdf` with a revised public CV using the same filename. The enclosed two-page edition keeps professional information only.
- The original lecture photograph is `mypic.webp`. Change its framing under `.crop img` in `style.css` when replacing the image.
- The three research banners share one AI-generated illustration sheet, `research.webp`. They are artistic illustrations. They do not represent observational data or simulation results.
- The two SVGs contain the monogram and background. The typography uses DM Sans and Lora. The font licences are in `Fonts-Licences.txt`.
- `site.js` handles mobile navigation and publication filtering. The bibliography and links remain accessible with JavaScript disabled.
