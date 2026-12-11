# JSON-Driven Personal Portfolio

**Author:** Ravi Kyle M. Quir  
**Section:** IT 110 - CSFV1

## Description

Ravi Kyle M. Quir's personal portfolio is a responsive, JSON-driven website for a third-year BSIT student at Caraga State University. It presents Ravi's introduction, interests, hobbies, goals, leadership and technical skills, one IT 110 project, education history, email, and Facebook profile.

The page is built with semantic HTML5, CSS3, and vanilla JavaScript. JavaScript fetches `data/portfolio.json`, checks the response, and dynamically renders the portfolio sections and project filters in the DOM. It also includes a persisted dark/light theme, mobile navigation, active-section navigation, a back-to-top button, and copy-email functionality.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Static JSON
- GitHub Pages

## Features

- JSON-driven hero, about, skills, projects, education, contact, navigation, and footer
- Fetch response checks, loading feedback, and a readable error state
- Responsive mobile navigation and persisted light/dark theme preference with an icon toggle
- Project filters generated from project technologies
- Active navigation while scrolling and a back-to-top button
- Copy-email button
- Optional project category and repository links; only valid HTTP(S) URLs become links
- Keyboard focus styles, semantic landmarks, descriptive image text, and reduced-motion support

## Design direction and references

The portfolio uses a black-and-white, typography-led design with light and dark modes. These public portfolios were reviewed for design cues:
- [Brittany Chiang](https://bchiang7.github.io/) — direct first-person introduction, clearly grouped skills, and project descriptions that explain the work.
- [Lee Robinson](https://leerob.com/) — concise personal copy and a quiet, typography-led structure.

## Links

- **Public repository:** Add the repository URL after creating the GitHub repository.
- **Live GitHub Pages site:** Add the deployed URL after enabling GitHub Pages.

## JSON-to-DOM demonstration

1. Open `data/portfolio.json` and add a new object to the `projects` array.
2. Include `title`, `description`, `image`, `technologies` (an array), and `link`. Add an accurate `category` and `githubUrl` only when available; leave `link` as an empty string if no live project URL exists.
3. Save the JSON and refresh the page.
4. The project card and its technology filter appear without changing `index.html` or `js/script.js`.

The page uses `fetch()` to request the JSON, checks `response.ok`, parses it with `response.json()`, then loops through the arrays and creates semantic DOM elements using `createElement()` and `textContent`.

The contact section provides Ravi's email address, a copy-email button, and the Facebook profile. It does not collect or submit contact-form data.

## GitHub Pages deployment

1. Create a public GitHub repository. The specification suggests a name such as `quir-ravi-portfolio`.
2. Upload the contents of this folder so `index.html` is at the repository root.
3. Commit the work with clear messages, for example:
   - `Add JSON-driven portfolio structure`
   - `Add responsive portfolio styles and interactions`
   - `Add Ravi's confirmed portfolio data and images`
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
6. Wait for GitHub Pages to publish. Add the real repository and live-site URLs above.
7. Test the live site: JSON loads, assets resolve, mobile layout has no horizontal scrolling, links work, and the browser console has no errors.
8. Perform the PDF's live JSON test: add one project, save, refresh, and demonstrate that it appears without changing the HTML or renderer.

## Final self-check

- [ ] Add at least three real projects and two social/profile links; verify the existing skill entries reflect abilities Ravi can discuss.
- [ ] Add the portrait and three project images; check that each image has suitable alt text.
- [ ] Confirm the JSON is valid and new entries render after a refresh without code changes.
- [ ] Test semantic landmarks, keyboard focus, contrast, responsive layouts, and all interactions.
- [ ] Create the public repository, deploy to GitHub Pages, and verify the live URL.
- [ ] Add the repository/live URLs and desktop/mobile screenshots.
- [ ] Explain the JSON → fetch → DOM flow during the live demonstration.
