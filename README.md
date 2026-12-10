The Wonders Arena Website

A multi-sport club website for The Wonders Arena, F-8 Markaz, Islamabad, developed for CSC-114 Introduction to ICT at Bahria University Islamabad, Fall 2026.

Group: Glitch Squad

Group Members:

- 01-134262-021 — Ayesha Waseem
- 01-134262-022 — Ayesha Fatima
- 01-134262-025 — Emaan Tahir

Instructor: Ms. Nadia Kalsoom

Purpose

The website brings information about the club’s sports, facilities, timings, coaches, membership plans, events, competitions and equipment prices together in one easy-to-navigate place.

Live Website

https://ayeshafatima67.github.io/wonders-arena-website/

Website Pages

- Home
- About Club
- Facilities
- Membership
- Events and Competitions
- Login / Sign up
- Help

Project Status

Phase 1 – Planning and Analysis: Completed

The project requirements, website structure and initial page designs were documented in the planning report and wireframes.

Phase 2 – Design and Front-end Implementation: Completed

All seven website pages were implemented with HTML and CSS, with consistent navigation, shared styling and responsive layouts. The pages pass the W3C HTML validator with no errors (one warning on events.html) and the W3C CSS validator with no errors.

Phase 3 – Interactivity, Testing and Final Website: Completed

JavaScript was added in separate, commented files in the js/ folder:

- js/common.js — shared helper functions and validation rules
- js/validation.js — form validation with clear error messages for the sign-up, login, create-account and contact forms (empty fields, email and phone format, length limits, password rules)
- js/calculator.js — membership fee calculator on the Membership page
- js/filter.js — equipment filter by category on the Facilities page
- js/faq.js — FAQ search and Open all / Close all buttons on the Help page

The site has no server or database. The forms only check the typed values and show a thank-you message. Nothing is sent or saved.

Testing

- 42 test cases (normal, boundary and error input) and 14 layout checks passed in an automatic browser test.
- Manual checks on a smartphone and in Microsoft Edge on a Windows laptop.
- All seven pages and style.css were checked with the W3C validators.
- The test cases, browser table and bug log are in Chapter 6 of the final report.

Deployment

The site is published with GitHub Pages from the main branch (root folder) and HTTPS is enforced. Chapter 7 of the final report explains how a user reaches the site.

Technologies Used

- HTML5 — page structure and content
- CSS3 — styling and responsive layouts
- JavaScript — form validation and interactive features

How to Run

Open the live website link above, or download and extract the website ZIP and open "index.html" in a web browser. Keep all project files and folders together so that stylesheets, images and links load correctly.

Deliverable 3

The final submission includes the website ZIP, the final report in PDF format, the editable LaTeX report source ZIP, and a 1–2 minute LinkedIn video about the project.

Video: https://lnkd.in/p/gnqFbJiN
