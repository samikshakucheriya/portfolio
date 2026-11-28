# Samiksha Kucheriya — Personal Portfolio

Personal portfolio website built with vanilla **HTML**, **CSS**, and **JavaScript**.

## File Structure

- `index.html` — Semantic page structure, SEO metadata, sections, and modals
- `css/styles.css` — Theme variables, cinematic red/orange lighting, grain overlay, glassmorphism, animations, and responsive breakpoints
- `js/data.js` — Single configuration file for your portrait, LinkedIn URL, S&AI repository link, pull requests, projects, and achievements
- `js/app.js` — Dynamic rendering, conditional Git & GitHub visibility, filters, smooth navigation, scroll reveal, and interactive portfolio editor

## Quick Updates (How to Customize)

1. **Add your portrait**: Save your photo as `assets/portrait.jpg` and set `portraitSrc: "assets/portrait.jpg"` inside `js/data.js`.
2. **Add LinkedIn & S&AI Repository links**: Update `profile.linkedinUrl` and `saiContributions.repositoryUrl` in `js/data.js`.
3. **Add S&AI Pull Requests or Projects**: Add objects to `saiContributions.pullRequests` or `projects` in `js/data.js` (or use the **"Customize Portfolio Data"** button in the footer to preview changes and copy the updated `js/data.js`).
   - Note: The **Git & GitHub** skill card automatically appears once at least one real contribution or GitHub-linked project is added.

