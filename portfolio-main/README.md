# React IT Portfolio

## Run locally
    npm install
    npm run dev

## Where things go
- Text, links, picture paths: src/data.js
- Pictures: public/images/ (profile.jpg, project1.png, project2.png, project3.png)
- Resume: public/resume.pdf

## Deploy
Vercel / Netlify: build command `npm run build`, output folder `dist`.

## Code map
- index.html: page shell and font
- src/main.jsx: starts React
- src/data.js: all content
- src/App.jsx: components (Picture, Section, ProjectRow, App)
- src/styles.css: styling, numbered sections
