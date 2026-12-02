# Austine Agunda Portfolio

A standalone React and JavaScript portfolio with a lightweight introduction,
separate Story, Projects, and Contact views, and a scroll-responsive 3D particle
story inspired by the original canvas and Three.js studies. The Story follows
data from a cautionary quote through statistics, analysis, design, and
decision-making; project cards appear only in the Projects view. Intro and
Contact prioritize a single-viewport layout on standard displays and remain
scrollable when content exceeds a short screen. Use Intro to return to the
landing page, Download CV in the navigation to get the résumé, and the theme
controls to switch between light and dark styling.

On first load, a three-second minimum loader traces data to impact; it also
appears while lazy pages load and respects reduced-motion settings.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

The Three.js scene is loaded after opening the portfolio and is omitted from
Projects. The contact form opens an email draft in the visitor's default mail
app. Public project images and the CV are kept in `public/`.

## Deployment and search

The project is configured for Vercel deployment. `vercel.json` adds security
headers, while `public/robots.txt` and `public/sitemap.xml` expose the portfolio
to search crawlers. The canonical and social preview URLs currently use
`https://austine-3.vercel.app/`; update those URLs in `index.html`,
`public/robots.txt`, and `public/sitemap.xml` if the production domain changes.
