# Arman Hossain Atunu - Portfolio

A modern, responsive personal portfolio for **Arman Hossain Atunu**, an AI Full-Stack Developer. The site presents his background, experience, education, technical skills, featured projects, and contact information.

**Repository:** https://github.com/armanhossainatunu/armanhossainatunuPortfolio

## Highlights

- Responsive desktop and mobile navigation
- Persistent dark and light themes
- Reduced-motion support for accessible animations
- Animated hero, profile, and technology sections
- About, experience, education, skills, projects, and contact sections
- Featured project cards with live demo and GitHub links
- Contact form that opens the visitor's email application
- Fixed social links, WhatsApp chat, and back-to-top controls
- Welcome screen and toast notifications

## Tech Stack

- React 18
- Create React App
- Tailwind CSS via CDN
- Framer Motion
- React Icons
- Font Awesome
- Google Fonts - Outfit
- React Toastify

## Sections

- Home / Hero
- About
- Experience
- Skills
- Education
- Projects
- Contact

## Getting Started

### Prerequisites

- Node.js 14 or newer
- npm

### Installation

```bash
git clone https://github.com/armanhossainatunu/armanhossainatunuPortfolio.git
cd armanhossainatunuPortfolio
npm install
```

### Run Locally

```bash
npm start
```

The development server opens at [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the development server |
| `npm run build` | Create an optimized production build |
| `npm test` | Run the test suite in watch mode |
| `npm run eject` | Export Create React App configuration |

## Project Structure

```text
src/
├── components/
│   ├── About.js
│   ├── BackToTop.js
│   ├── BackgroundElements.js
│   ├── Contact.js
│   ├── Education.js
│   ├── Experience.js
│   ├── Footer.js
│   ├── Hero.js
│   ├── Navbar.js
│   ├── Projects.js
│   ├── Skills.js
│   ├── SocialSidebar.js
│   ├── WelcomeLoader.js
│   └── WhatsAppChat.js
├── contexts/
│   └── ThemeContext.js
├── utils/
│   └── animations.js
├── App.js
├── index.js
└── index.css
```

## Customization

- Update personal introduction and profile content in `src/components/Hero.js` and `src/components/About.js`.
- Update work history in `src/components/Experience.js`.
- Update education details in `src/components/Education.js`.
- Update skill groups in `src/components/Skills.js`.
- Update project names, descriptions, images, and links in `src/components/Projects.js`.
- Update email, phone, location, and social links in `src/components/Contact.js`.
- Theme colors and fonts are configured in `public/index.html`.

The contact form does not send through an API or store form submissions. It validates the entered information and creates a `mailto:` link for the visitor's default email application.

## Production Build

```bash
npm run build
```

The generated files are placed in `build/` and can be deployed to Netlify, Vercel, or another static hosting provider.

## Author

**Arman Hossain Atunu**

- GitHub: https://github.com/armanhossainatunu
- LinkedIn: https://www.linkedin.com/in/armanhossainatunu
