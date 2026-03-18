# 🌌 Himanshu Singla — Space Portfolio

A premium, space-themed developer portfolio built with **React + Vite**, **Tailwind CSS**, and **Framer Motion**.

## ✨ Features

- **Animated Star Field** — Canvas-based twinkling stars & shooting stars
- **Custom Cursor** — Smooth magnetic cursor with follower
- **Nebula Effects** — Radial gradient orbs with pulse animations
- **Orbit Rings** — Animated planetary orbit rings in hero section
- **Glassmorphism UI** — Frosted glass cards with backdrop blur
- **Framer Motion** — Smooth page transitions, stagger animations, hover effects
- **Fully Responsive** — Desktop, tablet, and mobile optimized
- **Active Navigation** — Highlights current section in navbar

## 🗂️ Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Hero/
│   │   │   ├── Hero.jsx          # Hero section with CTAs
│   │   │   ├── OrbitRings.jsx    # Animated orbit rings
│   │   │   └── FloatingParticles.jsx
│   │   ├── About/
│   │   │   └── About.jsx
│   │   ├── Skills/
│   │   │   ├── Skills.jsx
│   │   │   └── SkillCard.jsx     # Individual animated skill card
│   │   ├── Projects/
│   │   │   ├── Projects.jsx
│   │   │   └── ProjectCard.jsx
│   │   ├── Experience/
│   │   │   └── Experience.jsx    # Alternating timeline
│   │   ├── Contact/
│   │   │   └── Contact.jsx       # Form + social links
│   │   ├── Footer/
│   │   │   └── Footer.jsx
│   │   └── UI/
│   │       ├── Navbar.jsx        # Sticky nav with active section
│   │       ├── StarField.jsx     # Canvas star background
│   │       ├── Cursor.jsx        # Custom cursor
│   │       └── SectionWrapper.jsx
│   ├── data/
│   │   └── portfolioData.js      # All content in one place
│   ├── hooks/
│   │   ├── useCursor.js
│   │   └── useScrollReveal.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                 # Global styles + CSS variables
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Navigate to project folder
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 🎨 Customization

All portfolio content is centralized in **`src/data/portfolioData.js`**:

- `personalInfo` — Name, title, email, GitHub, LinkedIn
- `aboutData` — Bio, highlights, career objective
- `skillsData` — Skills with icons, levels, and categories
- `projectsData` — Projects with tech stack and links
- `experienceData` — Work experience and education timeline

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool |
| Tailwind CSS 3 | Utility styling |
| Framer Motion 11 | Animations |
| React Icons 5 | Icon library |

## 🌐 Deployment

Deploy easily on **Vercel** or **Netlify**:

```bash
# Vercel
npx vercel

# Netlify
npm run build && netlify deploy --dir=dist
```

## 📝 License

MIT — Free to use and customize for your personal portfolio.
