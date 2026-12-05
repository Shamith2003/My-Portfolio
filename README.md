# Shamith Nimhara Abeykoon — Cybersecurity & Infrastructure Portfolio

A clean, professional cybersecurity portfolio built with static HTML, CSS and vanilla JavaScript. Designed to showcase hands-on lab projects, certifications, and technical skills to recruiters and hiring managers.

## Project Structure

```
My Portfolio/
├── index.html          ← Main portfolio page (all sections & modal diagrams)
├── css/
│   └── styles.css      ← Dark & light theme styles, responsive layout
├── js/
│   └── script.js       ← Theme toggle, domain filters, modals, copy toast, animations
├── assets/             ← Place profile photo, project screenshots here
└── README.md           ← This file
```

## Features

- **Light / Dark Theme Toggle** — Starts in a clean white/light theme by default, with a toggle in the top navigation bar to switch to dark mode (preference saved in browser storage)
- **Domain Project Filters** — Filter lab projects by security domain (`All Labs`, `Network Security`, `Security Operations / SIEM`, `Infrastructure / Identity`, `Networking`)
- **Interactive Project Modals** — Detailed breakdowns with custom SVG lab architecture diagrams and Previous/Next modal navigation
- **One-Click Copy Contacts** — Quick copy buttons for email and phone with toast feedback
- **Scroll Progress & Back-to-Top** — Reading progress bar and smooth back-to-top button
- **Accessibility** — Skip link, keyboard modal navigation, ARIA labels, high-contrast light/dark tokens, and `prefers-reduced-motion` support

## How to Run Locally

1. No build tools, servers or dependencies are needed.
2. Open `index.html` in any modern web browser:
   - **Double-click** `index.html` in your file explorer, **or**
   - Use VS Code's **Live Server** extension for auto-reload, **or**
   - Run a quick local server:
     ```bash
     # Python 3
     python -m http.server 8000

     # Then open http://localhost:8000
     ```

## How to Update Each Section

All sections are clearly commented in `index.html`. Search for the comment markers below to find each section:

### Your Name
Search for: `<!-- YOUR NAME -->`  
Update the `<h1>` text.

### Headline & Subheadline
Search for: `<!-- YOUR HEADLINE -->` and `<!-- YOUR SUBHEADLINE -->`

### About Me
Search for: `<!-- ABOUT ME -->`  
Edit the `<p>` paragraphs in `.about-text`.

### Projects
Search for: `<!-- ========== PROJECT CARD` to find each card.  
Each project has two parts:
1. **Card** (the visible summary on the page, with `data-domain` for filtering)
2. **Modal** (the detailed view with SVG lab architecture diagram and Previous/Next navigation)

#### Adding a New Project
1. Copy an existing project card `<article class="project-card">...</article>`
2. Update `data-project` to a new unique id (e.g., `project-5`) and set `data-domain` to match a filter button (or add a new filter button in `.project-filters`)
3. Copy a matching modal `<div class="modal-overlay" id="project-5">...</div>`
4. Update the modal `id` and `data-open-project` Prev/Next buttons to match
5. Fill in your project details

### Skills
Search for: `id="skills"`  
Each skill category is a `<div class="skill-category">` block.  
Add or remove `<span class="tag">` elements as needed.

### Education
Search for: `id="education"`  
Each entry is a `<div class="timeline-item">` block.

### Certifications
Search for: `id="certifications"`  
- **Completed** certifications use class `cert-card completed`
- **In-progress** certifications use class `cert-card in-progress`

### Social Links & Contact Details
Search for: `<!-- EMAIL -->`, `<!-- LINKEDIN -->`, `<!-- PHONE -->` inside `id="contact"`.  
Update the link `href`, displayed text, and `data-copy` attribute on the copy buttons.

Footer social icons are in `.footer-social`.

## How to Replace Images

1. Place your images in the `assets/` folder
2. To update your Hero profile photo, replace `assets/profile.png` (or search for `<!-- YOUR PROFILE PHOTO` in `index.html` to change the filename/alt text)
3. For project screenshots, add them inside the project modal:
   ```html
   <img src="assets/wazuh-dashboard.png" alt="Wazuh SIEM Dashboard showing FIM alerts">
   ```

## How to Customise Colours

Open `css/styles.css` and modify the CSS custom properties at the top under `[data-theme="dark"]` and `[data-theme="light"]`.

## How to Publish

This portfolio works on any static hosting service:

### GitHub Pages (Free)
1. Push this folder to a GitHub repository
2. Go to **Settings → Pages**
3. Set Source to `main` branch, root folder
4. Your site will be live at `https://yourusername.github.io/repository-name/`

### Netlify (Free)
1. Drag and drop the portfolio folder into [Netlify Drop](https://app.netlify.com/drop)
2. Your site is instantly live with a `.netlify.app` URL

### Cloudflare Pages (Free)
1. Connect your GitHub repository
2. Set build command to empty (no build needed)
3. Set output directory to `/`

## Accessibility

The portfolio includes:
- Skip-to-content link
- Semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`)
- Keyboard-accessible navigation, filters, and modals
- Visible focus states
- `aria-label`, `aria-pressed`, `aria-live`, and `aria-expanded` attributes
- `prefers-reduced-motion` support
- High-contrast dark and light colour tokens
- Responsive design for all screen sizes

## Browser Support

Tested on modern browsers:
- Chrome / Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

This is a personal portfolio. Feel free to use this structure as a template for your own portfolio.
