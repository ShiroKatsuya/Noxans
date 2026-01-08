# Top-up Game (Unipin Clone)

A Next.js web application for game top-ups with Google Authentication, simulated checkout, and admin dashboard.

## Features
- **Product Catalog**: Browse games like Mobile Legends, Free Fire, etc.
- **Authentication**: Google Login required (NextAuth).
- **Checkout**: Simulate purchases with Email Confirmation (Nodemailer).
- **Admin**: View Order history.

## Tech Stack
-   Next.js 14 (App Router)
-   TailwindCSS
-   SQLite + Prisma
-   NextAuth.js
-   Nodemailer

## Setup Instructions

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Setup**
    Rename `.env.example` to `.env` and fill in the details.
    -   For Google Auth: Create credentials in Google Cloud Console.
    -   For Email: Use Ethereal.email for testing or a real SMTP.

3.  **Database Setup**
    Initialize the database and run the seed script:
    ```bash
    npx prisma migrate dev --name init
    npx tsx prisma/seed.ts
    ```

4.  **Run Development Server**
    ```bash
    npm run dev
    ```
    Visit http://localhost:3000

## Admin Panel
Access the secret admin panel at:
http://localhost:3000/admin/orders

## Unit Testing
A simple unit test is included in `__tests__`.
To run it, install Jest first:
```bash
npm install -D jest @types/jest ts-jest
```
Then run:
```bash
npm test
```
