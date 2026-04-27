# Express + Prisma Starter Kit

A production-ready Node.js REST API starter using Express and Prisma ORM.

## Tech Stack
- **Node.js** + **Express** — HTTP server & routing
- **Prisma** — Type-safe ORM with PostgreSQL
- **JWT** — Authentication
- **bcryptjs** — Password hashing
- **Morgan** — HTTP request logging

## Project Structure
```
src/
├── index.js              # Entry point
├── app.js                # Express app setup
├── controllers/          # Business logic
│   ├── auth.controller.js
│   ├── user.controller.js
│   └── post.controller.js
├── routes/               # Route definitions
│   ├── auth.routes.js
│   ├── user.routes.js
│   └── post.routes.js
├── middleware/           # Auth, error handling, 404
│   ├── auth.js
│   ├── errorHandler.js
│   └── notFound.js
└── utils/
    └── prisma.js         # Prisma client singleton
prisma/
├── schema.prisma         # DB schema
└── seed.js               # Seed data
```

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your DATABASE_URL and JWT_SECRET
   ```

3. **Run database migrations**
   ```bash
   npm run db:migrate
   npm run db:generate
   ```

4. **Seed the database** (optional)
   ```bash
   npm run db:seed
   ```

5. **Start the dev server**
   ```bash
   npm run dev
   ```

## API Endpoints

| Method | Endpoint           | Auth | Description         |
|--------|--------------------|------|---------------------|
| GET    | /health            | No   | Health check        |
| POST   | /api/auth/register | No   | Register user       |
| POST   | /api/auth/login    | No   | Login user          |
| GET    | /api/users         | Yes  | Get all users       |
| GET    | /api/users/:id     | Yes  | Get user by ID      |
| PUT    | /api/users/:id     | Yes  | Update user         |
| DELETE | /api/users/:id     | Yes  | Delete user         |
| GET    | /api/posts         | No   | Get published posts |
| GET    | /api/posts/:id     | No   | Get post by ID      |
| POST   | /api/posts         | Yes  | Create post         |
| PUT    | /api/posts/:id     | Yes  | Update post         |
| DELETE | /api/posts/:id     | Yes  | Delete post         |
