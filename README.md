
# MERN Todos

A simple MERN stack Todo app built with:
- MongoDB Atlas
- Express + Node.js
- React (Vite)
- Mongoose, CORS, dotenv

You can add, toggle (done/undone), and delete todos. Data is stored in MongoDB Atlas.

## Features
- Create, read, update, delete todos
- Toggle “done” state
- Sorted by newest first
- Clean, centered UI

## Tech Stack
- Frontend: React 18 + Vite
- Backend: Node.js + Express
- Database: MongoDB Atlas
- ORM: Mongoose
- Dev tools: nodemon, concurrently (optional)

## Project Structure
```
mern-todo/
├─ client/               # React app (Vite)
│  ├─ src/
│  └─ .env               # frontend env (not committed)
├─ server/               # Express API
│  ├─ models/
│  ├─ routes/
│  ├─ server.js
│  └─ .env               # backend env (not committed)
├─ .gitignore
└─ README.md
```

## Prerequisites
- Node.js 18+ and npm
- Git
- MongoDB Atlas account (free)

## Environment Variables
Create these files with your own values (do NOT commit real .env files).

server/.env
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/mern_todo?retryWrites=true&w=majority&appName=Cluster0
CLIENT_URL=http://localhost:5173
```

client/.env
```
VITE_API_URL=http://localhost:5000
```

Tip:
- In MongoDB Atlas, allow your IP in Network Access and create a database user.
- If your password has special characters, URL‑encode it or use a simple dev password.

## Getting Started (Local)
1) Install dependencies
```
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

2) Run the app
- Start backend:
```
cd server
npm run dev
# Server: http://localhost:5000
```

- Start frontend:
```
cd client
npm run dev
# App: http://localhost:5173
```

Optional: run both with one command from project root
```
# at project root
npm init -y
npm install -D concurrently
```
package.json (root)
```
{
  "name": "mern-todo-root",
  "private": true,
  "scripts": {
    "dev": "concurrently \"npm:dev-*\"",
    "dev-server": "cd server && npm run dev",
    "dev-client": "cd client && npm run dev"
  },
  "devDependencies": {
    "concurrently": "^9.0.0"
  }
}
```
Run:
```
npm run dev
```

## API Reference
Base URL (local): http://localhost:5000

Endpoints
| Method | Path            | Body (JSON)                | Description             |
|-------|------------------|----------------------------|-------------------------|
| GET   | /api/todos       | —                          | Get all todos           |
| POST  | /api/todos       | { "text": "learn MERN" }   | Create a new todo       |
| PUT   | /api/todos/:id   | { "text"?, "done"? }       | Update text/done        |
| DELETE| /api/todos/:id   | —                          | Delete a todo           |

Examples
```
# Get all
curl http://localhost:5000/api/todos

# Create
curl -X POST -H "Content-Type: application/json" \
  -d '{"text":"learn MERN"}' \
  http://localhost:5000/api/todos

# Toggle done
curl -X PUT -H "Content-Type: application/json" \
  -d '{"done": true}' \
  http://localhost:5000/api/todos/<id>

# Delete
curl -X DELETE http://localhost:5000/api/todos/<id>
```

## Scripts
Backend (server/package.json)
- npm run dev — start with nodemon
- npm start — start with node

Frontend (client/package.json)
- npm run dev — Vite dev server
- npm run build — production build
- npm run preview — preview production build

## Deployment
- Backend (Render/Railway/Heroku):
  - Set env vars: MONGO_URI, CLIENT_URL (your frontend URL)
- Frontend (Netlify/Vercel):
  - Set env var: VITE_API_URL (your deployed backend URL)
- CORS: ensure your backend CORS origin matches your frontend URL.

## Troubleshooting
- MongoDB connection error:
  - Check MONGO_URI and that your IP is allowed in Atlas
  - Verify username/password and URL-encoding for special chars
- CORS error:
  - server/.env CLIENT_URL must match your frontend origin exactly
  - Restart backend after changing .env
- 404 from frontend to API:
  - client/.env VITE_API_URL should point to backend (http://localhost:5000 in dev)
  - Restart Vite if you changed client/.env
- Env files not loading:
  - Ensure files are named .env (no extra extension) and placed in the correct folders

## Notes
- Keep .env files out of Git. Use .env.example files to show required variables.
- On Windows PowerShell, you can open the project quickly with:
  - code .  (if you have VS Code)

## License
MIT (feel free to use and modify)
