export const INITIAL_COMPANY_PROFILE = {
  company_name: "SS Technology",
  tagline: "Engineering Excellence. Quality Equipment. Trusted Solutions.",
  description: "SS Technology is a premier supplier and procurement specialist for precision industrial equipment, electrician training systems, electrical laboratory machines, and fitter workshop tools. Serving ITIs, polytechnics, engineering colleges, and government technical education initiatives across India.",
  address: "RajaRam Market Shop No -02 Basement PrayagRaj Road Payagipur Sultanpur - 228001, India",
  email: "sst3052020@gmail.com",
  phone: "+91 87074 86915",
  whatsapp: "+918707486915",
  owner_name: "Raghvendra Prasad Pandey",
  owner_designation: "Founder & Proprietor of SS Technology",
  owner_bio: "With over two decades of dedicated service in engineering education infrastructure, leading procurement, custom test rig fabrication, and turnkey laboratory installations for technical institutes across India.",
  owner_image: "https://aqqcvwemegpvdrnahwgs.supabase.co/storage/v1/object/public/company-assets/company/owner-1794717254284.jpeg",
  logo_url: "/logo.svg",
  mission: "To empower technicians, engineers, and educational institutions with durable, calibrated, industry-grade training and testing equipment that bridges academic theory and real-world industrial practice.",
  vision: "To be India's most trusted, accredited laboratory equipment and technical training solutions partner, renowned for unyielding quality, precision, and customer-first support.",
  social_links: {
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com",
    twitter: "https://twitter.com"
  }
};

export const INITIAL_CATEGORIES = [
  {
    id: "c1111111-1111-1111-1111-111111111111",
    name: "Electrician Lab Equipment",
    slug: "electrician-lab-equipment",
    description: "Comprehensive electrical trade kits, domestic & industrial wiring boards, calibration meters, and safety apparatus for electrician trade training.",
    image_url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    subcategories: ["Electrician Training Kits", "Wiring Boards", "Multimeters", "Clamp Meters", "Safety Kits", "Practical Laboratory Equipment"]
  },
  {
    id: "c2222222-2222-2222-2222-222222222222",
    name: "Electrical Lab Equipment",
    slug: "electrical-lab-equipment",
    description: "Heavy-duty industrial motors, multi-tap transformers, relay protection trainers, AC/DC drives, and precision power measurement setups.",
    image_url: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80",
    subcategories: ["Industrial Electrical Machines", "Transformers", "Motors", "Relay Trainers", "Measuring Instruments", "Testing Setups"]
  },
  {
    id: "c3333333-3333-3333-3333-333333333333",
    name: "Fitter Workshop Equipment",
    slug: "fitter-workshop-equipment",
    description: "Heavy-duty bench vices, motorized pillar drill presses, hacksaw frames, micrometer calipers, and complete mechanical workshop toolsets.",
    image_url: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    subcategories: ["Bench Vice", "Hacksaw Frames", "Drills", "Measuring Tools", "Engineering Workshop Tools", "Training Kits"]
  }
];

export const INITIAL_PRODUCTS = [
  {
    id: "a1111111-1111-1111-1111-111111111111",
    name: "Electrician Practical Training Board",
    slug: "electrician-practical-training-board",
    category_id: "c1111111-1111-1111-1111-111111111111",
    category_name: "Electrician Lab Equipment",
    subcategory: "Wiring Boards",
    short_description: "Modular industrial trainer for domestic, commercial, and industrial electrical wiring experiments with integrated safety protection.",
    description: "The SS Technology Electrician Practical Training Board provides trainees with realistic, modular practice in electrical installations, circuit breaker testing, conduit wiring, staircase switching, and energy measurement. Designed in strict compliance with NCVT/DGT syllabus for ITI Electrician trade.",
    specifications: [
      { label: "Supply Voltage", value: "230V AC ± 10%, 50Hz" },
      { label: "Panel Construction", value: "High-grade epoxy powder coated CRCA sheet steel" },
      { label: "Components Included", value: "MCB, ELCB/RCCB, Energy Meter, Two-way switches, Indicators, Buzzer" },
      { label: "Safety Standards", value: "Shrouded 4mm safety banana sockets & thermal overload trip" }
    ],
    features: [
      "Modular clip-on component mounting for flexible circuit experiments",
      "Engraved mimic diagram with gold-plated test points",
      "High-durability shrouded terminals preventing accidental shock",
      "Fully conforms to standard electrician training guidelines"
    ],
    main_image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1200&q=80"
    ],
    is_featured: true,
    status: "published",
    created_at: "2024-01-10T10:00:00Z"
  },
  {
    id: "a2222222-2222-2222-2222-222222222222",
    name: "Digital True-RMS Multimeter & Clamp Kit",
    slug: "digital-true-rms-multimeter-clamp-kit",
    category_id: "c1111111-1111-1111-1111-111111111111",
    category_name: "Electrician Lab Equipment",
    subcategory: "Measuring Instruments",
    short_description: "High-accuracy laboratory True-RMS digital multimeter with auto-ranging clamp meter and rugged protective casing.",
    description: "Industrial grade handheld True-RMS multimeters with 6000-count backlit display, frequency measurement, capacitance, temperature probe, and non-contact voltage detection (NCV). Essential test instrument for technical training labs and industrial field testing.",
    specifications: [
      { label: "DC Voltage Range", value: "600mV to 1000V ±(0.5%+3)" },
      { label: "AC Voltage Range", value: "600mV to 750V True RMS ±(0.8%+3)" },
      { label: "Current Range", value: "600uA to 10A (clamp up to 600A AC)" },
      { label: "Safety Category", value: "CAT III 1000V / CAT IV 600V" }
    ],
    features: [
      "True-RMS accurate measurement for non-linear and distorted waveforms",
      "Auto-ranging with ultra-fast response analog bargraph display",
      "Built-in double insulation, drop-tested body, and ceramic fuse protection",
      "Supplied with test leads, temperature thermocouple, and calibration report"
    ],
    main_image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80"
    ],
    is_featured: true,
    status: "published",
    created_at: "2024-01-12T10:00:00Z"
  },
  {
    id: "a3333333-3333-3333-3333-333333333333",
    name: "3-Phase Squirrel Cage Induction Motor Test Bench",
    slug: "3-phase-squirrel-cage-induction-motor-test-bench",
    category_id: "c2222222-2222-2222-2222-222222222222",
    category_name: "Electrical Lab Equipment",
    subcategory: "Industrial Electrical Machines",
    short_description: "Complete electrical machine testing setup with mechanical brake drum or eddy-current loading and digital metering.",
    description: "A turnkey laboratory machine setup comprising a 3-Phase 415V 2HP/3HP induction motor coupled to a dynamometer or mechanical friction brake drum. Facilitates no-load test, blocked rotor test, torque-slip characteristic study, and efficiency computation.",
    specifications: [
      { label: "Motor Rating", value: "2 HP / 1.5 kW, 415V, 3-Phase, 50Hz, 1440 RPM" },
      { label: "Insulation Class", value: "Class F with IP55 enclosure" },
      { label: "Instrumentation", value: "Digital Voltmeter, Ammeter, Dual Wattmeters, Digital Tachometer" },
      { label: "Base Frame", value: "Cast iron / Heavy MS channel base with anti-vibration mount pads" }
    ],
    features: [
      "Direct reading digital instrumentation with RS485 communication capability",
      "Sturdy vibration-damped coupling assembly with safety coupling guard",
      "Emergency stop push-button with under-voltage release protection",
      "Comprehensive lab experiment manual with sample calculations"
    ],
    main_image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80"
    ],
    is_featured: true,
    status: "published",
    created_at: "2024-01-15T10:00:00Z"
  },
  {
    id: "a4444444-4444-4444-4444-444444444444",
    name: "Single Phase & Three Phase Transformer Lab Setup",
    slug: "single-three-phase-transformer-lab-setup",
    category_id: "c2222222-2222-2222-2222-222222222222",
    category_name: "Electrical Lab Equipment",
    subcategory: "Transformers",
    short_description: "Precision multi-winding transformer test station for open-circuit, short-circuit, and Sumpner back-to-back testing.",
    description: "Enables in-depth study of transformer voltage regulation, magnetizing inrush current, copper and core loss separation, Scott-connection (3-phase to 2-phase), and efficiency profiling at variable power factors.",
    specifications: [
      { label: "Transformer Rating", value: "1 kVA to 3 kVA, 230V / 115V or 415V / 230V" },
      { label: "Tappings", value: "Primary 50%, 86.6%, 100% (Scott Connection tappings)" },
      { label: "Cooling", value: "Air Natural (AN) dry type" },
      { label: "Meters", value: "Digital low power-factor (LPF) wattmeters, ammeters, voltmeters" }
    ],
    features: [
      "Multi-tap selection for Scott connection experiments",
      "Low power-factor wattmeter integration for accurate no-load loss measurement",
      "Transparent terminal enclosure for visual observation of transformer core",
      "Thermal overload cutout and current-limiting fuse protection"
    ],
    main_image: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80"
    ],
    is_featured: false,
    status: "published",
    created_at: "2024-01-18T10:00:00Z"
  },
  {
    id: "a5555555-5555-5555-5555-555555555555",
    name: "Heavy-Duty Industrial Bench Vice (150mm / 6-Inch)",
    slug: "heavy-duty-industrial-bench-vice-150mm",
    category_id: "c3333333-3333-3333-3333-333333333333",
    category_name: "Fitter Workshop Equipment",
    subcategory: "Bench Vice",
    short_description: "Forged steel body bench vice with hardened serrated jaws and 360-degree swivel lock base for workshop fitting.",
    description: "Built for rigorous engineering training workshops, manufacturing lines, and fitting operations. Cast from close-grained SG iron / forged alloy steel with precision CNC machined guide surfaces for flawless clamping accuracy.",
    specifications: [
      { label: "Jaw Width", value: "150 mm (6 Inches)" },
      { label: "Jaw Opening", value: "180 mm" },
      { label: "Body Material", value: "Spheroidal Graphite (SG) Ductile Iron (min 60,000 PSI)" },
      { label: "Lead Screw", value: "Acme thread rolled carbon steel screw with cast iron nut" }
    ],
    features: [
      "Hardened & tempered serrated steel jaws for non-slip grip",
      "Heavy anvil surface for light hammering, marking, and forming",
      "Smooth glide frictionless screw movement with twin clamping handles",
      "Meets IS:2586 specifications for industrial workshop vices"
    ],
    main_image: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1200&q=80"
    ],
    is_featured: true,
    status: "published",
    created_at: "2024-01-20T10:00:00Z"
  },
  {
    id: "a6666666-6666-6666-6666-666666666666",
    name: "Motorized Heavy Pillar Drilling Machine (20mm)",
    slug: "motorized-heavy-pillar-drilling-machine-20mm",
    category_id: "c3333333-3333-3333-3333-333333333333",
    category_name: "Fitter Workshop Equipment",
    subcategory: "Drills",
    short_description: "Precision pillar drill press with adjustable tilting table, multi-step pulley speed control, and emergency brake.",
    description: "A cornerstone machine for metal fitting and machining workshops. Rigid cast iron column and ground table with T-slots provide vibration-free drilling, reaming, and counter-boring across carbon steels and non-ferrous metals.",
    specifications: [
      { label: "Drilling Capacity", value: "20 mm in Mild Steel" },
      { label: "Spindle Travel", value: "125 mm" },
      { label: "Spindle Speeds", value: "4 to 8 Speeds (300 to 2600 RPM)" },
      { label: "Motor Power", value: "1 HP, 1440 RPM, 415V 3-Phase or 230V 1-Phase" }
    ],
    features: [
      "Cast iron head and thick-walled ground column for maximum rigidity",
      "Precision ball-bearing mounted quill with zero spindle run-out",
      "Working table rotates 360 degrees and tilts ±45 degrees for bevel drilling",
      "Supplied with drill chuck, arbor, drift key, and transparent safety guard"
    ],
    main_image: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80"
    ],
    is_featured: true,
    status: "published",
    created_at: "2024-01-25T10:00:00Z"
  }
];

export const INITIAL_CERTIFICATIONS = [
  {
    id: "cert1",
    title: "ISO 9001:2015 Quality Management System",
    issuing_organization: "Accredited Certification Board",
    certificate_number: "ISO-QMS-2024-9182",
    issue_date: "2024-01-15",
    expiry_date: "2027-01-14",
    image_url: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1000&q=80",
    is_published: true
  },
  {
    id: "cert2",
    title: "MSME / Udyam Enterprise Registration",
    issuing_organization: "Ministry of Micro, Small and Medium Enterprises, Govt. of India",
    certificate_number: "UDYAM-UP-00-0019284",
    issue_date: "2023-06-10",
    expiry_date: null,
    image_url: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1000&q=80",
    is_published: true
  },
  {
    id: "cert3",
    title: "Government e-Marketplace (GeM) Registered Seller",
    issuing_organization: "GeM SPV, Ministry of Commerce & Industry",
    certificate_number: "GEM-SLR-IND-88219",
    issue_date: "2023-08-01",
    expiry_date: null,
    image_url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80",
    is_published: true
  }
];
