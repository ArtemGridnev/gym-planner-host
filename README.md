# Gym Planner

A production-style full-stack workout management app for managing workouts, exercises, and training flows.

Built with React, TypeScript, and modern frontend architecture patterns.

## Live Demo

- [Live app](https://gym-planner-web.vercel.app/)

### Demo credentials

- Email: `demo@gym.com`
- Password: `P@ssw0rd123`

## Features

- Authentication with protected routes using cookie-based sessions.
- Real-time-like UX with optimistic updates.
- Dynamic form system with reusable field components.
- Infinite scrolling with TanStack Query.
- Drag-and-drop exercise management with dnd-kit.
- Training planning and workout management.
- Today's Training Sessions:
  - Automatically displays sessions scheduled for today.
  - Start and complete workout sessions.
  - Track exercise progress during a session.

## Tech Stack

### Frontend
- React
- TypeScript
- TanStack Query
- React Hook Form
- MUI (Material UI)
- dnd-kit

### Backend
- NestJS
- PostgreSQL

### Testing
- Cypress for end-to-end tests
- Vitest and React Testing Library for unit and component tests

### Deployment
- Vercel for the frontend
- Railway for the backend

## Architecture

This project follows a scalable, feature-based structure.

- Reusable form system built with configuration-driven fields.
- Clear separation between UI, logic, and API layers.
- Custom hooks for data fetching and business logic.
- Centralized API handling with Axios.
- Modular and extensible component design.

## Microfrontends

The Training Sessions feature is delivered as a separate microfrontend and integrated into this host application through Module Federation.

### Training Sessions remote

The Training Sessions widget is its own project, [gym-planner-mf-training-sessions](https://github.com/ArtemGridnev/gym-planner-mf-training-sessions), built and deployed independently and loaded into this host at runtime through Module Federation.

- **Host:** owns the shell — routing, authentication, layout, navigation, and theme — and embeds the remote, sharing its data cache with it.
- **Remote:** owns the training-sessions experience and its own data, stays fully isolated from the host, and communicates only through props and callbacks.

## Running Locally

### Prerequisites
- Node.js
- npm

### Clone the repository

```bash
git clone https://github.com/ArtemGridnev/gym-planner-web.git
cd gym-planner-web
```

### Environment variables

Create a `.env` file in the project root:

```env
VITE_API_URL=https://gym-planner-api-production.up.railway.app/
CYPRESS_BASE_URL=http://localhost:5180
VITE_TRAINING_SESSIONS_REMOTE_URL=https://gym-planner-mf-training-sessions.vercel.app/assets/remoteEntry.js
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

## Testing

### E2E tests

Cypress E2E tests cover:
- Authentication flow.
- Exercise management.
- Training creation.

### Run tests

```bash
npm run test:e2e
```

## Notes

- The app is designed as a showcase of scalable frontend architecture and a modern full-stack workflow.