# Real-Ticket

Real-Ticket is a React-based informational demo covering biographies, influential books, and movies connected to Christian history and tradition.

The application is contained in the [`Real-Ticket-Demo`](./Real-Ticket-Demo) directory.

## Features

- A fixed menu for navigating between Bio, Books, and Movies
- Biographical information about Jesus of Nazareth, St. Michael the Archangel, Martin Luther, John Calvin, and John Wesley
- Descriptions of important Christian and historical texts
- Descriptions and poster images for selected films
- Accessible HTML dialogs for viewing details
- Responsive layouts and light/dark system themes

## Project Structure

```text
Real-Ticket/
├── README.md
└── Real-Ticket-Demo/
    ├── public/             # Static public assets
    ├── src/
    │   ├── assets/         # Images imported by the application
    │   ├── components/     # Bio, Books, and Movies components
    │   ├── App.jsx         # Main menu and page routing
    │   ├── App.css         # Application component styles
    │   ├── index.css       # Global styles and theme variables
    │   └── main.jsx        # React application entry point
    ├── package.json
    └── vite.config.js
```

## Technology

- React 19
- React DOM 19
- Vite 8
- JavaScript (ES modules)
- CSS
- Oxlint

## Prerequisites

- Node.js
- npm

## Getting Started

From the repository root:

```bash
cd Real-Ticket-Demo
npm install
npm run dev
```

Open the local URL printed by Vite in a browser. Most development sessions use `http://localhost:5173`.

## Available Scripts

Run these commands from `Real-Ticket-Demo`:

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

- `npm run dev` starts the Vite development server with hot module replacement.
- `npm run build` creates a production build in `dist/`.
- `npm run preview` serves the production build locally.
- `npm run lint` runs Oxlint.

## Content and Images

The Bio, Books, and Movies lists are defined in separate React components under `src/components`. Several content images and poster images are loaded from external URLs. An internet connection may therefore be required to display all images.