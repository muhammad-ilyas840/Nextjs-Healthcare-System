# Next.js Healthcare Management System (TypeScript)

A full-stack Healthcare Management System built with **Next.js, TypeScript, MongoDB, and Stripe**. The application provides separate experiences for patients and doctors, allowing patients to find doctors, book appointments, and make payments while doctors manage appointments and track their activity.

## 🔗 Live Demo & Links

- **Live Application:** [Next.js Healthcare Management System](https://nextjs-healthcare-system-ts.vercel.app)
- **GitHub Repository:** [Nextjs-Healthcare-System](https://github.com/muhammad-ilyas840/Nextjs-Healthcare-System)
- **GitHub Profile:** [muhammad-ilyas840](https://github.com/muhammad-ilyas840)

## 🚀 Features

### Authentication & Authorization
- Patient and Doctor registration and login.
- JWT-based authentication using HttpOnly cookies.
- Role-based authorization for patients and doctors.
- Protected routes using Next.js Proxy (`proxy.ts`).
- Server-side authentication checks in API route handlers.

### Patient Features
- Patient dashboard.
- View available doctors and their profiles.
- Search doctors and browse paginated results.
- Book appointments with doctors.
- View appointment details and statuses.
- Make payments for completed appointments through Stripe.
- View payment records.

### Doctor Features
- Doctor dashboard.
- View and manage patient appointments.
- Update appointment statuses, including Pending, Confirmed, Completed, and Cancelled.
- View appointment statistics.
- Track pending and paid payments.
- View payment records.
- Update doctor profile information.

### Payment Integration
- Stripe Checkout integration.
- Secure payment processing.
- Stripe webhook signature verification.
- Payment records saved in MongoDB after successful payment.
- Payment validation to prevent duplicate payments.

## 🛠️ Tech Stack

**Frontend & Framework**
- Next.js
- TypeScript
- React
- Tailwind CSS

**Backend**
- Next.js App Router
- Route Handlers
- Node.js

**Database**
- MongoDB
- Mongoose

**Authentication**
- JSON Web Tokens (JWT)
- HttpOnly Cookies
- Role-Based Authorization

**Payment**
- Stripe Checkout
- Stripe Webhooks

**Tools & Deployment**
- Git
- GitHub
- Stripe CLI
- Vercel

## 📂 Project Structure

The project follows the Next.js App Router architecture.

- `app/` – Application pages, layouts, dashboards, and API routes.
- `app/api/` – Backend API route handlers.
- `models/` – Mongoose database models.
- `lib/` – Database connection and authentication helpers.
- `public/` – Static assets.
- `proxy.ts` – Route protection and request handling.
- `tsconfig.json` – TypeScript configuration.

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/muhammad-ilyas840/Nextjs-Healthcare-System.git
```

### 2. Navigate to the Project Directory

```bash
cd Nextjs-Healthcare-System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory and add the following variables:

```env
Mongo_Url=your_mongodb_connection_string
Jwt_secret=your_jwt_secret
Stripe_secret_key=your_stripe_secret_key
Stripe_Publishable_key=your_stripe_publishable_key
Stripe_webhook_secret=your_stripe_webhook_secret
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Replace the placeholder values with your own credentials.

**Important:** Never share your secret keys or commit `.env.local` to GitHub.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. TypeScript Type Checking

Run the following command to check for TypeScript errors:

```bash
npx tsc --noEmit
```

### 7. Production Build

```bash
npm run build
```

## 💳 Stripe Webhook Setup

For local webhook testing, install and configure the Stripe CLI.

Run the Stripe listener and forward events to the application's webhook endpoint:

```bash
stripe listen --events checkout.session.completed --forward-to localhost:3000/api/auth/stripe-webhook
```

Use the webhook signing secret provided by Stripe CLI as the value of `Stripe_webhook_secret` in your `.env.local` file.

For deployment, configure a separate webhook endpoint in your Stripe Dashboard:

```text
https://nextjs-healthcare-system-ts.vercel.app/api/auth/stripe-webhook
```

Add the production webhook signing secret to your Vercel environment variables.

## 🚀 Deployment

The application is deployed on **Vercel**.

Live URL: https://nextjs-healthcare-system-ts.vercel.app

The production application has been tested for:

- Patient

## 📸 Application Screenshots

### Home
![Home](screenshots/home.png)

### Patient Dashboard
![Patient Dashboard](screenshots/patientdashboard.png)

### Doctor Dashboard
![Doctor Dashboard](screenshots/doctordashboard.png.png)

### Doctors Listing
![Doctors Listing](screenshots/doctorslist.png)

### Payment
![Payment](screenshots/paymentrecord.png)

### Patient profile
![Patient profile](screenshots/patientprofile.png)

### Patient signup
![Patient signup](screenshots/patientsignup.png)

### Doctor signup
![Doctor signup](screenshots/doctorsignup.png)

### Patient appointment
![Patient appointment](screenshots/patientappointment.png)

### Concurrent Appointment Booking Protection

- Prevents multiple patients from booking the same doctor's appointment slot simultaneously.
- Uses MongoDB compound unique indexes on `Doctor` and `appointmentDate` to enforce booking uniqueness at the database level.
- Handles duplicate booking attempts using MongoDB duplicate-key errors (`11000`) and returns HTTP `409 Conflict`.
- Uses a partial unique index to allow cancelled appointment slots to become available for new bookings.
- Prevents race conditions that could otherwise result in duplicate appointments.

**Result:** Only one patient can successfully book a particular doctor's appointment slot, even when multiple booking requests arrive simultaneously.