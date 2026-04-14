# 🏬 MallSphere - Mall Management System

![MallSphere Banner](https://img.shields.io/badge/MallSphere-Mall%20Management%20System-16425b?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=flat-square&logo=node.js)
![Express](https://img.shields.io/badge/Express.js-4.x-000000?style=flat-square&logo=express)
![MySQL](https://img.shields.io/badge/MySQL-8.x-4479A1?style=flat-square&logo=mysql)
![JWT](https://img.shields.io/badge/JWT-Auth-orange?style=flat-square)

---

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Color Palette](#color-palette)
- [Contributors](#contributors)

---

## 📌 About the Project

**MallSphere** is a full-stack web-based Mall Management System built as an academic project. It provides a centralized platform to manage all aspects of a modern shopping mall — from slot and shop management to customer browsing and feedback.

The system supports **three types of users**:

| Role | Description |
|------|-------------|
| 🔴 **Admin** | Manages employees, slots, shops, applications, offers, floor map, feedback, and customers |
| 🟡 **Shop Owner** | Applies for mall slots, manages their shop, creates offers, tracks applications |
| 🟢 **Customer** | Browses shops, views offers, submits feedback, manages profile |

---

## ✨ Features

### 🔴 Admin Dashboard
- ✅ Sticky sidebar navigation with collapsible menu
- ✅ Home dashboard with real-time stats and clickable cards
- ✅ **Employee Management** — Add, Edit, Delete with photo upload
- ✅ **Slot Management** — Add, Edit, Delete with floor-based filtering
- ✅ **Shop Management** — Add shops with logo upload, auto-fill from approved applications
- ✅ **Applications** — Approve/Reject shop slot applications with document viewing
- ✅ **Offers** — View and manage all shop offers
- ✅ **Floor Map** — Visual grid showing slot availability by floor (green/red/yellow)
- ✅ **Feedback** — View and delete customer feedback with star ratings
- ✅ **Customers** — View, search, and delete customers
- ✅ **Profile** — Upload profile photo, edit name and phone

### 🟡 Shop Owner Dashboard
- ✅ Top navbar layout
- ✅ **Home** — Summary cards showing shop status, offers, and applications
- ✅ **My Shop** — View shop details, edit description, timing, and logo
- ✅ **My Offers** — Add, Edit, Delete discount offers
- ✅ **Application** — Apply for mall slot with preferred floor, size, and business description
- ✅ **Profile** — Edit profile and change password

### 🟢 Customer Dashboard
- ✅ Public home page accessible without login
- ✅ **Animated banner slider** with 3 rotating banners
- ✅ **Category quick links** — 8 shop categories
- ✅ **Featured Shops** — Shop cards with logo, floor, timing
- ✅ **Hot Offers** — Active discount offers grid
- ✅ **Shops page** — Search and filter by category and floor
- ✅ **Offers page** — Browse all active offers
- ✅ **Feedback** — Submit star-rated feedback
- ✅ **Profile** — View and edit profile
- ✅ **Footer** — Logo, quick links, contact info, social icons, mall hours

### 🌐 Public Home Page
- ✅ Visible to all visitors without login
- ✅ Banner slider, category links, shops, offers
- ✅ Login and Register buttons in navbar
- ✅ CTA section to encourage registration

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Why Used |
|------------|---------|----------|
| **React.js** | 18.x | Component-based UI, fast rendering with virtual DOM |
| **React Router DOM** | 6.x | Client-side routing between pages without page reload |
| **Axios** | 1.x | HTTP client for API calls with interceptors for JWT tokens |
| **React Icons** | 4.x | Rich icon library (Material, FontAwesome) for UI elements |
| **CSS-in-JS** | - | Inline styles for component-scoped styling, no CSS conflicts |

### Backend
| Technology | Version | Why Used |
|------------|---------|----------|
| **Node.js** | 18.x | JavaScript runtime for server-side development |
| **Express.js** | 4.x | Minimal and flexible web framework for building REST APIs |
| **MySQL2** | 3.x | Fast MySQL database driver with Promise support |
| **JWT (jsonwebtoken)** | 9.x | Secure token-based authentication for role-based access |
| **bcryptjs** | 2.x | Password hashing to securely store shop owner passwords |
| **Multer** | 1.x | Middleware for handling file uploads (photos, logos, documents) |
| **dotenv** | 16.x | Environment variable management for sensitive configuration |
| **CORS** | 2.x | Cross-Origin Resource Sharing for frontend-backend communication |
| **Nodemon** | 3.x | Auto-restart server on code changes during development |

### Database
| Technology | Why Used |
|------------|----------|
| **MySQL** | Relational database for structured data with foreign key relationships |
| **MySQL Workbench** | Visual tool for database design and management |

---

## 📁 Project Structure

```
📦 MallSphere
├── 📁 mallsphere (Frontend - React)
│   ├── 📁 src
│   │   ├── 📁 api
│   │   │   └── axios.js              # Axios instance with base URL + JWT interceptor
│   │   ├── 📁 assets
│   │   │   ├── logo.webp             # MallSphere logo
│   │   │   └── background.png        # Login/Register background image
│   │   ├── 📁 context
│   │   │   └── AuthContext.js        # Global auth state (token, role, name)
│   │   ├── 📁 pages
│   │   │   ├── PublicHome.js         # Public home page (no login required)
│   │   │   ├── login.js              # Login page (Admin, Shop Owner, Customer)
│   │   │   ├── Register.js           # Registration page (Shop Owner, Customer)
│   │   │   ├── 📁 admin
│   │   │   │   ├── AdminDashboard.js # Sidebar layout + top navbar
│   │   │   │   ├── home.js           # Dashboard home with stats
│   │   │   │   ├── employees.js      # Employee CRUD with photo upload
│   │   │   │   ├── slots.js          # Slot CRUD with modal form
│   │   │   │   ├── shops.js          # Shop CRUD with logo upload
│   │   │   │   ├── applications.js   # Application approval/rejection
│   │   │   │   ├── offers.js         # Offer management
│   │   │   │   ├── floormap.js       # Visual floor map
│   │   │   │   ├── feedback.js       # Customer feedback viewer
│   │   │   │   ├── customers.js      # Customer management
│   │   │   │   └── profile.js        # Admin profile + photo upload
│   │   │   ├── 📁 shopowner
│   │   │   │   ├── ShopOwnerDashboard.js  # Top navbar layout
│   │   │   │   ├── SOHome.js              # Shop owner home
│   │   │   │   ├── SOMyShop.js            # My shop details + edit
│   │   │   │   ├── SOOffers.js            # Offer management
│   │   │   │   ├── SOApplication.js       # Slot application form
│   │   │   │   └── SOProfile.js           # Profile + password change
│   │   │   └── 📁 customer
│   │   │       ├── CustomerDashboard.js   # Top navbar layout
│   │   │       ├── CHome.js               # Home with banners + shops + offers
│   │   │       ├── CShops.js              # Browse + search + filter shops
│   │   │       ├── COffers.js             # View active offers
│   │   │       ├── CFeedback.js           # Submit + view feedback
│   │   │       ├── CProfile.js            # Profile management
│   │   │       └── Footer.js              # Footer with links + contact
│   │   └── App.js                    # Routes configuration
│   └── package.json
│
└── 📁 mallbackened (Backend - Node.js)
    ├── server.js                     # Express app + middleware + routes
    ├── .env                          # Environment variables
    ├── 📁 config
    │   └── db.js                     # MySQL connection pool
    ├── 📁 middleware
    │   └── authMiddleware.js         # verifyToken + authorizeRoles
    ├── 📁 controllers
    │   └── authController.js         # Login + Register logic
    ├── 📁 routes
    │   ├── authRoutes.js             # Auth + profile routes
    │   ├── employeeRoutes.js         # Employee CRUD
    │   ├── slotRoutes.js             # Slot CRUD
    │   ├── shopRoutes.js             # Shop CRUD + public routes
    │   ├── offerRoutes.js            # Offer management
    │   ├── applicationRoutes.js      # Application management
    │   ├── feedbackRoutes.js         # Feedback management
    │   └── customerRoutes.js         # Customer management
    ├── 📁 uploads                    # Uploaded files (photos, logos, documents)
    └── package.json
```

---

## 🗄️ Database Schema

The `mallsphere` MySQL database contains **9 tables**:

| Table | Description |
|-------|-------------|
| `admin` | Admin login credentials and profile |
| `employee` | Employee details (name, role, salary, photo) |
| `slots` | Mall slots (floor, size, rent, availability status) |
| `shop_owner` | Shop owner registration and login |
| `shops` | Shop details linked to slots and owners |
| `offer` | Discount offers created by shop owners |
| `application` | Shop slot applications from shop owners |
| `customer` | Customer registration details |
| `feedback` | Customer feedback with star ratings |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [MySQL](https://dev.mysql.com/downloads/) (v8 or higher)
- [Git](https://git-scm.com/)

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/mallsphere.git
cd mallsphere
```

### Step 2: Setup Database

1. Open MySQL Workbench
2. Create the database:
```sql
CREATE DATABASE mallsphere;
USE mallsphere;
```
3. Import the SQL file (if provided) or run the schema manually.
4. Insert default admin:
```sql
INSERT INTO admin (admin_name, admin_email, admin_phone, admin_password)
VALUES ('Super Admin', 'admin@gmail.com', '9999999999', 'admin123');
```

### Step 3: Setup Backend

```bash
cd mallbackened
npm install
```

Create a `.env` file in the `mallbackened` folder:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=mallsphere
JWT_SECRET=mallsphere_super_secret_key
JWT_EXPIRES_IN=7d
```

Start the backend:

```bash
npm run dev
```

Backend will run on: `http://localhost:5000`

### Step 4: Setup Frontend

```bash
cd mallsphere
npm install
npm start
```

Frontend will run on: `http://localhost:3000`

### Step 5: Open in Browser

Visit `http://localhost:3000` to see the public home page.

**Default Login Credentials:**
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@gmail.com | admin123 |
| Shop Owner | Register first | Your password |
| Customer | Register first | No password (email only) |

---

## 🔗 API Endpoints

### Authentication
```
POST   /api/auth/admin/login              Admin login
POST   /api/auth/shopowner/register       Shop owner registration
POST   /api/auth/shopowner/login          Shop owner login
POST   /api/auth/customer/register        Customer registration
POST   /api/auth/customer/login           Customer login
GET    /api/auth/admin/profile            Get admin profile
PUT    /api/auth/admin/profile            Update admin profile
POST   /api/auth/admin/upload-photo       Upload admin photo
GET    /api/auth/shopowner/profile        Get shop owner profile
PUT    /api/auth/shopowner/profile        Update shop owner profile
PUT    /api/auth/shopowner/change-password Change password
```

### Resources
```
GET/POST/PUT/DELETE  /api/employees        Employee management (Admin)
GET/POST/PUT/DELETE  /api/slots            Slot management (Admin)
GET/POST/PUT/DELETE  /api/shops            Shop management (Admin)
GET                  /api/shops/public     Public shops (no auth)
GET                  /api/shops/myshop     Shop owner's shop
GET                  /api/shops/owners     Approved applicant owners
GET/POST/PUT/DELETE  /api/offers           Offer management
GET                  /api/offers/all       All offers (Admin)
GET                  /api/offers/my        Shop owner's offers
GET/POST/PUT         /api/applications     Application management
GET                  /api/applications/my  Shop owner's applications
GET/POST/DELETE      /api/feedback         Feedback management
GET                  /api/feedback/my      Customer's feedback
GET/PUT/DELETE       /api/customers        Customer management
GET/PUT              /api/customers/me     Customer profile
```

---

## 🎨 Color Palette

| Role | Primary Color | Usage |
|------|--------------|-------|
| **Admin** | `#16425b` (Dark Teal) | Sidebar, buttons, headers |
| **Admin** | `#d9dcd6` (Light Grey) | Background accents |
| **Shop Owner** | `#16425b` (Dark Teal) | Navbar, buttons |
| **Customer** | `#16425b` (Dark Teal) | Navbar, buttons, accents |
| **Public/Login** | `#16425b` (Dark Teal) | Overlay, buttons |

---

## 🔒 Security Features

- **JWT Authentication** — All protected routes require a valid Bearer token
- **Role-Based Access Control** — Admin, Shop Owner, Customer routes are strictly separated
- **Password Hashing** — bcryptjs for secure password storage
- **Token Expiry** — JWT tokens expire after 7 days
- **File Validation** — Only JPG/PNG for images, PDF/JPG/PNG for documents

---

## 👩‍💻 Contributors

| Name | Role |
|------|------|
| **Kajal** | Full Stack Developer |

---

## 📄 License

This project is developed as an academic project for MCA program.

---

> Built with ❤️ using React.js, Node.js, Express.js, and MySQL
