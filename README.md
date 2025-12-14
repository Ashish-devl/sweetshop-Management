Sweet Shop Management System
A full-stack TDD kata project with Node.js/Express backend, PostgreSQL database, and React/Vite frontend. Implements user auth, sweets inventory, purchase/restock, and admin management.

Features
Backend API
Authentication: JWT-based register/login with role-based access (admin/customer)

Sweets Management:

GET /api/sweets - List all sweets

GET /api/sweets/search - Search/filter by name, category, price range

POST /api/sweets - Create sweet (admin only)

PUT /api/sweets/:id - Update sweet (admin only)

DELETE /api/sweets/:id - Delete sweet (admin only)

Inventory:

POST /api/sweets/:id/purchase - Purchase with stock validation & transactions

POST /api/sweets/:id/restock - Restock (admin only)

Frontend SPA (React + Vite)
User registration/login with role selection

Dashboard with sweets listing, search/filter, purchase buttons (disabled when out of stock)

Admin panel for CRUD operations + restock

Responsive Tailwind CSS design

Tech Stack
text
Backend:     Node.js + Express + TypeScript + PostgreSQL + JWT + bcrypt
Frontend:    React + Vite + TypeScript + Tailwind CSS + Axios + React Router
Database:    PostgreSQL
Deployment:  Vercel (backend API + frontend SPA)
Local Setup
Prerequisites
Node.js LTS

PostgreSQL (with sweetshop database and users/sweets tables)


Database Schema:

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'customer'
);

CREATE TABLE sweets (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(100) NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  quantity INT NOT NULL DEFAULT 0
);



Frontend

cd frontend
npm install
npm run dev
Running the App
Start backend: cd backend && npm run dev (runs on http://localhost:4000)

Start frontend: cd frontend && npm run dev (runs on http://localhost:5173)

Register an admin user → Login → Access Dashboard/Admin panel

API Testing (Postman/cURL)
Register Admin:

bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@test.com","password":"pass123","role":"admin"}'
Copy token and use for protected routes:

bash
curl -X GET http://localhost:4000/api/sweets \
  -H "Authorization: Bearer <TOKEN>"


Project Structure
text
sweet-shop/
├── backend/                 # Node.js + Express + PostgreSQL API
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── app.ts
│   ├── api/                 # Vercel entrypoint
│   ├── package.json
│   └── .env                 # Local only - ignored by Git
├── frontend/                # React + Vite SPA
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── context/
│   │   └── api/http.ts
│   ├── vite.config.ts
│   └── package.json
├── .gitignore               # Ignores .env files
└── README.md


My AI Usage
Tools Used
ChatGPT (primary): Generated boilerplate code, suggested API designs, helped with PostgreSQL transactions, React component structure, Tailwind responsive classes, and debugging edge cases.

Specific Usage
Backend: Used AI to scaffold Express + JWT auth structure, PostgreSQL connection pooling, and transaction logic for purchase/restock. Manually added input validation, error handling, and TypeScript types.

Frontend: AI generated initial React components (AuthContext, Login/Register pages), suggested React Router patterns, and Axios interceptor setup. Customized styling and business logic myself.

Styling: AI proposed Tailwind utility classes and responsive breakpoints; refined colors and spacing for the sweet shop theme.

Git Workflow: Followed AI suggestions for conventional commits and co-authorship format to meet kata requirements.

Reflection
AI accelerated boilerplate generation (auth middleware, API routes) by ~70%, allowing focus on business logic (inventory transactions, role-based access). However, AI often suggested overly complex solutions, so I simplified validation and error flows. Manual testing and debugging were still essential. AI was most valuable for React patterns and Tailwind utilities where I had less experience.

Sample Data (SQL)

INSERT INTO sweets (name, category, price, quantity) VALUES
  ('Kaju Katli', 'Indian Traditional', 25.00, 50),
  ('Gulab Jamun', 'Indian Traditional', 15.00, 80),
  ('Chocolate Truffle', 'Western Dessert', 60.00, 30),
  ('Ladoo', 'Indian Traditional', 10.00, 0); -- Out of stock
Live Demo: [Frontend URL=https://sweet-shop-front-1e63.vercel.app/] 
