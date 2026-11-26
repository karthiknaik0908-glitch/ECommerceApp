# ECommerceApp - Full-stack E-Commerce Web Application

A complete, production-ready full-stack e-commerce platform built with React.js, Vite, Tailwind CSS, Node.js, Express.js, and MongoDB.

## Features

### Customer Features
- Browse products with search, category, price, brand, and rating filters
- Product details with multiple images and specifications
- Shopping cart with persistent storage (localStorage + backend sync)
- Checkout with shipping address validation
- Order history and order tracking
- User registration, login, logout, and profile management
- JWT-based authentication with role-based access control

### Admin Features
- Dashboard with statistics (products, users, orders, revenue)
- Product CRUD management
- Category CRUD management
- Order management with status updates
- User management with role control
- Protected admin routes (frontend + backend)

### Technical Features
- REST API architecture with Express.js
- MongoDB with Mongoose ODM
- JWT authentication and bcrypt password hashing
- Centralized error handling
- Input validation
- CORS configuration
- Responsive mobile-first design
- Toast notifications and loading states

## Technology Stack

**Frontend:** React.js, Vite, Tailwind CSS, React Router DOM, Axios, Lucide React, Context API

**Backend:** Node.js, Express.js, Mongoose, JWT, bcryptjs, CORS

**Database:** MongoDB Atlas

**Deployment:** Vercel (frontend), Render (backend), MongoDB Atlas (database)

## Project Structure

```
ECommerceApp/
  frontend/
    src/
      components/      # Reusable UI components
      pages/           # Page components
      layouts/         # Layout wrappers
      context/         # React Context providers
      hooks/           # Custom hooks
      services/        # API service calls
      utils/           # Utility functions
      assets/          # Static assets
    public/
    package.json
    .env.example

  backend/
    config/            # Database and app configuration
    controllers/       # Route controllers
    middleware/        # Auth and admin middleware
    models/            # Mongoose models
    routes/            # API routes
    services/          # Business logic services
    utils/             # Utility functions
    seed/              # Seed scripts
    package.json
    .env.example

  README.md
  .gitignore
  package.json
```

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm
- MongoDB Atlas account

### 1. Clone and install dependencies

```bash
cd ECommerceApp
npm run install:all
```

### 2. Environment setup

**Backend** (`backend/.env`):
```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/ecommerceapp?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=secure_admin_password
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

Copy `.env.example` to `.env` in both folders and fill in your values.

### 3. Run the application

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm run dev
```

Frontend runs on `http://localhost:5173`
Backend runs on `http://localhost:5000`

### 4. Seed the database

```bash
cd backend
node seed/seed.js
```

This creates sample categories, products, and an admin account using `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables.

## API Documentation

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - List products (with filters, search, sort, pagination)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Categories
- `GET /api/categories` - List categories
- `POST /api/categories` - Create category (admin)
- `PUT /api/categories/:id` - Update category (admin)
- `DELETE /api/categories/:id` - Delete category (admin)

### Orders
- `POST /api/orders` - Create order (protected)
- `GET /api/orders/my-orders` - Get user's orders (protected)
- `GET /api/orders/:id` - Get order details (protected)
- `GET /api/admin/orders` - List all orders (admin)
- `PATCH /api/admin/orders/:id/status` - Update order status (admin)

### Users (Admin)
- `GET /api/admin/users` - List all users (admin)
- `GET /api/admin/users/:id` - Get user details (admin)
- `PATCH /api/admin/users/:id/status` - Activate/deactivate user (admin)
- `PATCH /api/admin/users/:id/role` - Change user role (admin)

### Dashboard (Admin)
- `GET /api/admin/dashboard/stats` - Dashboard statistics (admin)

## Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set `VITE_API_URL` environment variable to your Render backend URL
4. Deploy

### Backend (Render)
1. Push code to GitHub
2. Connect repository to Render
3. Set environment variables (`MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, `NODE_ENV`)
4. Deploy

### Database (MongoDB Atlas)
1. Create a cluster at MongoDB Atlas
2. Whitelist your backend IP (or allow 0.0.0.0/0 for development)
3. Create a database user and get the connection string
4. Add to `MONGODB_URI` in backend `.env`

## Admin Setup

1. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env`
2. Run the seed script: `node seed/seed.js`
3. Login with admin credentials at the admin dashboard

## License

MIT
