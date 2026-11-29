# The Offbeat Himalayas

A modern, full-stack tourism and hospitality platform built with **Next.js, TypeScript, Prisma, and PostgreSQL**.

The Offbeat Himalayas provides a customer-facing travel and accommodation website along with a protected admin dashboard for managing accommodations, bookings, activities, galleries, promotional codes, and destination content.

## 🌐 Live Demo

**Testing / Staging Environment:**
https://virgin-destination.netlify.app/

> ⚠️ **Note:** The live deployment is currently hosted on Netlify for testing and demonstration purposes. It should not be considered the production environment.

## ✨ Features

* 🏨 Accommodation browsing and management
* 📅 Customer booking system
* 🎟️ Promotional codes and discounts
* 🥾 Activities and experiences
* 📸 Destination gallery
* ⭐ Customer testimonials
* 📄 Dynamic content management
* 🔐 Protected admin dashboard
* 👤 Admin authentication
* 📊 Booking and accommodation management
* 📱 Responsive design
* 🗄️ PostgreSQL database with Prisma ORM

## 🛠️ Tech Stack

| Category         | Technology                 |
| ---------------- | -------------------------- |
| Frontend         | Next.js, React, TypeScript |
| Styling          | Tailwind CSS               |
| Backend          | Next.js API Routes         |
| Authentication   | NextAuth.js                |
| Database         | PostgreSQL                 |
| ORM              | Prisma                     |
| Password Hashing | bcryptjs                   |
| Deployment       | Netlify                    |
| Package Manager  | npm                        |

## 🔗 Project Links

* **Live Demo:** https://virgin-destination.netlify.app/
* **GitHub Repository:** https://github.com/vdabral/virginDestination

---

## 🚀 Local Development

### Prerequisites

Make sure you have:

* Node.js 18+
* npm
* PostgreSQL
* Git

### Clone the repository

```bash
git clone https://github.com/vdabral/virginDestination.git
cd virginDestination
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@HOST:5432/DATABASE_NAME"

NEXTAUTH_SECRET="your-secure-random-secret"
NEXTAUTH_URL="http://localhost:3000"
```

### Setup Prisma

```bash
npx prisma generate
npx prisma migrate dev
```

### Seed the database

```bash
npx prisma db seed
```

> ⚠️ If the seed file contains development credentials, replace them before using the project in production.

### Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 🏗️ Project Structure

```text
virginDestination/
├── app/
│   ├── (public)/
│   │   ├── about/
│   │   ├── accommodations/
│   │   ├── activities/
│   │   ├── booking/
│   │   ├── contact/
│   │   ├── gallery/
│   │   └── page.tsx
│   │
│   ├── admin/
│   │   ├── login/
│   │   └── (protected)/
│   │       ├── accommodations/
│   │       ├── bookings/
│   │       ├── content/
│   │       └── dashboard/
│   │
│   └── api/
│       ├── auth/
│       └── public/
│           ├── accommodations/
│           ├── activities/
│           ├── bookings/
│           ├── gallery/
│           ├── pages/
│           └── promos/
│
├── components/
├── lib/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── public/
├── next.config.ts
├── package.json
└── tsconfig.json
```

## 🔐 Admin Dashboard

The application includes a protected admin dashboard for managing the platform.

Admin functionality includes:

* Dashboard
* Accommodation management
* Booking management
* Dynamic website content
* Authentication
* Logout

Admin routes are protected using NextAuth.js.

```text
/admin/login
/admin/dashboard
/admin/content
/admin/accommodations
/admin/bookings
```

---

## 📡 API

The application contains public API endpoints for:

```text
/api/public/accommodations
/api/public/activities
/api/public/bookings
/api/public/gallery
/api/public/pages/[slug]
/api/public/promos
```

These APIs connect the frontend with the PostgreSQL database through Prisma.

---

## 🗄️ Database

The application uses **PostgreSQL** with **Prisma ORM**.

Core entities include:

* Users
* Site Settings
* Navigation Links
* Pages
* Sections
* Accommodations
* Gallery Images
* Activities
* Attractions
* Testimonials
* Promo Codes
* Bookings

---

## 🚀 Deployment

The current testing deployment is hosted on **Netlify**.

### Live Testing URL

https://virgin-destination.netlify.app/

For a production deployment, configure the required environment variables in the hosting provider and connect the application to a production PostgreSQL database.

---

## ⚠️ Production Checklist

Before moving from testing to production:

* [ ] Replace development admin credentials
* [ ] Configure production PostgreSQL
* [ ] Set a secure `NEXTAUTH_SECRET`
* [ ] Configure production environment variables
* [ ] Enable HTTPS
* [ ] Add proper API validation
* [ ] Add rate limiting
* [ ] Review authentication and authorization
* [ ] Remove sensitive credentials from source code
* [ ] Configure production domain
* [ ] Configure error monitoring
* [ ] Add automated tests
* [ ] Verify booking and payment workflows

---

## 👨‍💻 Author

**Vaibhav Dabral**

* GitHub: https://github.com/vdabral

---

## ⭐ Project

If you find the project useful, consider giving the repository a ⭐.

**GitHub:**
https://github.com/vdabral/virginDestination

**Live Demo:**
https://virgin-destination.netlify.app/
