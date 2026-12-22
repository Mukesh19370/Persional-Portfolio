# Mukesh Gupta — React Portfolio

## Run locally
Install Node.js 22.12+ or Node.js 24 with npm. Open this folder in VS Code and run:

    npm ci
    npm run dev

Open the local URL printed by Vite. Double-clicking index.html does not start Vite.

## Production
Run npm run build after edits. Upload the contents of dist to the root of a static host, or drag the dist folder into Netlify Drop. Preview the build locally with npx vite preview. No database, backend or API keys are required.

## Editing
- main.jsx contains the React components, skills, project cards, contact links and résumé controls.
- motion.js controls scroll progress, active navigation and reveals.
- style.css contains both themes, the two rotating skill rings and mobile styles.
- index.html includes the preloader and favicon.
- public contains the portrait, MG icon, original résumé PDF and the footer source download. cv.png is the inline résumé preview. Update both the image and PDF if your résumé changes.
- concept.png is the original design reference.
- package-lock.json pins dependencies. npm ci creates node_modules.

## Before publishing
The footer offers public/Mukesh-React.zip for download. This is a source snapshot, not automatically regenerated. Remove its link from main.jsx and delete the snapshot if you don't want to share source. Check your phone number, email, photo and résumé before public hosting. The Gmail button opens a draft, which visitors send themselves.
