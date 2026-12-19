# Property Listing App

A React + Vite property listing application with filtering, pagination, and a contact page.

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`)
- **React Router DOM 7** (`react-router-dom`)
- **React Hot Toast** (`react-hot-toast`)
- **ESLint 9**

## Features

- **Property Listings** (`/`): Displays properties from `src/data/properties.json` (9 items per page) with pagination.
- **Filtering**: Filter properties by **Developer** and **Property Type**, with a reset option via `PropertyFilters`.
- **Contact Page** (`/contact`): Dedicated contact route with toast notifications.

## Project Structure

```text
propertytask-main/
├── public/
│   ├── favicon.svg
│   ├── house4.jpg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── PropertyCard.jsx
│   │   └── PropertyFilters.jsx
│   ├── data/
│   │   ├── properties.js
│   │   └── properties.json
│   ├── pages/
│   │   ├── ContactPage.jsx
│   │   └── ListingPage.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build for production into `dist/`
- `npm run lint` — Run ESLint
- `npm run preview` — Preview the production build locally
