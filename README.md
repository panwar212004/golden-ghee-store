# 🧈 Golden Ghee Store

A modern e-commerce website for selling traditional ghee products, built with **Next.js** (frontend) and **Node.js/Express** (backend), using **Supabase** as the database.

## 📁 Project Structure

```
golden-ghee-store/
├── frontend/                 # Next.js Frontend
│   ├── src/
│   │   ├── app/              # Next.js App Router pages
│   │   │   ├── auth/         # Authentication page
│   │   │   ├── benefits/     # Benefits page
│   │   │   ├── contact/      # Contact page
│   │   │   ├── our-story/    # Our Story page
│   │   │   ├── reviews/      # Reviews page
│   │   │   └── page.tsx      # Home page
│   │   ├── components/       # React components
│   │   │   ├── home/         # Home page sections
│   │   │   ├── layout/       # Header, Footer
│   │   │   └── ui/           # Reusable UI components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Utilities & Supabase client
│   │   ├── store/            # Zustand state stores
│   │   └── types/            # TypeScript types
│   └── package.json
│
├── backend/                  # Node.js/Express Backend
│   ├── src/
│   │   ├── config/           # Configuration
│   │   ├── controllers/      # Route controllers
│   │   ├── middleware/       # Auth middleware
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic
│   │   ├── types/            # TypeScript types
│   │   ├── utils/            # Supabase client
│   │   └── index.ts          # Server entry point
│   └── package.json
│
└── supabase-schema.sql       # Database schema
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (free tier works)

### 1. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase-schema.sql`
3. Go to **Storage** and create a bucket called `product-images` (make it public)
4. Copy your project URL and keys from **Settings > API**

### 2. Set Up Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your Supabase credentials
# SUPABASE_URL=your_project_url
# SUPABASE_ANON_KEY=your_anon_key
# SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Start development server
npm run dev
```

Backend runs at `http://localhost:5000`

### 3. Set Up Frontend

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file
cp .env.example .env.local

# Edit .env.local with your credentials
# NEXT_PUBLIC_SUPABASE_URL=your_project_url
# NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
# NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Start development server
npm run dev
```

Frontend runs at `http://localhost:3000`

### 4. Create Admin User

1. Sign up through the app at `/auth`
2. In Supabase Dashboard, go to **Table Editor > user_roles**
3. Insert a new row with your `user_id` and `role: 'admin'`

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Supabase SSR** - Auth & database client
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

### Backend
- **Node.js + Express** - API server
- **TypeScript** - Type safety
- **Supabase JS** - Database client
- **Helmet** - Security headers
- **Morgan** - Request logging
- **Express Rate Limit** - API rate limiting
- **Zod** - Validation

### Database
- **Supabase (PostgreSQL)** - Database & Auth
- **Row Level Security** - Data protection
- **Supabase Storage** - Image uploads

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/products` | Get all products | Public |
| GET | `/api/products/:id` | Get product by ID | Public |
| POST | `/api/products` | Create product | Admin |
| PUT | `/api/products/:id` | Update product | Admin |
| DELETE | `/api/products/:id` | Delete product | Admin |
| GET | `/api/categories` | Get all categories | Public |
| POST | `/api/categories` | Create category | Admin |
| PUT | `/api/categories/:id` | Update category | Admin |
| DELETE | `/api/categories/:id` | Delete category | Admin |
| POST | `/api/variants` | Create variant | Admin |
| PUT | `/api/variants/:id` | Update variant | Admin |
| DELETE | `/api/variants/:id` | Delete variant | Admin |

## 🎨 Features

- ✅ Responsive design with golden amber theme
- ✅ Product catalog with variants (sizes/weights)
- ✅ Shopping cart with persistence
- ✅ User authentication (Supabase Auth)
- ✅ Admin role-based access
- ✅ Product management (CRUD)
- ✅ Category management
- ✅ Image uploads to Supabase Storage
- ✅ Stock management
- ✅ MRP & discount display
- ✅ SEO-friendly pages

## 📄 Pages

| Route | Description |
|-------|-------------|
| `/` | Home page with Hero, Products, Benefits, Testimonials |
| `/benefits` | Health benefits of ghee |
| `/reviews` | Customer reviews |
| `/our-story` | Brand story |
| `/contact` | Contact form |
| `/auth` | Login/Signup |
| `/admin` | Admin dashboard (protected) |

## 🔐 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 📦 Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel
```

### Backend (Railway/Render/Fly.io)
```bash
cd backend
npm run build
# Deploy dist/ folder
```

## 📝 License

MIT License - feel free to use for your own projects!
