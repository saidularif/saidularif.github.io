# Md Saidul Islam Arif — portfolio website (Version 1.0)

A five-page static website: plain HTML, CSS and JavaScript. It needs no build step and no server code, so it runs on GitHub Pages as it is.

| Page | File |
|---|---|
| Home | `index.html` |
| Research & Publications | `research.html` |
| Projects | `projects.html` |
| Experience & Teaching | `experience.html` |
| Education & Awards | `education.html` |

Every page fits on one screen and scales to the visitor's window. Dark mode is remembered across pages.

## Publish on GitHub Pages

1. Sign in to GitHub and create a **new public repository**.
   - Name it `saidularif.github.io` to get the address **https://saidularif.github.io**. The repository name must match your GitHub username.
   - With any other name, for example `portfolio`, the address is `https://saidularif.github.io/portfolio/`.
2. In the new repository, choose **Add file → Upload files**.
3. Drag in everything **inside** this folder: `index.html`, the other four `.html` files, and the `css`, `js` and `assets` folders. `index.html` must sit at the top level, not inside another folder. Then click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, set *Source* to **Deploy from a branch** and *Branch* to **main** with folder **/ (root)**, then click **Save**.
5. Wait a minute or two, then open your address. Later changes go live a minute or so after you commit them.

The hidden file `.nojekyll` tells GitHub to serve the files exactly as they are. If your upload skips it, the site still works.

### Using your own domain (optional)

Buy a domain, then under **Settings → Pages → Custom domain** enter it and follow GitHub's DNS instructions.

## Things to fill in later

- **CV button:** each page's menu has `href="#"` on the CV link. Add your CV to `assets/` (for example `assets/Arif_CV.pdf`) and change that link on all five pages.
- **Projects → "Open app":** replace `href="#"` with your Earth Engine app link when it is live. The map on that page is a demo with made-up data, and it is labelled as a demo.
- **AAG 2027 poster:** when it's ready, export it as an image and a PDF into `assets/posters/`. Then copy the pattern the SWAAG and GeoHog posters use in `research.html`.

## Folder layout

```
index.html, research.html, projects.html, experience.html, education.html
css/site.css      colours for light and dark mode, shared styles
js/site.js        dark mode button and fit-to-screen scaling
assets/img/       your photo
assets/posters/   poster images, thumbnails and PDFs
assets/favicon.svg
```

To change text, open the `.html` file in any text editor (GitHub's own editor works too), edit the words, and commit.

Phones: every page shrinks to fit the screen. On a phone held upright the text gets small, so a separate phone layout would be a good next step.
