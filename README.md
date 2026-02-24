# Fuòco — Modern Italian Restaurant

A modern, responsive website for **Fuòco**, a European restaurant in F-6 Islamabad celebrating Italian culinary tradition through innovation and the finest ingredients.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI:** React 19, TypeScript, Tailwind CSS 4
- **Motion:** Motion (Framer Motion)

## Features

- **Home:** Hero, About, Menu categories, Specials, Parallax, Testimonials, Instagram feed
- **Pages:** About, Menu, Contact, Reservation
- **Design:** Responsive layout, shared Navbar & Footer, theme imagery

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Install & Run

```bash
# Install dependencies
npm install

# Development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
app/
├── about/          # About page
├── components/
│   ├── home/       # Hero, AboutSection, MenuCategories, Specials, etc.
│   └── shared/     # Navbar, Footer, PageHeader
├── contact/        # Contact page
├── data/           # Menu, theme images, Instagram data
├── menu/           # Menu page
├── reservation/    # Reservation page
├── globals.css
├── layout.tsx
└── page.tsx
```

## Environment

No environment variables are required for basic run. Add `.env.local` if you integrate APIs or external services.

## Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/fuoco)

Or connect this repo in [Vercel](https://vercel.com) for automatic deployments on push.

## License

Private project. All rights reserved.
