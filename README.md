# Personal Portfolio Website

Personal portfolio site of **Teymur Adilov**, built for **SITE 1101: Principles of Information Systems** (Fall 2026, Project 4).
It is a static site written in plain HTML, CSS and JavaScript, with no frameworks or build step, and hosted on GitHub Pages.

- **Live site:** https://adilovteymur504-prog.github.io/
- **Repository:** https://github.com/adilovteymur504-prog/adilovteymur504-prog.github.io

## Pages

| Page | File | Contents |
|------|------|----------|
| Home | `index.html` | Profile photo and short introduction |
| About | `about.html` | Background, qualifications, activities |
| Projects | `projects.html` | Project 1, Project 2 (Hour of Code), Project 3 (Robotics), plus others |

## Folder structure

```
.
├── index.html          # Home page
├── about.html          # About page (with the interactive circuit board)
├── projects.html       # Projects page
├── css/
│   ├── style.css       # Theme, layout, nav/footer, page styles (all pages)
│   └── circuit.css     # Circuit board widget (about.html only)
├── js/
│   ├── main.js         # Shared nav bar + footer, active link, mobile menu
│   └── circuit.js      # Interactive circuit board on the About page
├── assets/
│   ├── images/         # profile.jpg (Home) and profile-avatar.jpg (About crop)
│   │   └── projects/   # Project screenshots
│   └── icons/          # Favicon and extra icons
└── README.md
```

### How the shared layout works

Every page has an empty `<header id="site-header">` and `<footer id="site-footer">`.
`js/main.js` fills them in on load, so the menu, the GitHub repository icon and the footer are defined once.
To add a page, create the HTML file from an existing page and add one entry to `SITE.pages` in `js/main.js`.

## Running locally

Open `index.html` in a browser, or use the VS Code **Live Server** extension for auto-reload.

## Hosting on GitHub Pages

1. Push the repository to GitHub (public).
2. In the repository go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then save.
4. Because the repository is named `adilovteymur504-prog.github.io`, the site is served at the root address
   https://adilovteymur504-prog.github.io/ a minute or two after each push to `main`.

### Interactive circuit board (About page)

The About page has a small PCB-style widget built by `js/circuit.js`.
Each of the four switches (or keys `1`-`4`) powers a copper trace, lights its LED and shows a fact card:
Programming, Hardware & Digital Logic, University & Academics, and Hands-on Projects.
With all four on, the **SYSTEM ONLINE** LED and a short summary appear. Key `0` or the Reset button turns everything off.
The card text lives in the `CIRCUITS` array at the top of the script; styles are in `css/circuit.css`.

### Cache busting

CSS and JS links carry a version query, e.g. `css/style.css?v=5`. GitHub Pages and browsers cache these files,
so after changing a stylesheet or script, bump the number in the `<head>` of every page to make visitors load the new copy.
The empty `.nojekyll` file tells GitHub Pages to serve the files as they are, without a Jekyll build.

## Privacy

No personal email address is published on the site, to avoid spam.
