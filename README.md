# Srinivasarao Godugu — React portfolio

## Replace the existing website
1. Copy `src/App.jsx` over your existing React project's App.jsx.
2. Ensure your main entry imports App and remove any conflicting starter CSS.
3. Copy the updated résumé PDF into your project's `public/` folder.
4. Save your original portfolio portrait as `public/profile.jpg` (optional). Initials display automatically without the photo.
5. Run your existing development command and redeploy when satisfied.

## Use this standalone project
Install Node.js, then run:

```bash
npm install
npm run dev
```

Build for deployment:

```bash
npm run build
```

Deploy to Vercel using the Vite framework preset and the dist output directory.

## Content notes
- Résumé is the source of truth for the Brain Serve title, dates, technical skills, education and certifications. The résumé says Java Developer Intern (Nov 2024–Apr 2025), while the screenshot says Java Software Engineer for those dates.
- The 5xtra apprenticeship is taken from the supplied screenshot.
- The profile and LeetCode links match the existing website.
- No invented project repository URLs, proficiency percentages or performance metrics.
- The email button opens the user's default mail client. No mail service or backend is required.
- The portfolio includes your professional contact information and PDF; review these before public deployment.

## Validation
The final JSX was parsed and compiled into a production React bundle using locally available tooling, and React server-side rendering confirmed the required portfolio content and navigation anchors. Core dark/light text color contrast checks passed. A complete interactive browser test and a Vite-specific build could not be run in the available environment; run npm install and npm run dev locally to verify the visual layout before deploying.
