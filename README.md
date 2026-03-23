# Learning Management System (LMS)

A full-stack Learning Management System built with Node.js, Express, Next.js 14, Tailwind CSS, and MySQL (via Sequelize ORM).

## Features
- **Strict Video Ordering**: Users must finish the previous video to unlock the next one.
- **Continuous Progress Tracking**: Remembers where the user left off.
- **Robust Authentication**: JWT access tokens and HTTP-only cookies for refresh tokens.
- **Interactive UI**: Modern, glass-morphism dark mode aesthetic.
- **Aiven MySQL Integration**: Connects over SSL securely.

## 1. Backend Setup

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Copy the `.env.example` to `.env` and fill in your Aiven database credentials:
   ```bash
   cp .env.example .env
   ```
   **Important Variables:**
   - `DB_HOST`: Your Aiven Host
   - `DB_PORT`: Your Aiven Port (usually 20000+)
   - `DB_USER`: Database User
   - `DB_PASS`: Database Password
   - `DB_NAME`: Database Name

3. Install dependencies:
   ```bash
   npm install
   ```
4. Seed the database with test data (Subjects, Sections, Videos):
   ```bash
   node seed.js
   ```
5. Start the backend server:
   ```bash
   npm run dev
   ```

## 2. Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Copy `.env.example` to `.env.local`
   ```bash
   cp .env.example .env.local
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the frontend server:
   ```bash
   npm run dev
   ```

## 3. Usage
1. Open your browser to `http://localhost:3000`.
2. Click "Sign Up" or "Log In" (You can use `test@example.com` / `password123` if you ran `seed.js`).
3. Select a subject and start learning! Next videos will seamlessly auto-unlock as you progress past 95% of a video.
