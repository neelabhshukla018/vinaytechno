# SS Technology — Industrial Equipment Website & Admin CMS

> **"Engineering Excellence. Quality Equipment. Trusted Solutions."**

Production-ready corporate website and administration content management system (CMS) for **SS Technology**, a specialized industrial and educational laboratory equipment supplier catering to ITIs, polytechnics, engineering colleges, and government technical education initiatives across India.

---

## 🌟 Key Features

### 🏢 Public Corporate Website
- **Branded Design System**: Custom SS monogram logo, clean light theme, Manrope headings, Inter typography, and precision industrial accents.
- **Hero & Trust Sections**: High-impact editorial split hero with DGT/NCVT, GeM, and ISO 9001:2015 credentials.
- **Product Domains**:
  - **Electrician Lab Equipment**: Wiring boards, training kits, True-RMS multimeters, safety panels.
  - **Electrical Lab Equipment**: 3-Phase induction motors, transformers, relay protection trainers.
  - **Fitter Workshop Equipment**: Heavy-duty bench vices, motorized pillar drill presses, hacksaws.
- **Dynamic Catalogue**: Instant search, category filters, subcategory tags, A-Z / Newest sorting, and grid/list views.
- **Individual Product Pages**: Multi-angle image galleries, technical specification tables, safety features list, and related equipment.
- **No-Checkout Quotation Model**: Instant quotation modal pre-filled with the selected equipment and WhatsApp direct enquiry.
- **Wall of Certifications**: Interactive zoomable lightbox gallery showcasing verified ISO, MSME, and GeM accreditations.
- **About Us & Leadership**: Factual company history, mission, vision, and dynamic owner/director profile.
- **Contact & Location**: Interactive Google Maps, phone, email, and anti-spam contact form.

### 🛡️ Admin CMS Panel
- **Under 2-Minute Product Addition**:
  1. Enter name & select category (automatic URL slug generated)
  2. Upload photographs via drag-and-drop or direct URLs
  3. Enter description & add specification rows
  4. Click **Publish Product**
- **Complete Product CRUD**: Live editing, draft/published toggle, featured toggle, and safe delete.
- **Category Management**: Create, edit, and delete categories with dependency checks preventing orphan products.
- **Certification Management**: Upload compliance records, update registration numbers, validity dates, and toggle visibility.
- **Company Profile Editor**: Instant live updates for owner name, designation, biography, photograph, phone, email, and address.
- **Quotation Inquiries Table**: Filter by status (*New*, *Contacted*, *Resolved*), search inquiries, view full message details, and reply directly.
- **Settings & Supabase Diagnostic**: Connection verification tool, database table status, and SQL migration runner instructions.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, React Router DOM 7
- **Styling & UI**: Tailwind CSS, Lucide React, Framer Motion, Sonner
- **Backend & Database**: Supabase (PostgreSQL, Row Level Security, Storage Buckets, Auth)
- **Forms & Validation**: React Hook Form, Zod
- **Deployment**: Vercel-ready with `vercel.json` rewrites

---

## 🚀 Getting Started

### 1. Installation

```bash
# Clone or navigate to the project directory
cd c:\ss-technology

# Install dependencies
npm install
```

### 2. Configure Supabase Credentials

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Open `.env` and fill in your existing Supabase project credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

> **Security Note**: Never expose or use the Supabase `service_role` secret key in the frontend. Use only the `anon` or publishable API key.

### 3. Run Database Migrations in Supabase

1. Open your [Supabase Dashboard](https://supabase.com/dashboard).
2. Navigate to **SQL Editor**.
3. Open and copy the SQL script from:
   `supabase/migrations/20261115_init_schema.sql`
4. Paste into the Supabase SQL Editor and click **Run**.
5. This automatically provisions:
   - Tables: `profiles`, `categories`, `products`, `product_images`, `certifications`, `company_profile`, `enquiries`
   - Storage Buckets: `products`, `certifications`, `company-assets`
   - Row Level Security (RLS) policies protecting data and storage
   - Initial seed data matching SS Technology trade standards

### 4. Create Your Initial Admin User

1. In Supabase Dashboard, go to **Authentication -> Users** and click **Add user -> Create user**.
2. Enter your email (e.g. `admin@sstechlab.com`) and a strong password.
3. In SQL Editor, grant admin role to that user:
   ```sql
   INSERT INTO public.profiles (id, email, role)
   VALUES ('<USER_UUID_FROM_AUTH_USERS>', 'admin@sstechlab.com', 'admin')
   ON CONFLICT (id) DO UPDATE SET role = 'admin';
   ```

### 5. Launch Development Server

```bash
npm run dev
```

Visit:
- **Public Website**: `http://localhost:5173/`
- **Admin CMS**: `http://localhost:5173/admin/login`

---

## 📦 Production Build & Vercel Deployment

```bash
# Run production build
npm run build
```

To deploy to Vercel:
1. Connect your GitHub repository to [Vercel](https://vercel.com).
2. Set the Environment Variables in Vercel Project Settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Click **Deploy**. Vercel will build with Vite and handle client-side routing via `vercel.json`.
