# PlacementHub

College placement portal built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB, Mongoose, GraphQL, and JWT.

## Running the Project

### 1. Start the Backend (`server/`)
Make sure MongoDB is running (or update `MONGO_URI` in `server/.env`).

```bash
cd server
npm install
npm run seed
npm run dev
```

The backend runs on `http://localhost:4000` (GraphQL endpoint: `http://localhost:4000/graphql`).

### 2. Start the Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`.
