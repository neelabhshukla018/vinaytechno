-- ============================================================
-- SS TECHNOLOGY — SUPABASE DATABASE MIGRATION & RLS POLICIES
-- ============================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES TABLE (Admin Roles)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT,
    role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'editor')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Helper function to check if the current user is an admin without recursive RLS checks
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- 2. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    category_id UUID REFERENCES public.categories(id) ON DELETE RESTRICT,
    subcategory TEXT,
    short_description TEXT,
    description TEXT,
    specifications JSONB DEFAULT '[]'::jsonb,
    features JSONB DEFAULT '[]'::jsonb,
    main_image TEXT,
    is_featured BOOLEAN DEFAULT false,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. PRODUCT IMAGES TABLE
CREATE TABLE IF NOT EXISTS public.product_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    alt_text TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CERTIFICATIONS TABLE
CREATE TABLE IF NOT EXISTS public.certifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    issuing_organization TEXT NOT NULL,
    certificate_number TEXT,
    issue_date DATE,
    expiry_date DATE,
    image_url TEXT NOT NULL,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. COMPANY PROFILE TABLE
CREATE TABLE IF NOT EXISTS public.company_profile (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name TEXT NOT NULL DEFAULT 'SS Technology',
    description TEXT,
    address TEXT,
    email TEXT,
    phone TEXT,
    owner_name TEXT,
    owner_designation TEXT,
    owner_bio TEXT,
    owner_image TEXT,
    logo_url TEXT,
    mission TEXT,
    vision TEXT,
    social_links JSONB DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. ENQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    organization TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Resolved')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_status ON public.products(status);
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products(slug);
CREATE INDEX IF NOT EXISTS idx_product_images_product ON public.product_images(product_id);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries(status);
CREATE INDEX IF NOT EXISTS idx_certifications_published ON public.certifications(is_published);

-- Automatic updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER trg_categories_updated_at
BEFORE UPDATE ON public.categories
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE OR REPLACE TRIGGER trg_products_updated_at
BEFORE UPDATE ON public.products
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE OR REPLACE TRIGGER trg_certifications_updated_at
BEFORE UPDATE ON public.certifications
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE OR REPLACE TRIGGER trg_company_profile_updated_at
BEFORE UPDATE ON public.company_profile
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- PROFILES RLS
CREATE POLICY "Admins can view profiles" ON public.profiles
    FOR SELECT TO authenticated
    USING (public.is_admin() OR auth.uid() = id);

CREATE POLICY "Admins can update profiles" ON public.profiles
    FOR UPDATE TO authenticated
    USING (public.is_admin());

-- CATEGORIES RLS
CREATE POLICY "Public can view categories" ON public.categories
    FOR SELECT TO public
    USING (true);

CREATE POLICY "Admins can manage categories" ON public.categories
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- PRODUCTS RLS
CREATE POLICY "Public can view published products" ON public.products
    FOR SELECT TO public
    USING (status = 'published');

CREATE POLICY "Admins can view all products" ON public.products
    FOR SELECT TO authenticated
    USING (public.is_admin());

CREATE POLICY "Admins can insert products" ON public.products
    FOR INSERT TO authenticated
    WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update products" ON public.products
    FOR UPDATE TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete products" ON public.products
    FOR DELETE TO authenticated
    USING (public.is_admin());

-- PRODUCT IMAGES RLS
CREATE POLICY "Public can view images of published products" ON public.product_images
    FOR SELECT TO public
    USING (EXISTS (
        SELECT 1 FROM public.products p
        WHERE p.id = product_images.product_id AND p.status = 'published'
    ));

CREATE POLICY "Admins can manage product images" ON public.product_images
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- CERTIFICATIONS RLS
CREATE POLICY "Public can view published certificates" ON public.certifications
    FOR SELECT TO public
    USING (is_published = true);

CREATE POLICY "Admins can manage certifications" ON public.certifications
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- COMPANY PROFILE RLS
CREATE POLICY "Public can view company profile" ON public.company_profile
    FOR SELECT TO public
    USING (true);

CREATE POLICY "Admins can update company profile" ON public.company_profile
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ENQUIRIES RLS
CREATE POLICY "Anyone can submit an enquiry" ON public.enquiries
    FOR INSERT TO public
    WITH CHECK (true);

CREATE POLICY "Admins can view and manage enquiries" ON public.enquiries
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ============================================================
-- STORAGE BUCKET CREATION & POLICIES (Run in SQL Editor)
-- ============================================================

INSERT INTO storage.buckets (id, name, public)
VALUES 
    ('products', 'products', true),
    ('certifications', 'certifications', true),
    ('company-assets', 'company-assets', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Storage policies for products bucket
CREATE POLICY "Public can view products images"
ON storage.objects FOR SELECT TO public
USING (bucket_id = 'products');

CREATE POLICY "Admins can upload to products"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'products' AND public.is_admin());

CREATE POLICY "Admins can update products storage"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'products' AND public.is_admin());

CREATE POLICY "Admins can delete products storage"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'products' AND public.is_admin());

-- Storage policies for certifications bucket
CREATE POLICY "Public can view certifications files"
ON storage.objects FOR SELECT TO public
USING (bucket_id = 'certifications');

CREATE POLICY "Admins can upload to certifications"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'certifications' AND public.is_admin());

CREATE POLICY "Admins can update certifications storage"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'certifications' AND public.is_admin());

CREATE POLICY "Admins can delete certifications storage"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'certifications' AND public.is_admin());

-- Storage policies for company-assets bucket
CREATE POLICY "Public can view company assets"
ON storage.objects FOR SELECT TO public
USING (bucket_id = 'company-assets');

CREATE POLICY "Admins can manage company assets"
ON storage.objects FOR ALL TO authenticated
USING (bucket_id = 'company-assets' AND public.is_admin())
WITH CHECK (bucket_id = 'company-assets' AND public.is_admin());

-- ============================================================
-- INITIAL SEED DATA
-- ============================================================

-- Initial Company Profile
INSERT INTO public.company_profile (
    company_name,
    description,
    address,
    email,
    phone,
    owner_name,
    owner_designation,
    owner_bio,
    mission,
    vision
) VALUES (
    'SS Technology',
    'SS Technology is a premier supplier and procurement specialist for precision industrial equipment, electrician training systems, electrical laboratory machines, and fitter workshop tools. Serving ITIs, polytechnics, engineering colleges, and government technical education initiatives across India.',
    'RajaRam Market Shop No -02 Basement PrayagRaj Road Payagipur Sultanpur - 228001, India',
    'sst3052020@gmail.com',
    '+91-8707486915',
    'Director / Managing Head',
    'Founder & Technical Director',
    'Decades of industrial experience equipping technical institutions, skill training centers, and engineering workshops across India with high-precision testing apparatus and certified training solutions.',
    'To empower technicians, engineers, and educational institutions with durable, calibrated, industry-grade training and testing equipment.',
    'To be the most reliable, accredited laboratory equipment and technical training solutions partner in India.'
) ON CONFLICT DO NOTHING;

-- Initial Categories
INSERT INTO public.categories (id, name, slug, description, image_url) VALUES
('c1111111-1111-1111-1111-111111111111', 'Electrician Lab Equipment', 'electrician-lab-equipment', 'Comprehensive electrical trade kits, domestic & industrial wiring boards, calibration meters, and safety apparatus for electrician trade training.', 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80'),
('c2222222-2222-2222-2222-222222222222', 'Electrical Lab Equipment', 'electrical-lab-equipment', 'Heavy-duty industrial motors, multi-tap transformers, relay protection trainers, AC/DC drives, and precision power measurement setups.', 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80'),
('c3333333-3333-3333-3333-333333333333', 'Fitter Workshop Equipment', 'fitter-workshop-equipment', 'Heavy-duty bench vices, motorized pillar drill presses, hacksaw frames, micrometer calipers, and complete mechanical workshop toolsets.', 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80')
ON CONFLICT (slug) DO NOTHING;

-- Initial Products
INSERT INTO public.products (
    id, name, slug, category_id, subcategory, short_description, description, specifications, features, main_image, is_featured, status
) VALUES
(
    'a1111111-1111-1111-1111-111111111111',
    'Electrician Practical Training Board',
    'electrician-practical-training-board',
    'c1111111-1111-1111-1111-111111111111',
    'Wiring Boards',
    'Modular industrial trainer for domestic, commercial, and industrial electrical wiring experiments with integrated protection.',
    'The SS Technology Electrician Practical Training Board provides trainees with realistic, modular practice in electrical installations, circuit breaker testing, conduit wiring, staircase switching, and energy measurement. Designed in strict compliance with NCVT/DGT syllabus for ITI Electrician trade.',
    '[{"label": "Supply Voltage", "value": "230V AC ± 10%, 50Hz"}, {"label": "Panel Construction", "value": "High-grade epoxy powder coated CRCA sheet steel"}, {"label": "Components Included", "value": "MCB, ELCB/RCCB, Energy Meter, Two-way switches, Indicators, Buzzer"}, {"label": "Safety Standards", "value": "Shrouded 4mm safety banana sockets & thermal overload trip"}]'::jsonb,
    '["Modular clip-on component mounting", "Mimic diagram with test points", "High-durability shrouded terminals", "Conforms to standard electrician training guidelines"]'::jsonb,
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    true,
    'published'
),
(
    'a2222222-2222-2222-2222-222222222222',
    'Digital True-RMS Multimeter & Clamp Kit',
    'digital-true-rms-multimeter-clamp-kit',
    'c1111111-1111-1111-1111-111111111111',
    'Measuring Instruments',
    'High-accuracy laboratory True-RMS digital multimeter with auto-ranging clamp meter and rugged protective casing.',
    'Industrial grade handheld True-RMS multimeters with 6000-count backlit display, frequency measurement, capacitance, temperature probe, and non-contact voltage detection (NCV). Essential test instrument for technical training labs and industrial field testing.',
    '[{"label": "DC Voltage Range", "value": "600mV to 1000V ±(0.5%+3)"}, {"label": "AC Voltage Range", "value": "600mV to 750V True RMS ±(0.8%+3)"}, {"label": "Current Range", "value": "600uA to 10A (clamp up to 600A AC)"}, {"label": "Safety Category", "value": "CAT III 1000V / CAT IV 600V"}]'::jsonb,
    '["True-RMS accurate measurement for distorted waveforms", "Auto-ranging with fast response bargraph", "Built-in double insulation and ceramic fuse protection", "Supplied with test leads, thermocouple, and calibration report"]'::jsonb,
    'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80',
    true,
    'published'
),
(
    'a3333333-3333-3333-3333-333333333333',
    '3-Phase Squirrel Cage Induction Motor Test Bench',
    '3-phase-squirrel-cage-induction-motor-test-bench',
    'c2222222-2222-2222-2222-222222222222',
    'Industrial Electrical Machines',
    'Complete electrical machine testing setup with mechanical brake drum or eddy-current loading and digital metering.',
    'A turnkey laboratory machine setup comprising a 3-Phase 415V 2HP/3HP induction motor coupled to a dynamometer or mechanical friction brake drum. Facilitates no-load test, blocked rotor test, torque-slip characteristic study, and efficiency computation.',
    '[{"label": "Motor Rating", "value": "2 HP / 1.5 kW, 415V, 3-Phase, 50Hz, 1440 RPM"}, {"label": "Insulation Class", "value": "Class F with IP55 enclosure"}, {"label": "Instrumentation", "value": "Digital Voltmeter, Ammeter, Dual Wattmeters, Digital Tachometer"}, {"label": "Base Frame", "value": "Cast iron / Heavy MS channel base with vibration dampers"}]'::jsonb,
    '["Direct reading digital instrumentation with RS485 communication", "Sturdy vibration-damped coupling assembly", "Emergency stop push-button with no-volt protection", "Comprehensive laboratory manual included"]'::jsonb,
    'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80',
    true,
    'published'
),
(
    'a4444444-4444-4444-4444-444444444444',
    'Single Phase & Three Phase Transformer Lab Setup',
    'single-three-phase-transformer-lab-setup',
    'c2222222-2222-2222-2222-222222222222',
    'Transformers',
    'Precision multi-winding transformer test station for open-circuit, short-circuit, and Sumpner back-to-back testing.',
    'Enables in-depth study of transformer voltage regulation, magnetizing inrush current, copper and core loss separation, Scott-connection (3-phase to 2-phase), and efficiency profiling at variable power factors.',
    '[{"label": "Transformer Rating", "value": "1 kVA to 3 kVA, 230V / 115V or 415V / 230V"}, {"label": "Tappings", "value": "Primary 50%, 86.6%, 100% (Scott Connection tappings)"}, {"label": "Cooling", "value": "Air Natural (AN) dry type"}, {"label": "Meters", "value": "Digital low power-factor (LPF) wattmeters, ammeters, voltmeters"}]'::jsonb,
    '["Multi-tap selection for Scott connection", "Low power-factor wattmeter integration", "Transparent terminal enclosure for visual observation", "Thermal overload cutout"]'::jsonb,
    'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1200&q=80',
    false,
    'published'
),
(
    'a5555555-5555-5555-5555-555555555555',
    'Heavy-Duty Industrial Bench Vice (150mm / 6-Inch)',
    'heavy-duty-industrial-bench-vice-150mm',
    'c3333333-3333-3333-3333-333333333333',
    'Bench Vice',
    'Forged steel body bench vice with hardened serrated jaws and 360-degree swivel lock base for workshop fitting.',
    'Built for rigorous engineering training workshops, manufacturing lines, and fitting operations. Cast from close-grained SG iron / forged alloy steel with precision CNC machined guide surfaces for flawless clamping accuracy.',
    '[{"label": "Jaw Width", "value": "150 mm (6 Inches)"}, {"label": "Jaw Opening", "value": "180 mm"}, {"label": "Body Material", "value": "Spheroidal Graphite (SG) Ductile Iron (min 60,000 PSI)"}, {"label": "Lead Screw", "value": "Acme thread rolled carbon steel screw with cast iron nut"}]'::jsonb,
    '["Hardened & tempered serrated steel jaws for non-slip grip", "Heavy anvil surface for light hammering and forming", "Smooth glide frictionless screw movement", "Meets IS:2586 specifications"]'::jsonb,
    'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    true,
    'published'
),
(
    'a6666666-6666-6666-6666-666666666666',
    'Motorized Heavy Pillar Drilling Machine (20mm)',
    'motorized-heavy-pillar-drilling-machine-20mm',
    'c3333333-3333-3333-3333-333333333333',
    'Drills',
    'Precision pillar drill press with adjustable tilting table, multi-step pulley speed control, and emergency brake.',
    'A cornerstone machine for metal fitting and machining workshops. Rigid cast iron column and ground table with T-slots provide vibration-free drilling, reaming, and counter-boring across carbon steels and non-ferrous metals.',
    '[{"label": "Drilling Capacity", "value": "20 mm in Mild Steel"}, {"label": "Spindle Travel", "value": "125 mm"}, {"label": "Spindle Speeds", "value": "4 to 8 Speeds (300 to 2600 RPM)"}, {"label": "Motor Power", "value": "1 HP, 1440 RPM, 415V 3-Phase or 230V 1-Phase"}]'::jsonb,
    '["Cast iron head and column for maximum rigidity", "Precision ball-bearing mounted quill", "Table rotates 360 degrees and tilts ±45 degrees", "Supplied with drill chuck, arbor, and safety guard"]'::jsonb,
    'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80',
    true,
    'published'
)
ON CONFLICT (slug) DO NOTHING;

-- Initial Certifications
INSERT INTO public.certifications (
    title, issuing_organization, certificate_number, issue_date, expiry_date, image_url, is_published
) VALUES
(
    'ISO 9001:2015 Quality Management System',
    'Accredited Certification Board',
    'ISO-QMS-2024-9182',
    '2024-01-15',
    '2027-01-14',
    'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1000&q=80',
    true
),
(
    'MSME / Udyam Enterprise Registration',
    'Ministry of Micro, Small and Medium Enterprises, Govt. of India',
    'UDYAM-UP-00-0019284',
    '2023-06-10',
    NULL,
    'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1000&q=80',
    true
),
(
    'Government e-Marketplace (GeM) Registered Seller',
    'GeM SPV, Ministry of Commerce & Industry',
    'GEM-SLR-IND-88219',
    '2023-08-01',
    NULL,
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80',
    true
)
ON CONFLICT DO NOTHING;

-- ============================================================
-- AUTHORIZED SS TECHNOLOGY ADMINISTRATOR PROFILE
-- (Admin: pv108202@gmail.com | UUID: 643c373b-6532-4105-a231-acd22653307f)
-- ============================================================
INSERT INTO public.profiles (id, email, role)
VALUES (
    '643c373b-6532-4105-a231-acd22653307f',
    'pv108202@gmail.com',
    'admin'
)
ON CONFLICT (id) DO UPDATE SET role = 'admin', email = 'pv108202@gmail.com';
