# AAHASH – Developer Portfolio

React + Vite portfolio. Dark/light theme, looping animations, responsive, ready for Vercel.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```
Requires Node.js 18+.

## Add your files
- **Profile photo:** already at `src/assets/profile.jpg` (replace the file to change it, keep the name).
- **Resume:** copy your PDF to `public/resume.pdf` (exact name). The Download Resume button serves it.
- **Platform logos:** `src/assets/platform-logos/*.svg` are simplified drawings. To use the exact official logos, download them from each platform's brand page and overwrite the files with the same names (leetcode.svg, hackerrank.svg, codechef.svg, geeksforgeeks.svg).
- **Content:** edit `src/data.js` (projects, skills, education, links).

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New → Project**, import the repo. Vercel detects Vite automatically (build: `npm run build`, output: `dist`).
3. Click **Deploy**.

## Notes
- Technology icons load from the Devicon CDN (jsDelivr), so they need an internet connection.
- The contact form has no backend. It validates the fields and opens the visitor's email app with the message filled in.
- Animations respect the `prefers-reduced-motion` setting.
