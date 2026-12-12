# AAHASH | Developer Portfolio

A responsive personal portfolio website that presents my skills, projects, education, and coding profiles as I begin my career as a **Java Backend / Spring Boot developer**.

**Live Demo:** [your-portfolio-link.vercel.app](https://your-portfolio-link.vercel.app) <!-- Replace with your real deployed URL -->

---

## Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Customizing the Content](#customizing-the-content)
- [Deployment](#deployment)
- [Featured Projects](#featured-projects)
- [Contact](#contact)

---

## About the Project

This portfolio is built to give recruiters and hiring managers a quick, clear view of my work. It highlights my backend projects built with Java and Spring Boot, my technical skills, and my problem-solving practice on coding platforms.

All personal content (projects, skills, education, links) is stored in a single file, `src/data.js`, so the site is easy to update without touching the components.

## Features

- **Dark and light theme** with the choice saved in the browser
- **Typing animation** that cycles through my roles in the hero section
- **Scroll reveal animations** for each section
- **Responsive design** for mobile, tablet, and desktop
- **Projects section** with tech badges, feature lists, and GitHub links
- **Skills section** grouped by category, with technology icons
- **Coding profiles** for LeetCode, HackerRank, CodeChef, and GeeksforGeeks
- **Contact form** with validation that opens the visitor's email app with the message filled in
- **Downloadable resume** from the hero section
- **Accessibility support** including `prefers-reduced-motion`, so animations are reduced for users who prefer it

## Tech Stack

| Area | Technology |
| --- | --- |
| Frontend library | React 18 |
| Build tool | Vite 5 |
| Styling | Plain CSS (custom properties for theming) |
| Icons | Devicon (loaded from CDN) |
| Fonts | Space Grotesk, Inter (Google Fonts) |
| Hosting | Vercel |

## Project Structure

```
aahash-portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf              # Resume served by the Download button
├── src/
│   ├── assets/
│   │   ├── profile.jpg
│   │   └── platform-logos/     # LeetCode, CodeChef, HackerRank, GeeksforGeeks
│   ├── components/             # Navbar, Hero, About, Skills, Projects,
│   │                           # Education, CodingProfiles, Contact, Footer,
│   │                           # CursorTrail
│   ├── hooks/
│   │   └── useReveal.js        # Scroll reveal animation hook
│   ├── styles/                 # CSS files
│   ├── data.js                 # All editable content
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/AAHASHA75/aahash-portfolio.git

# 2. Go into the project folder
cd aahash-portfolio

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The site will run at `http://localhost:5173`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build in the `dist` folder |
| `npm run preview` | Previews the production build locally |

## Customizing the Content

| What to change | Where |
| --- | --- |
| Name, intro, about text, email, social links | `src/data.js` (`person`) |
| Skills | `src/data.js` (`skills`) |
| Projects | `src/data.js` (`projects`) |
| Education | `src/data.js` (`education`) |
| Coding profile links | `src/data.js` (`profiles`) |
| Profile photo | Replace `src/assets/profile.jpg` (keep the same file name) |
| Resume | Replace `public/resume.pdf` (keep the same file name) |
| Colors and layout | Files inside `src/styles/` |

## Deployment

This project is deployed on **Vercel**.

1. Push the project to a GitHub repository.
2. In Vercel, click **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build command: `npm run build`, output directory: `dist`).
4. Click **Deploy**.

Every push to the main branch redeploys the site automatically.

## Featured Projects

| Project | Tech | Repository |
| --- | --- | --- |
| **Bank Management System** | Java, Spring Boot, Spring Security, Spring Data JPA, Hibernate, MySQL | [View Code](https://github.com/AAHASHA75/bank_management_System-backend) |
| **Contact Management System** | Java, Spring Boot, Spring Data JPA, MySQL | [View Code](https://github.com/AAHASHA75/Contact-Management-System-backend) |
| **Citizen Grievance Management Portal** | MongoDB, MERN Stack | Team project (database design contribution) |

## Notes

- Technology icons load from the Devicon CDN, so an internet connection is needed to see them.
- The contact form has no backend. It validates the input and opens the visitor's email app. Nothing is sent until the visitor sends the email there.

## Contact

**AAHASH**

- Email: [aahashkittusamy@gmail.com](mailto:aahashkittusamy@gmail.com)
- LinkedIn: [aahash-kittusamy](https://www.linkedin.com/in/aahash-kittusamy-a1265832b/)
- GitHub: [AAHASHA75](https://github.com/AAHASHA75)

---

If you find this project useful, feel free to give it a star on GitHub.
