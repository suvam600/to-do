# Full-Stack To-Do App

A full-stack MERN To-Do website where users can register, log in, add daily tasks, organize them as **Physical** or **Work** tasks, mark tasks as completed, filter/search tasks, and track progress.

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express.js
- Database: MongoDB / MongoDB Atlas
- Authentication: JWT + bcrypt
- Deployment-ready: Vercel frontend + Render backend + MongoDB Atlas database

## Main Features

- User registration and login
- Protected user dashboard
- Create, read, update, and delete tasks
- Mark tasks as done / pending
- Separate task categories: Physical and Work
- Priority: Low, Medium, High
- Due date
- Search tasks
- Filter tasks by all, pending, completed, physical, work, and high priority
- Dashboard statistics
- Progress percentage
- Responsive design for mobile and desktop

## Suggested Extra Features for Later

- Recurring daily tasks
- Reminder notifications
- Calendar view
- Subtasks/checklists
- Dark mode
- Weekly productivity chart
- Streak system
- Drag-and-drop task ordering
- Team/shared task boards
- Email reminders
- Profile settings

## How to Run Locally

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Edit `.env` and add your MongoDB connection string and JWT secret.

### 2. Frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

The backend will run on:

```text
http://localhost:5000
```

## Environment Variables

### Backend `.env`

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo_fullstack
JWT_SECRET=replace_this_with_a_long_secret_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Frontend `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

## API Routes

### Auth

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Create a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current logged-in user |

### Tasks

| Method | Route | Description |
|---|---|---|
| GET | `/api/tasks` | Get logged-in user's tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| PATCH | `/api/tasks/:id/toggle` | Mark done/pending |
| DELETE | `/api/tasks/:id` | Delete task |
| DELETE | `/api/tasks/clear/completed` | Delete completed tasks |

## Deployment Plan

### Database: MongoDB Atlas

1. Create a MongoDB Atlas cluster.
2. Create database user and password.
3. Allow network access.
4. Copy the connection string.
5. Use it as `MONGO_URI` in Render.

### Backend: Render

- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Add environment variables:
  - `MONGO_URI`
  - `JWT_SECRET`
  - `CLIENT_URL`
  - `NODE_ENV=production`

### Frontend: Vercel

- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Add environment variable:
  - `VITE_API_URL=https://your-render-backend-url.onrender.com/api`

After deployment, update Render's `CLIENT_URL` to your deployed Vercel URL.
