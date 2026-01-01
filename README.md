# News App

A modern, fully functional news application built with React 18+, TypeScript, Redux Toolkit, RTK Query, and TailwindCSS.

# Design & UI Note

This project was developed with a primary focus on technical requirements and core functionality rather than advanced UI/UX design.

The UI and layout are intentionally kept simple and minimal

No additional UI elements or enhancements were added beyond the task requirements

The goal was to demonstrate:

React 18 with TypeScript

Redux Toolkit & RTK Query

Light/Dark theme management

Language toggle (English / Arabic)

Data fetching, routing, and state persistence using localStorage

While the visual design may not be highly polished, all requested features are fully implemented and functional according to the task description.

If needed, the design and user experience can be further improved with additional time or design guidelines.

## Features

- 📰 **News Fetching**: Fetches news posts from JSONPlaceholder API with author information
- 🎨 **Dark/Light Theme**: Toggle between dark and light themes with smooth animations
- 🌐 **Multi-language Support**: Switch between English and Arabic with RTL support
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- ⚡ **Skeleton Loaders**: Beautiful loading states while fetching data
- 🖼️ **Fallback Images**: Automatic fallback for failed image loads
- 🎯 **Modern UI**: Clean, professional design with smooth hover effects and animations
- 🔍 **Post Details**: Detailed view with full content and author information

## Tech Stack

- **React 18+** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Redux Toolkit** - State management
- **RTK Query** - Data fetching and caching
- **React Router** - Navigation
- **TailwindCSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server

## Getting Started

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd news-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.


## Project Structure

```
news-app/
├── public/
│   └── news-icon.svg          # App logo/icon
├── src/
│   ├── components/
│   │   ├── Header.tsx         # App header with theme/language toggles
│   │   ├── LanguageToggle.tsx # Language switcher component
│   │   ├── NewsCard.tsx       # News card component
│   │   ├── SkeletonLoader.tsx # Loading skeleton component
│   │   └── ThemeToggle.tsx    # Theme switcher component
|   |   |___Footer.jsx         # Simple Footer Component
│   ├── pages/
│   │   ├── NewsList.tsx       # Main news list page
│   │   └── PostDetails.tsx    # Individual post details page
│   ├── store/
│   │   ├── api/
│   │   │   └── newsApi.ts     # RTK Query API configuration
│   │   ├── slices/
│   │   │   ├── languageSlice.ts # Language state management
│   │   │   └── themeSlice.ts    # Theme state management
│   │   ├── hooks.ts           # Typed Redux hooks
│   │   └── store.ts           # Redux store configuration
│   ├── utils/
│   │   ├── imageUtils.ts      # Image utility functions
│   │   └── translations.ts    # Translation strings
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # App entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Features in Detail

### Theme Toggle
- Toggle between light and dark themes
- Theme preference is saved in localStorage
- Smooth transitions when switching themes
- Respects system preference on first load

### Language Toggle
- Switch between English (EN) and Arabic (AR)
- Full RTL support for Arabic
- Language preference saved in localStorage
- All UI labels are translated

### News List
- Grid layout with responsive columns
- Shows post title, body snippet, author, and thumbnail
- Skeleton loaders during data fetching
- Hover effects on cards
- Click to navigate to post details

### Post Details
- Full post content
- Author information with contact details
- Back navigation
- Responsive image display
- Fallback images for failed loads

## API Endpoints

The app uses JSONPlaceholder API:
- Posts: `https://jsonplaceholder.typicode.com/posts`
- Users: `https://jsonplaceholder.typicode.com/users`

## Styling

The app uses TailwindCSS with:
- Custom dark mode support
- Responsive breakpoints
- Smooth transitions and animations
- Professional color scheme
- RTL support for Arabic


Built with ❤️ using React, TypeScript, and TailwindCSS

