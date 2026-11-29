TUT MACHAR — PERSONAL PORTFOLIO
================================

Overview
--------
A responsive, seven-page portfolio for Tut Machar, a Software Engineering
student at Injibara University. The site introduces Tut and presents his
skills, projects, education, gallery, and contact details. It is built with
HTML, CSS, and JavaScript, with no framework or build step.

Pages
-----
- Home (index.html): introduction and featured content
- About (about.html): background, interests, and goals
- Skills (skills.html): technical skills and areas of study
- Projects (projects.html): academic and personal work
- Education (education.html): education and certificates
- Gallery (gallery.html): photos and gallery categories
- Contact (contact.html): contact information and message form

Run locally
-----------
Open index.html in a modern browser. For local development, a simple static
server is recommended so that browser behavior matches a hosted site. There
is no install or compilation step.

Deployment
----------
This is a static website. Publish the HTML files and the css/, js/, and
images/ folders together to any static web host. Keep the directory
structure and filenames intact because the pages refer to these local paths.
After publishing, check the site over HTTPS and test navigation, images,
gallery controls, and the contact form on desktop and mobile.

The contact form currently opens the visitor's email application with a
pre-filled message; it does not send or store submissions on a server.
Direct message delivery requires a backend or a form service.

Technology and structure
------------------------
- Semantic HTML pages at the project root
- Shared styles in css/style.css and page-specific styles in css/
- JavaScript in js/ for shared site behavior and selected page interactions
- Local images and icons in images/
- Google Fonts and Font Awesome are loaded from external services; an internet
  connection is needed for those resources. The site content and local assets
  remain available without them.

Key files:
- css/style.css: shared layout, colors, navigation, and common components
- css/home.css, about.css, skills.css, projects.css, education.css,
  gallery.css, contact.css: page-specific styles
- js/site.js: shared smooth back-to-top behavior
- js/forest.js: animated forest background
- js/home.js, about.js, projects.js: page-specific interactions

Performance notes
-----------------
Images below the initial view use lazy loading where configured, and image
dimensions are provided to reduce layout shifts. The animated forest and
scroll effects use JavaScript; motion is reduced for visitors who enable the
operating system's reduced-motion preference. External fonts and icons
depend on network availability.

When adding photos, resize and compress them for the web, use descriptive
alt text, and preserve explicit image dimensions where practical.
