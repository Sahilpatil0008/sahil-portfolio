# Sahil Patil: portfolio
🌐 Live Demo
App: https://sahilpatil0008-sahil-portfolio-streamlit-app-psv6bi.streamlit.app/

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

## GitHub Pages version

GitHub Pages serves the `docs/` folder at https://sahilpatil0008.github.io/sahil-portfolio/. After changing the site, rebuild that folder and commit it:

    npm run build:pages

To turn it on: Settings, Pages, Deploy from a branch, `main`, `/docs`, Save.

## Streamlit version

`streamlit_app.py` shows the built site full-screen. After changing the site, rebuild the file it reads and commit it:

    npm run build:streamlit

To run it locally:

    pip install -r requirements.txt
    streamlit run streamlit_app.py

On [Streamlit Community Cloud](https://share.streamlit.io), choose this repository and set the main file to `streamlit_app.py`.

## Put it online as a normal website (Netlify)

Import the GitHub repository. Build command `npm run build`, publish directory `dist`.
