# Personal Website Frontend

This application was designed as my personal portfolio website. The project demonstrates modern frontend development with React, TypeScript, responsive design, and API integration for contact form submissions.

## Requirements

You need the following installed on your computer:
- Node.js (recommended current LTS)

### macOS

On macOS, I recommend installing Node.js through `nvm` (Node Version Manager) using Homebrew:

```bash
brew install nvm
nvm install --lts
```

Direct download option: [https://nodejs.org/](https://nodejs.org/)


## Setup

From the `personal-website-frontend` directory, run:

```bash
# Install dependencies
npm install

# Start the local development server
npm start
```

The app will be available at [http://localhost:5173](http://localhost:5173).

## Development

This project uses:

- React 19
- TypeScript
- Vite
- React Router 7
- Material UI (with Emotion)
- Formspree (for contact form submissions)

Additional development commands:

```bash
# Start the Vite dev server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview

# Lint the project
npm run lint

# Auto-fix lint issues
npm run lint:fix

# Format files
npm run format

# Rebuild photography grid thumbnails and LQIP previews
npm run thumbs
```

## Features

- Multi-page portfolio layout (`Home`, `About`, `Experience`, `Skills`, `Photography`, and `Contact`)
- Leadership case studies with measured outcomes
- Skills section covering leadership and technical areas
- Photography gallery with responsive AVIF thumbnails and a full-screen viewer
- Responsive navigation with a mobile drawer menu
- Contact form integration with Formspree and a honeypot field
- Per-page document metadata for search and social previews
- Not-found page for unknown routes

## Deployment

This frontend can be deployed to any static hosting provider. Automated deployments are currently configured with AWS Amplify.

Amplify configuration:
- Production branch: `master`
- Domain: [https://jessehoffmann.com](https://jessehoffmann.com)

### AWS Amplify build spec

To create a production build:

```bash
npm run build
```

This generates an optimized `build` directory ready for production deployment.

### SPA rewrite rule

Because this is a client-side React Router app, Amplify needs a rewrite so deep links like `/about` serve `index.html`. In the Amplify console, under **Hosting → Rewrites and redirects**, add:

| Source | Target | Type |
| --- | --- | --- |
| `</^[^.]+$\|\.(?!(css\|gif\|ico\|jpg\|jpeg\|js\|png\|txt\|svg\|woff\|woff2\|ttf\|map\|json\|webp\|avif\|pdf\|xml)$)([^.]+$)/>` | `/index.html` | `200` (Rewrite) |
