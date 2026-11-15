# SS Technology
### Industrial Equipment Website & Admin Content Management System

**Engineering Excellence. Quality Equipment. Trusted Solutions.**

A production-oriented corporate website and admin CMS for **SS Technology**, a supplier of industrial equipment, electrical laboratory systems, electrician training equipment, and fitter workshop solutions for technical institutions and industries across India.

The platform provides a professional digital presence for the company and a centralized administration system to manage products, categories, certifications, company information, and customer enquiries without requiring direct code changes.

---

## Table of Contents

1. [Project Overview](#-project-overview)
2. [Key Features](#-key-features)
3. [Technology Stack](#-technology-stack)
4. [System Architecture](#-system-architecture)
5. [How the Application Works](#-how-the-application-works)
6. [Database Architecture](#-database-architecture)
7. [Authentication and Security](#-authentication-and-security)
8. [Product Management Workflow](#-product-management-workflow)
9. [Installation and Setup](#-installation-and-setup)
10. [Supabase Configuration](#-supabase-configuration)
11. [Admin Account Setup](#-admin-account-setup)
12. [Running the Project](#-running-the-project)
13. [Production Build and Deployment](#-production-build-and-deployment)
14. [Project Structure](#-project-structure)
15. [Troubleshooting](#-troubleshooting)
16. [Future Enhancements](#-future-enhancements)

---

## 1. Project Overview

SS Technology is designed to simplify how industrial and educational laboratory equipment is presented, discovered, and managed online.

The platform consists of two major parts:

**1. Public Corporate Website**

A responsive website where visitors can explore the company, browse equipment, view product specifications, access certifications, and submit quotation enquiries.

**2. Admin Content Management System**

A secure dashboard that allows authorized administrators to manage website content, upload product images, publish equipment, maintain certifications, update company information, and respond to customer enquiries.

### Product Domains

| Category | Equipment Examples |
|---|---|
| Electrician Lab Equipment | Wiring boards, electrician training kits, multimeters, clamp meters, safety panels |
| Electrical Lab Equipment | Three-phase induction motors, transformers, relay protection trainers, measuring instruments |
| Fitter Workshop Equipment | Bench vices, drill presses, hacksaws, measuring tools, workshop equipment |

### Business Model

The website follows a **quotation-based enquiry model**, rather than a conventional e-commerce checkout system.

Customers can:
- Browse available equipment.
- Explore technical specifications.
- Request product quotations.
- Submit custom enquiries.
- Contact the company through WhatsApp or available contact channels.

No online payment or shopping cart is required.

---

## 2. Key Features

### A. Public Corporate Website

**Home Page**
- Professional industrial-themed landing page.
- Company introduction and value proposition.
- Hero section with prominent enquiry actions.
- Product category highlights.
- Featured equipment.
- Company credibility and trust sections.
- Contact and quotation call-to-action sections.

**About Us**
- Company introduction and background.
- Mission and vision.
- Business capabilities.
- Leadership or owner profile.
- Company contact information.

**Products Catalogue**
- Dynamic product listing.
- Instant product search.
- Category and subcategory filters.
- A–Z and newest-first sorting.
- Grid and list display options.
- Product detail pages.
- Responsive product cards.

**Product Details**
- Multiple product photographs.
- Product descriptions.
- Technical specification tables.
- Features and safety information.
- Related products.
- Direct quotation enquiry.

**Certifications**
- Certificate gallery.
- Image preview and zoom.
- Certificate information.
- Registration details and validity dates where applicable.

**Contact**
- Contact form with validation.
- Phone and email information.
- WhatsApp enquiry option.
- Interactive location map.
- Spam-resistant form submission.

> **Important:** DGT/NCVT, GeM, ISO 9001:2015, MSME, and other credentials should only be displayed when the corresponding registration, certification, or authorization has been verified. The website must not imply an accreditation that the company does not hold.

### B. Admin CMS Dashboard

The CMS provides centralized website management through an authorized administrator account.

| Module | Functionality |
|---|---|
| Dashboard | Overview of products, enquiries, and website content |
| Products | Add, edit, publish, unpublish, feature, and delete products |
| Categories | Create, update, and manage product categories |
| Certifications | Upload, edit, and control certificate visibility |
| Company Profile | Update company details and leadership information |
| Enquiries | View, search, filter, and update enquiry statuses |
| Settings | Check application configuration and database connectivity |

**Quick Product Publishing**

The product creation process is designed to be simple:

1. Enter the product name.
2. Select a category.
3. Add a description.
4. Upload product photographs.
5. Enter technical specifications.
6. Choose publishing and featured status.
7. Click **Publish Product**.

Product URL slugs can be generated automatically from product names.

---

## 3. Technology Stack

The application uses a modern frontend stack with Supabase providing backend services.

| Technology | Purpose |
|---|---|
| React 18 | Component-based frontend development |
| Vite | Development server and production build tool |
| React Router DOM 7 | Client-side routing and navigation |
| Tailwind CSS | Responsive styling and design system |
| Lucide React | Consistent interface icons |
| Framer Motion | Animations and interactive transitions |
| Sonner | Toast notifications |
| React Hook Form | Form state management |
| Zod | Input validation and schema validation |
| Supabase | Backend-as-a-Service |
| PostgreSQL | Relational database |
| Supabase Auth | User authentication |
| Supabase Storage | Product and certificate image storage |
| Row Level Security | Database-level access control |
| Vercel | Frontend hosting and deployment |

### Why These Technologies?

**React 18**

React is responsible for building the user interface using reusable components.

For example, product cards, navigation bars, forms, modals, and admin tables can be maintained independently and reused across pages.

**Vite**

Vite provides a fast development environment and optimized production builds.

It handles:
- Local development.
- Hot Module Replacement (HMR).
- Asset processing.
- Production bundling.

**React Router DOM**

React Router manages navigation without requiring a complete page reload.

It handles routes such as:

- `/`
- `/about`
- `/products`
- `/products/:slug`
- `/certifications`
- `/contact`
- `/admin/login`
- `/admin/dashboard`

**Tailwind CSS**

Tailwind CSS provides utility-based styling for responsive layouts, spacing, typography, colors, and interactive states.

**Framer Motion**

Framer Motion is used for smooth animations, transitions, hover effects, and interface interactions.

**React Hook Form and Zod**

React Hook Form manages form values and submission, while Zod validates user input against defined schemas.

**Supabase**

Supabase provides the backend infrastructure without requiring a separately maintained Express server for the application's core data operations.

It provides:
- PostgreSQL database.
- Authentication.
- Image and file storage.
- Database access APIs.
- Row Level Security.
- Authorization policies.

**Vercel**

Vercel hosts the production frontend and provides deployment integration with GitHub.

---

## 4. System Architecture

The application follows a frontend-to-backend-service architecture.

```mermaid
flowchart TD
    A[Website Visitor / Admin] --> B[React + Vite Frontend]
    B --> C[React Router]
    C --> D[Public Website Pages]
    C --> E[Admin CMS Pages]

    D --> F[Supabase Client]
    E --> F

    F --> G[Supabase Authentication]
    F --> H[Supabase PostgreSQL]
    F --> I[Supabase Storage]

    H --> J[Row Level Security Policies]
    G --> J
    I --> K[Storage Access Policies]

    H --> L[Products / Categories / Enquiries]
    I --> M[Product / Certificate / Company Images]

    B --> N[Vercel Hosting]
```

### Architecture Explanation

**Frontend Layer**

The React application renders the public website and administration dashboard.

**Routing Layer**

React Router determines which page or component should be displayed based on the current URL.

**Supabase Client Layer**

The frontend uses the Supabase JavaScript client to communicate with the backend services.

**Authentication Layer**

Supabase Auth verifies administrator credentials and manages authenticated sessions.

**Database Layer**

PostgreSQL stores structured application information such as products, categories, company details, certifications, and enquiries.

**Storage Layer**

Supabase Storage stores uploaded photographs and other media files.

**Security Layer**

Row Level Security policies control which users can read, insert, update, or delete database records.

**Deployment Layer**

Vercel serves the production frontend and handles application routing through the configured deployment rules.

---

## 5. How the Application Works

### A. Public Website Data Flow

When a visitor opens the website:

1. Vercel serves the built React application.
2. React Router loads the requested page.
3. The page initializes the required components.
4. The Supabase client requests the relevant information.
5. Supabase checks the database policies.
6. PostgreSQL returns the permitted records.
7. React displays the retrieved content.

For example, when a visitor opens the products page:

```text
Visitor opens /products
        |
        v
React Router loads Products Page
        |
        v
Supabase requests published products
        |
        v
PostgreSQL checks RLS policies
        |
        v
Published product records returned
        |
        v
React displays product catalogue
```

### B. Admin Data Flow

When an administrator signs in:

1. The administrator enters their email and password.
2. Supabase Auth verifies the credentials.
3. The application retrieves the authenticated user's profile and role.
4. The application checks whether the user has administrator access.
5. Supabase RLS policies independently enforce the permissions.
6. Authorized dashboard modules become available.

The frontend check improves the user experience, but database-level RLS is the actual security boundary.

### C. Product Image Upload Flow

When an administrator uploads a product photograph:

1. The administrator selects an image.
2. The frontend validates the file.
3. The image is uploaded to the appropriate Supabase Storage bucket.
4. Supabase returns the stored file path.
5. The application saves the image reference in the `product_images` table.
6. The product page retrieves the image reference and displays the photograph.

This keeps image files separate from structured product information.

### D. Customer Enquiry Flow

When a visitor submits a quotation request:

1. The visitor opens a product or contact enquiry form.
2. The visitor enters their contact information and message.
3. The frontend validates the submitted information.
4. The enquiry is inserted into the `enquiries` table.
5. The administrator can view the enquiry in the CMS.
6. The administrator updates its status to New, Contacted, or Resolved.

---

## 6. Database Architecture

The application uses **PostgreSQL through Supabase** as its primary relational database.

The database stores structured information in separate tables to keep the application organized and maintain relationships between records.

### Database Tables

| Table | Responsibility |
|---|---|
| `profiles` | User profile and administrator role |
| `categories` | Product categories and subcategories |
| `products` | Product information and publishing status |
| `product_images` | Product photographs and image ordering |
| `certifications` | Certificate records and visibility |
| `company_profile` | Company and leadership information |
| `enquiries` | Customer quotation requests |

### Table Relationships

```mermaid
erDiagram
    profiles ||--o{ products : manages
    categories ||--o{ products : contains
    products ||--o{ product_images : has
    profiles ||--o{ certifications : manages
    profiles ||--o{ enquiries : manages

    profiles {
        uuid id PK
        text email
        text role
    }

    categories {
        uuid id PK
        text name
        text slug
    }

    products {
        uuid id PK
        uuid category_id FK
        text name
        text slug
        text description
        boolean is_published
        boolean is_featured
    }

    product_images {
        uuid id PK
        uuid product_id FK
        text image_url
        boolean is_primary
        integer display_order
    }

    certifications {
        uuid id PK
        text title
        text certificate_number
        text image_url
        boolean is_visible
    }

    company_profile {
        uuid id PK
        text company_name
        text owner_name
        text email
        text phone
    }

    enquiries {
        uuid id PK
        text customer_name
        text email
        text message
        text status
    }
```

The diagram represents the intended relationships and key fields. The actual migration file is the source of truth for the implemented schema.

### Supabase Storage Buckets

| Bucket | Stored Content |
|---|---|
| `products` | Product photographs |
| `certifications` | Certificate images and documents |
| `company-assets` | Company logo, leadership photographs, and other company media |

### Why Separate Tables?

Using separate relational tables provides several advantages:

- Better organization of business information.
- Reduced duplication.
- Easier product and category management.
- Support for multiple images per product.
- Easier filtering and searching.
- More maintainable database queries.
- Better access control through RLS.

---

## 7. Authentication and Security

Security is an important part of the administration system.

The website uses Supabase Authentication and PostgreSQL Row Level Security.

### Authentication

Supabase Auth handles:
- Email and password login.
- User identity verification.
- Authentication sessions.
- Sign-out functionality.

Public visitors do not receive access to the administration dashboard.

### Role-Based Access Control

The `profiles` table stores the application role.

Example:

| User | Role |
|---|---|
| Authorized administrator | `admin` |
| Regular authenticated user | `user` |

Only users with the appropriate administrator role should be permitted to manage CMS content.

### Row Level Security (RLS)

RLS policies enforce permissions at the database level.

The intended access model is:

| Operation | Public Visitor | Administrator |
|---|---|---|
| Read published products | Allowed | Allowed |
| Read unpublished products | Not allowed | Allowed |
| Read visible certifications | Allowed | Allowed |
| Manage products | Not allowed | Allowed |
| Manage categories | Not allowed | Allowed |
| Manage certifications | Not allowed | Allowed |
| Submit enquiries | Allowed | Allowed |
| Read all enquiries | Not allowed | Allowed |
| Update company profile | Not allowed | Allowed |

The actual permissions must be implemented and tested in the Supabase migration and storage policies.

### Important Security Practices

- Never expose the Supabase `service_role` or secret API key in frontend code.
- Use only the Supabase publishable key or legacy anon key in the browser.
- Enforce administrator permissions using RLS policies.
- Validate form data on the frontend and enforce appropriate database constraints.
- Restrict storage uploads to authorized administrators.
- Validate file types and file sizes.
- Do not rely only on hiding admin buttons or routes.
- Keep environment variables out of Git commits.

---

## 8. Product Management Workflow

The admin CMS is designed to make product management simple and efficient.

### Create a Product

```text
Admin Login
    |
    v
Admin Dashboard
    |
    v
Products Management
    |
    v
Add New Product
    |
    v
Enter Product Information
    |
    v
Upload Product Images
    |
    v
Add Technical Specifications
    |
    v
Select Category
    |
    v
Publish Product
    |
    v
Save Product to Supabase
    |
    v
Product Appears on Public Website
```

### Product Publishing States

**Draft:** Product information is saved but not displayed publicly.

**Published:** Product is available in the public catalogue, subject to its visibility and category rules.

**Featured:** Product is additionally eligible to appear in featured product sections.

### Product Editing

Administrators can:
- Update product names.
- Modify descriptions.
- Change categories.
- Add or remove images.
- Update technical specifications.
- Change publishing status.
- Mark products as featured.
- Delete products safely.

### Category Management

Categories organize equipment into logical groups.

For example:

```text
Electrical Equipment
    |
    |-- Electrician Lab Equipment
    |-- Electrical Lab Equipment
    |
Fitter Workshop Equipment
    |
    |-- Workshop Tools
    |-- Measuring Instruments
```

Before deleting a category, the application should check for associated products and prevent accidental orphaned records.

---

## 9. Installation and Setup

### Prerequisites

Install the following before starting:

- Node.js (LTS version recommended).
- npm.
- Git.
- A Supabase account.
- A Vercel account for production deployment.

Verify your installation:

```bash
node -v
npm -v
git --version
```

### Step 1: Open the Project

```bash
cd c:\ss-technology
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs the dependencies specified in `package.json`.

### Step 3: Configure Environment Variables

Create a `.env` file in the project root.

Copy the required values from your Supabase project settings:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-publishable-or-anon-key
```

The frontend should read these values through the Vite environment variable interface.

Example:

```javascript
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
```

> The publishable or anon key is intended for browser use when the database and storage permissions are correctly configured. Never use a secret or service-role key here.

---

## 10. Supabase Configuration

### Step 1: Create or Open Your Supabase Project

Visit:

https://supabase.com/dashboard

Open your existing project or create a new one.

### Step 2: Obtain Project Credentials

Navigate to the project's API settings.

Copy:
- Project URL.
- Publishable key or legacy anon key.

Add them to your `.env` file.

### Step 3: Run the Database Migration

Open:

**Supabase Dashboard → SQL Editor**

Locate the migration file:

```text
supabase/migrations/20261115_init_schema.sql
```

Open the file and copy its SQL contents into the SQL Editor.

Review the SQL and execute it.

The migration is intended to create:
- Application tables.
- Relationships and constraints.
- Storage buckets.
- RLS policies.
- Initial database records, if included in the migration.

**Important:** Review all initial seed records before using them publicly. Replace demonstration data with verified SS Technology information.

### Step 4: Configure Storage Policies

Verify that:
- Public visitors can access only publicly intended files.
- Authorized administrators can upload files.
- Only authorized administrators can replace or delete protected content.
- File size and MIME type restrictions are configured where supported.

### Step 5: Verify Database Setup

Open the Supabase Table Editor and confirm that the expected tables exist.

Test the application using both a public session and an administrator session.

---

## 11. Admin Account Setup

The CMS does not require public administrator registration.

The first administrator should be created manually through Supabase.

### Step 1: Create the Authentication User

Navigate to:

**Supabase Dashboard → Authentication → Users → Add User → Create User**

Enter the administrator's email address and a strong password.

### Step 2: Copy the User UUID

After creating the account, copy its UUID from the Authentication Users list.

### Step 3: Assign the Administrator Role

Use the SQL Editor to grant the role.

Example, assuming the migration defines `profiles(id, email, role)`:

```sql
INSERT INTO public.profiles (id, email, role)
VALUES (
  'YOUR_AUTH_USER_UUID',
  'admin@example.com',
  'admin'
)
ON CONFLICT (id)
DO UPDATE SET
  email = EXCLUDED.email,
  role = 'admin';
```

Replace the example email and UUID with the actual values.

Make sure the UUID belongs to the intended authentication user.

### Step 4: Test Administrator Login

Open:

```text
http://localhost:5173/admin/login
```

Enter the credentials created in Supabase.

After successful authentication, the application should verify the administrator's role before allowing access to protected CMS pages.

---

## 12. Running the Project

### Development Server

Start the local development server:

```bash
npm run dev
```

Vite will start the application.

**Public Website:**

http://localhost:5173/

**Admin Login:**

http://localhost:5173/admin/login

### Available Scripts

| Command | Purpose |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Generate production build |
| `npm run preview` | Preview production build locally |

The available scripts depend on the project's `package.json`.

---

## 13. Production Build and Deployment

The project is designed for deployment on Vercel.

### Step 1: Test the Production Build

Run:

```bash
npm run build
```

This generates an optimized production build, typically inside the `dist` directory.

### Step 2: Connect GitHub

Push the project to your GitHub repository.

```bash
git add .
git commit -m "Prepare SS Technology website for deployment"
git push origin main
```

### Step 3: Import into Vercel

1. Open https://vercel.com/
2. Import the GitHub repository.
3. Select the Vite framework preset if it is not detected automatically.
4. Confirm the build command:

```bash
npm run build
```

5. Confirm the output directory:

```text
dist
```

### Step 4: Add Environment Variables

In:

**Vercel → Project → Settings → Environment Variables**

Add:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

Add them for the required deployment environments.

### Step 5: Configure Client-Side Routing

The project should contain a `vercel.json` file similar to:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

This allows React Router routes to work when visitors directly open URLs such as `/products` or `/admin/login`.

### Step 6: Deploy

Deploy the project through Vercel.

After adding or changing environment variables, trigger a new deployment so the updated values are included in the frontend build.

### Deployment Architecture

```text
GitHub Repository
       |
       v
Vercel Build System
       |
       v
Vite Production Build
       |
       v
React Application
       |
       v
Live Website
       |
       v
Supabase Backend Services
```

---

## 14. Project Structure

A typical project structure:

```text
ss-technology/
│
├── public/
│   ├── images/
│   ├── logo/
│   └── assets/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── products/
│   │   └── ui/
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Certifications.jsx
│   │   └── Contact.jsx
│   │
│   ├── admin/
│   │   ├── pages/
│   │   ├── components/
│   │   └── layouts/
│   │
│   ├── services/
│   │   ├── productService.js
│   │   ├── categoryService.js
│   │   ├── enquiryService.js
│   │   └── certificationService.js
│   │
│   ├── lib/
│   │   └── supabase.js
│   │
│   ├── hooks/
│   ├── context/
│   ├── utils/
│   ├── routes/
│   ├── App.jsx
│   └── main.jsx
│
├── supabase/
│   └── migrations/
│       └── 20261115_init_schema.sql
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── vercel.json
```

The structure is illustrative. Actual folder and file names may differ depending on the implementation.

### Folder Responsibilities

- `components/`: Reusable interface components.
- `pages/`: Public website pages.
- `admin/`: Administration dashboard and management modules.
- `services/`: Reusable database operations and business logic.
- `lib/`: Shared configuration, including the Supabase client.
- `hooks/`: Reusable React hooks.
- `context/`: Shared application state.
- `utils/`: Helper functions and utilities.
- `routes/`: Application route definitions.
- `supabase/migrations/`: Database schema and policy migrations.
- `public/`: Static assets served directly by Vite.

---

## 15. Troubleshooting

### Supabase Connection Error

Check:
- Project URL is correct.
- Publishable or anon key is correct.
- Environment variable names match the code.
- Vercel environment variables are configured.
- The application has been restarted or redeployed after environment changes.

### Forbidden or Unauthorized API Request

Check:
- The correct browser-safe API key is being used.
- RLS policies are configured correctly.
- The authenticated user has the correct role.
- Storage policies permit the requested operation.

Never solve this by exposing a service-role or secret key in the frontend.

### Admin Login Works but Dashboard Is Blocked

Check:
- The Auth user exists.
- The profile record uses the correct Auth UUID.
- The profile role is set to `admin`.
- The application retrieves and verifies the profile correctly.
- RLS policies permit the administrator's required database operations.

### Product Images Are Not Loading

Check:
- The correct storage bucket exists.
- The uploaded file path is correct.
- Storage access policies allow the intended operation.
- The application uses the correct public URL or authorized access URL.

### Page Shows 404 After Refresh

Check the Vercel rewrite configuration.

React Router applications need a fallback to `index.html` for client-side routes.

### Build Fails on Vercel

Run locally:

```bash
npm install
npm run build
```

Resolve the reported dependency, import, environment, or compilation errors before deploying again.

---

## 16. Future Enhancements

Possible future improvements include:

- Advanced product comparison.
- PDF quotation generation.
- Automated enquiry email notifications.
- Product enquiry analytics.
- Bulk product import through CSV.
- SEO metadata management.
- Product availability indicators.
- Multiple administrator roles and permissions.
- Activity logs for CMS changes.
- Advanced catalogue reporting.
- Improved image optimization and delivery.

These are potential enhancements and are not necessarily part of the current implementation.

---

## Project Highlights

| Area | Implementation |
|---|---|
| Frontend | React 18 + Vite |
| UI Framework | Tailwind CSS |
| Routing | React Router DOM |
| Animations | Framer Motion |
| Backend Services | Supabase |
| Database | PostgreSQL |
| Authentication | Supabase Auth |
| Authorization | Row Level Security |
| File Storage | Supabase Storage |
| Hosting | Vercel |
| Business Model | Quotation-based enquiries |

---

## License

This project is developed for **SS Technology**.

All company branding, business information, photographs, product content, and certification materials should be used only with appropriate authorization.

---

**SS Technology — Engineering Excellence. Quality Equipment. Trusted Solutions.**
