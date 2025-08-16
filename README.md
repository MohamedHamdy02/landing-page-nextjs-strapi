# Task Management System

This project consists of a frontend (Next.js) and backend (Strapi) application.

## Prerequisites

- Node.js (v18 or higher)
- pnpm (for frontend)
- npm (for backend)

## Frontend Setup

The frontend is built with Next.js and uses pnpm as the package manager.

### Installation

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies using pnpm:

```bash
pnpm install
```

### Running the Frontend

To start the development server:

```bash
pnpm dev
```

The frontend will be available at `http://localhost:3000`

### Other Frontend Commands

- Build for production: `pnpm build`
- Start production server: `pnpm start`
- Run linting: `pnpm lint`

## Backend Setup

The backend is built with Strapi CMS.

### Installation

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

### Running the Backend

To start the development server:

```bash
npm run develop
```

The backend will be available at `http://localhost:1337`

### Other Backend Commands

- Build for production: `npm run build`
- Start production server: `npm start`
- Run database migrations: `npm run strapi database:migrate`

## Project Structure

```
landing-page-nextjs-strapi/
├── frontend/          # Next.js frontend application
│   ├── src/
│   │   ├── app/      # App router pages
│   │   ├── components/ # React components
│   │   └── lib/      # Utility functions
│   └── package.json
└── backend/          # Strapi CMS backend
    ├── src/
    │   ├── api/      # API endpoints
    │   ├── components/ # Strapi components
    │   └── extensions/ # Strapi extensions
    └── package.json
```

## Features

- **Frontend**: Next.js with TypeScript, Tailwind CSS, and internationalization
- **Backend**: Strapi CMS with custom API endpoints
- **Content Management**: Dynamic content management through Strapi
- **Multi-language Support**: Arabic and English localization
- **Responsive Design**: Mobile-first responsive design

## Development

1. Start the backend first: `cd backend && npm run develop`
2. Start the frontend: `cd frontend && pnpm dev`
3. Access the Strapi admin panel at `http://localhost:1337/admin`
4. Access the frontend at `http://localhost:3000`
