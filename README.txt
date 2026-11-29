==================================================
          PERSONAL PORTFOLIO WEBSITE
==================================================

STUDENT INFORMATION

Name:        Tut Machar
University:  Injibara University
Department:  Software Engineering
Project:     Personal Portfolio Website
Year:        2026


1. PROJECT DESCRIPTION

A seven-page personal portfolio built with HTML5 and CSS3 only
(no JavaScript, no frameworks). It presents my background, skills,
projects, education, photos and contact details, and adapts to
phones, tablets and desktop screens.


2. WEBSITE PAGES

1. Home       - Introduction, profile picture and social links.
2. About      - Background, principles, community work and goals.
3. Skills     - Technical skills and tools.
4. Projects   - Academic and personal projects.
5. Education  - Degree, certificate and secondary school.
6. Gallery    - Photos with filter tabs (All, Personal,
                Certificates, Projects, Videos).
7. Contact    - Email, social links and a contact form.


3. TECHNOLOGIES USED

- HTML5 (semantic elements: header, nav, main, section, article, footer)
- CSS3 (custom properties, Grid, Flexbox, transitions, keyframes,
  media queries)
- Google Fonts (Inter, Poppins) and Font Awesome icons (loaded online)


4. PROJECT STRUCTURE

Tut-Machar-Portfolio/
|
|-- index.html
|-- about.html
|-- skills.html
|-- projects.html
|-- education.html
|-- gallery.html
|-- contact.html
|-- README.txt
|
|-- css/
|   |-- style.css        (one stylesheet, 22 numbered sections)
|
|-- images/
    |-- profile.jpg 
	personal.jpg 
	me1.jpg, university.jpg
        programming.jpg
	networking.jpg, 
	cybersecurity.jpg
        projects.jpg
	certificate-ai-fundamentals.png
        favicon.png 
	apple-touch-icon.png


5. HOW TO RUN THE WEBSITE

1. Extract the project folder if it is compressed.
2. Open the Tut Machar folder.
3. Double-click index.html to open it in a web browser.
4. Use the navigation menu to visit the other pages.

An internet connection is needed once for the fonts and icons.


6. WEBSITE FEATURES

- Consistent navigation on every page, with the current page
  highlighted.
- Responsive menu: full menu on desktop, a hamburger menu on phones
  and tablets (pure CSS, uses a hidden checkbox).
- Gallery filter tabs (pure CSS, uses hidden radio buttons).
  Click a photo to open the full image.
- "Back to top" link in every footer and a "Skip to main content"
  link for keyboard users.
- Hover effects on cards, buttons and social icons (mouse devices).
- Gentle animations that switch off automatically for visitors who
  have "reduce motion" enabled.


7. RESPONSIVE DESIGN

- Desktop:      wider than 960px  - 3-column card grids
- Tablet:       641px to 960px    - 2-column grids, hamburger menu
- Phone:        up to 640px       - 1-column layout
- Small phone:  up to 400px       - full-width buttons

Tested at 360, 390, 768, 1024 and 1440 pixels wide.


8. PERFORMANCE

- All pictures were resized and compressed: the images folder went
  from about 30 MB to under 1 MB.
- Pictures below the first screen load lazily; every picture has its
  width and height set so the page does not jump while loading.
- The main profile picture is preloaded.
- Only the font weights that are actually used are downloaded.
- Animations use only transform and opacity, which keeps scrolling
  smooth on phones.

When adding new photos: resize them to about 800px wide and save
as JPG (quality 75-80) before putting them in the images folder.


9. IMPORTANT NOTES

- The contact form is plain HTML. When a visitor presses
  "Send Message", their email app opens with the message ready to
  send. Receiving messages directly from the page would need a
  backend or a form service.
- The Videos tab in the gallery shows "Videos are coming soon"
  until videos are added.


==================================================
                 END OF README
==================================================
