# Frontend (React + R3F)

This folder is a complete frontend setup for your 3D configurator project.

## Stack
- Vite + React + TypeScript
- TailwindCSS
- React Router
- Zustand
- Axios API client
- TanStack Query
- Three.js + React Three Fiber + Drei + Postprocessing

## Run
```bash
npm install
npm run dev
```

## Environment
Create `.env` from `.env.example`:

```bash
VITE_API_URL=http://localhost:5000/api
```

## Backend API expected
- `POST /auth/login`
- `POST /auth/register`
- `GET /configs`
- `POST /configs`
- `PUT /configs/:id`
- `DELETE /configs/:id`

## Available routes
- `/` Home
- `/configurator` 3D scene + controls + save config
- `/dashboard` protected list/load/delete configs
- `/login` login/register
