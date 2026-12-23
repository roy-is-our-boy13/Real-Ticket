# Real-Ticket Demo

A responsive React demo that presents information about notable people, books, and movies connected to Christian history and tradition.

## Features

- Menu navigation for Bio, Books, and Movies
- Detail dialogs with images and descriptive text
- Mobile-friendly layout
- Automatic light and dark theme support
- Home-page image link

## Requirements

- Node.js
- npm

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the local URL reported by Vite.

## Build

```bash
npm run build
npm run preview
```

`npm run build` generates the production files in `dist/`. `npm run preview` allows the build to be served locally for testing.

## Other Commands

```bash
npm run lint
```

## Source Files

- `src/App.jsx` contains the main menu and switches between page components.
- `src/components/Bio.jsx` contains biographies and their detail dialogs.
- `src/components/Books.jsx` contains books and their detail dialogs.
- `src/components/Movies.jsx` contains movies and their detail dialogs.
- `src/App.css` contains component and dialog styles.
- `src/index.css` contains global layout, typography, and theme variables.
