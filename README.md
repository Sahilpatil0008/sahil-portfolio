# Sahil Patil: portfolio

React, TypeScript, Vite, Three.js and GSAP. The robot is modelled in code, so there are no 3D files to license.

## Run it

    npm install
    npm run dev

`npm run build` writes the finished site to `dist/`.

## Change it

- **Words, links, skills, projects:** `src/content.ts`
- **Resume:** replace `public/Sahil-Patil-Resume.pdf`, keeping the name
- **Photo:** replace `public/sahil.webp`
- **Colours and layout:** `src/styles.css` (the colours are at the top)
- **Robot:** `src/robot/createRobot.ts` (body) and `src/robot/faces.ts` (screen)

## Put it online (Netlify)

Import the GitHub repository. Build command `npm run build`, publish directory `dist`.
