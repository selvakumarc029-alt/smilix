const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const Treatment = require('../models/Treatment');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

const TREATMENTS_DATA = [
  {
    title: 'Dental Implants',
    slug: 'dental-implants',
    shortDescription:
      'Permanent, natural-looking titanium tooth replacements engineered with 3D CBCT guided precision.',
    fullDescription:
      'Our digital dental implant protocol combines 3D CBCT bone mapping with computer-guided keyhole placement to replace single, multiple, or full-arch missing teeth with lifelike zirconia crowns.',
    benefits: [
      'Permanent, fixed tooth replacement that looks and feels natural',
      'Preserves jawbone density and prevents facial sagging',
      '3D CBCT guided minimally invasive placement for faster healing',
      'No impact on adjacent healthy teeth unlike traditional bridges',
    ],
    procedureSteps: [
      '3D CBCT Digital Scan & Bone Assessment',
      'Computer-Guided Implant Placement under Local Anesthesia',
      'Osseointegration & Healing Period',
      'Custom CAD/CAM Zirconia Crown Placement',
    ],
    duration: '60 - 90 mins',
    image: '/images/dental-implants.jpg',
    iconName: 'ShieldCheck',
    isFeatured: true,
    order: 1,
  },
  {
    title: 'Root Canal Treatment (RCT)',
    slug: 'root-canal-treatment',
    shortDescription:
      'Painless, single-sitting microscopic endodontic therapy to save infected teeth and relieve acute pain.',
    fullDescription:
      'Using high-magnification dental loupes, rotary nickel-titanium instruments, and apex locators, our endodontists gently disinfect and seal infected root canals in a comfortable, pain-free visit.',
    benefits: [
      'Immediate relief from severe toothache and sensitivity',
      'Saves your natural tooth from extraction',
      'Single-sitting rotary endodontics for maximum comfort',
      'Ultrasonic disinfection for long-term clinical success',
    ],
    procedureSteps: [
      'Digital X-Ray & Vitality Assessment',
      'Painless Local Anesthesia & Isolation',
      'Rotary Canal Cleaning & Ultrasonic Disinfection',
      'Biocompatible Sealing & Protective Crown Restoration',
    ],
    duration: '45 - 60 mins',
    image: '/images/root-canal-treatment.jpg',
    iconName: 'Microscope',
    isFeatured: true,
    order: 2,
  },
  {
    title: 'Teeth Whitening',
    slug: 'teeth-whitening',
    shortDescription:
      'In-clinic LED laser whitening that safely brightens your smile by up to 6 shades in a single visit.',
    fullDescription:
      'Say goodbye to coffee, tea, and age-related staining. Our desensitizing enamel-safe whitening gel activated by cold-blue LED light delivers dramatic, uniform brightness without post-treatment sensitivity.',
    benefits: [
      'Up to 6 shades brighter smile in just 45 minutes',
      'Enamel-safe pH-balanced formula with desensitizing agents',
      'Immediate, uniform stain removal without gum irritation',
      'Includes custom post-whitening care guidance',
    ],
    procedureSteps: [
      'Shade Analysis & Enamel Polishing',
      'Protective Gingival Barrier Application',
      'LED-Activated Whitening Gel Cycles',
      'Desensitizing Mineral Finish & Shade Review',
    ],
    duration: '45 mins',
    image:
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80',
    iconName: 'Sparkles',
    isFeatured: true,
    order: 3,
  },
  {
    title: 'Braces & Aligners',
    slug: 'braces-and-aligners',
    shortDescription:
      'Clear invisible aligners and self-ligating braces designed with 3D digital orthodontic simulation.',
    fullDescription:
      'Whether you prefer nearly invisible removable clear aligners or precision ceramic/metal self-ligating braces, we map every millimeter of tooth movement digitally so you can preview your future smile before starting.',
    benefits: [
      'Preview your final smile with 3D intraoral scanning',
      'Removable, discreet clear aligner options for adults & teens',
      'Shorter, more comfortable adjustment visits',
      'Corrects crowding, gaps, overbite, and crossbite',
    ],
    procedureSteps: [
      '3D Intraoral Scan & Bite Analysis',
      'Digital Smile Movement Simulation',
      'Custom Aligner Fabrication or Bracket Bonding',
      'Periodic Progress Checks & Retention',
    ],
    duration: '45 mins (Consultation)',
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80',
    iconName: 'Smile',
    isFeatured: true,
    order: 4,
  },
  {
    title: 'Smile Makeover',
    slug: 'smile-makeover',
    shortDescription:
      'Bespoke Digital Smile Design combining ultra-thin porcelain veneers, gum contouring, and esthetic bonding.',
    fullDescription:
      'Our Smile Makeover protocol harmonizes tooth shape, shade, and facial proportions using Digital Smile Design (DSD). Trial mock-ups let you test-drive your new smile before final E-max veneers are bonded.',
    benefits: [
      'Customized to your facial symmetry, lip line, and skin tone',
      'Test-drive your new smile with a temporary mock-up first',
      'Stain-resistant E-max porcelain veneers with minimal prep',
      'Comprehensive correction of chips, gaps, and discoloration',
    ],
    procedureSteps: [
      'Digital Smile Photography & Facial Mapping',
      '3D Mock-Up & Trial Smile Preview',
      'Minimally Invasive Tooth Preparation',
      'Precision Bonding of Custom Porcelain Veneers',
    ],
    duration: '2 - 3 Visits',
    image:
      'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=900&q=80',
    iconName: 'Star',
    isFeatured: true,
    order: 5,
  },
  {
    title: 'Kids Dentistry',
    slug: 'kids-dentistry',
    shortDescription:
      'Gentle, anxiety-free pediatric dental care focused on cavity prevention and healthy jaw development.',
    fullDescription:
      'Designed specifically for children and adolescents, our pediatric wing creates positive, fear-free dental experiences through tell-show-do techniques, fluoride varnish, painless pit-and-fissure sealants, and habit counseling.',
    benefits: [
      'Child-friendly, calm, and fear-free clinical environment',
      'Preventive sealants and topical fluoride protection',
      'Early orthodontic screening for growing jaws',
      'Gentle treatment for milk tooth cavities and dental trauma',
    ],
    procedureSteps: [
      'Friendly Meet-and-Greet & Oral Checkup',
      'Gentle Cleaning & Cavity Risk Assessment',
      'Preventive Sealants / Fluoride or Restorative Care',
      'Fun Brushing & Nutrition Guidance for Parents & Kids',
    ],
    duration: '30 - 45 mins',
    image:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
    iconName: 'HeartHandshake',
    isFeatured: true,
    order: 6,
  },
  {
    title: 'Cosmetic Dentistry',
    slug: 'cosmetic-dentistry',
    shortDescription:
      'Artistic tooth-colored composite bonding, diastema closure, and laser gum depigmentation.',
    fullDescription:
      'Subtle enhancements can transform your confidence. Our cosmetic specialists use nano-hybrid composite resins and soft-tissue dental lasers to repair chipped edges, close small gaps, and sculpt balanced gumlines.',
    benefits: [
      'Minimally invasive, same-day esthetic enhancements',
      'Seamless shade-matched composite restorations',
      'Laser gum contouring with minimal bleeding or downtime',
      'Cost-effective way to refresh worn or uneven teeth',
    ],
    procedureSteps: [
      'Esthetic Consultation & Shade Matching',
      'Enamel Conditioning / Laser Contouring',
      'Layered Composite Sculpting & Polishing',
      'Bite Check & High-Gloss Finishing',
    ],
    duration: '45 - 60 mins',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
    iconName: 'Wand2',
    isFeatured: true,
    order: 7,
  },
  {
    title: 'Tooth Extraction',
    slug: 'tooth-extraction',
    shortDescription:
      'Atraumatic simple and impacted wisdom tooth extractions performed with gentle surgical precision.',
    fullDescription:
      'When a severely damaged or impacted wisdom tooth must be removed, our oral surgeons use atraumatic micro-elevators and PRF healing protocols to minimize swelling, preserve surrounding bone, and accelerate recovery.',
    benefits: [
      'Virtually painless local anesthesia & gentle surgical technique',
      'Specialized care for impacted wisdom teeth',
      'Atraumatic extraction preserves bone for future implants',
      'Detailed post-op recovery protocol & follow-up support',
    ],
    procedureSteps: [
      'Digital OPG / CBCT Nerve Proximity Check',
      'Profound Local Anesthesia',
      'Atraumatic Tooth Removal & Socket Cleaning',
      'Suturing (if needed) & Post-Op Recovery Instructions',
    ],
    duration: '30 - 60 mins',
    image:
      'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=80',
    iconName: 'Stethoscope',
    isFeatured: true,
    order: 8,
  },
  {
    title: 'Crowns and Bridges',
    slug: 'crowns-and-bridges',
    shortDescription:
      'Custom CAD/CAM zirconia crowns and fixed dental bridges for strength and natural esthetics.',
    fullDescription:
      'Restore fractured, root-canal-treated, or missing teeth with precision-milled metal-free zirconia and porcelain-fused crowns and bridges matched seamlessly to your natural tooth shade.',
    benefits: [
      'Natural translucency and exact shade matching',
      'Protects weakened or root-canal-treated teeth',
      'High-strength biocompatible zirconia options',
      'Digital intraoral scanning for comfortable fit',
    ],
    procedureSteps: [
      'Tooth Preparation & Shade Selection',
      'Digital 3D Intraoral Impression',
      'Temporary Crown Placement',
      'Final Precision Cementation',
    ],
    duration: '2 Visits',
    image:
      'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=900&q=80',
    iconName: 'Crown',
    isFeatured: true,
    order: 9,
  },
  {
    title: 'Tooth Fillings',
    slug: 'tooth-fillings',
    shortDescription:
      'Tooth-colored composite resin fillings to repair cavities and restore natural tooth structure.',
    fullDescription:
      'We use mercury-free, nano-hybrid tooth-colored composite fillings that bond seamlessly to your enamel, halting decay early while remaining virtually invisible when you smile.',
    benefits: [
      '100% tooth-colored, mercury-free composite materials',
      'Minimally invasive cavity removal preserving healthy tooth',
      'Completed comfortably in a single 30-minute visit',
      'Strong, durable seal against future sensitivity',
    ],
    procedureSteps: [
      'Digital Cavity Detection & Gentle Cleaning',
      'Decay Removal & Enamel Conditioning',
      'Layered Composite Resin Placement & Light Curing',
      'Bite Adjustment & High-Gloss Polish',
    ],
    duration: '30 - 45 mins',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
    iconName: 'CheckCircle',
    isFeatured: true,
    order: 10,
  },
  {
    title: 'Dentures',
    slug: 'dentures',
    shortDescription:
      'Comfortable full, partial, and implant-supported dentures crafted for confident chewing and speaking.',
    fullDescription:
      'Whether you need flexible partial dentures, BPS complete dentures, or implant-retained overdentures, our prosthodontists custom-craft lifelike prosthetics for stability and facial support.',
    benefits: [
      'Custom-fitted for comfort without gum irritation',
      'Restores natural chewing efficiency and speech clarity',
      'Supports facial muscles and natural lip profile',
      'Available in flexible, cast-partial, and implant-supported options',
    ],
    procedureSteps: [
      'Oral Assessment & Precision Impressions',
      'Jaw Relation & Bite Registration',
      'Trial Wax Denture Try-In',
      'Final Denture Delivery & Fit Adjustments',
    ],
    duration: '3 - 4 Visits',
    image:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
    iconName: 'Smile',
    isFeatured: true,
    order: 11,
  },
  {
    title: 'Laser Dentistry',
    slug: 'laser-dentistry',
    shortDescription:
      'Minimally invasive dental laser treatments for painless gum contouring, depigmentation, and healing.',
    fullDescription:
      'Our soft-tissue dental lasers replace traditional scalpels for procedures like gum depigmentation, frenectomy, crown lengthening, and periodontal pocket sterilization—with minimal bleeding and rapid healing.',
    benefits: [
      'Virtually painless with minimal or no anesthesia needed',
      'No stitches and minimal post-procedure bleeding',
      'Faster tissue healing and reduced infection risk',
      'Ideal for gummy smile correction & gum lightening',
    ],
    procedureSteps: [
      'Clinical Evaluation & Laser Treatment Plan',
      'Protective Eyewear & Topical Numbing',
      'Precision Soft-Tissue Laser Application',
      'Immediate Recovery with Minimal Downtime',
    ],
    duration: '30 - 45 mins',
    image:
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80',
    iconName: 'Zap',
    isFeatured: true,
    order: 12,
  },
  {
    title: 'Teeth Cleaning',
    slug: 'teeth-cleaning',
    shortDescription:
      'Ultrasonic scaling and polishing to remove plaque, tartar, and surface stains for healthier gums.',
    fullDescription:
      'Routine ultrasonic scaling and airflow polishing gently eliminate hardened calculus above and below the gumline, preventing bleeding gums, bad breath, and periodontal disease.',
    benefits: [
      'Removes stubborn tartar and plaque buildup safely',
      'Prevents gum bleeding, gingivitis, and bad breath',
      'Polishes away tea and coffee surface stains',
      'Includes comprehensive preventive dental checkup',
    ],
    procedureSteps: [
      'Gum & Plaque Assessment',
      'Gentle Ultrasonic Scaling',
      'Enamel Polishing & Stain Removal',
      'Oral Hygiene & Brushing Guidance',
    ],
    duration: '30 mins',
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80',
    iconName: 'Sparkles',
    isFeatured: true,
    order: 13,
  },
];

const DOCTORS_DATA = [
  {
    name: 'Dr. Nivedha Pravin',
    slug: 'dr-nivedha-pravin',
    qualification: 'BDS, MDS (Orthodontics & Clear Aligner Specialist)',
    experienceYears: 15,
    specialization: 'Invisalign, Clear Aligners, RCT & Crowns',
    availabilityDays: 'Mon – Sat',
    consultationHours: '9:30 AM – 1:30 PM & 4:00 PM – 8:30 PM',
    bio: 'Lead dental specialist at Smilix Dental, Thazhambur (Navalur), renowned for detailed clear aligner planning, painless root canal treatments, and patient-first clinical guidance.',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    isFeatured: true,
  },
  {
    name: 'Dr. Sowmya',
    slug: 'dr-sowmya',
    qualification: 'BDS, MDS (Conservative & Preventive Dentistry)',
    experienceYears: 13,
    specialization: 'Scaling, Fillings, Extractions & Family Care',
    availabilityDays: 'Mon – Sat',
    consultationHours: '10:00 AM – 2:00 PM & 4:30 PM – 8:30 PM',
    bio: 'Known for her calm, reassuring chairside manner, Dr. Sowmya specializes in gentle tooth extractions, painless cavity fillings, ultrasonic scaling, and thorough post-care guidance.',
    image:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80',
    isFeatured: true,
  },
];

function formatDateOffset(daysFromToday) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

async function seedDatabase() {
  // 1. Seed default Admin
  const adminEmail = 'admin@smilixdental.com';
  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash('Smilix@2026', 10);
    await Admin.create({
      name: 'Smilix Hospital Admin',
      email: adminEmail,
      passwordHash,
      role: 'superadmin',
    });
    console.log('Seeded default admin: admin@smilixdental.com');
  }

  // 2. Upsert Treatments (ensures all visiting-card & core services exist)
  for (const t of TREATMENTS_DATA) {
    await Treatment.updateOne({ slug: t.slug }, { $set: t }, { upsert: true });
  }
  console.log(`Synced ${TREATMENTS_DATA.length} dental treatments.`);

  // 3. Upsert Doctors & remove any others
  await Doctor.deleteMany({ slug: { $nin: DOCTORS_DATA.map((d) => d.slug) } });
  for (const d of DOCTORS_DATA) {
    await Doctor.updateOne({ slug: d.slug }, { $set: d }, { upsert: true });
  }
  console.log(`Synced ${DOCTORS_DATA.length} specialist doctors.`);

  // 4. Seed sample Appointments (for immediate Admin Dashboard preview)
  const appointmentCount = await Appointment.countDocuments();
  if (appointmentCount === 0) {
    await Appointment.insertMany([
      {
        bookingId: 'SMX-2026-1001',
        patientName: 'Ananya Subramanian',
        phone: '+91 98401 23456',
        email: 'ananya.s@example.com',
        treatment: 'Dental Implants',
        doctor: 'Dr. Aravind Krishnan',
        appointmentDate: formatDateOffset(0),
        appointmentTime: '10:30 AM',
        message: 'Looking for a single molar implant consultation.',
        status: 'Confirmed',
      },
      {
        bookingId: 'SMX-2026-1002',
        patientName: 'Rahul Menon',
        phone: '+91 97890 54321',
        email: 'rahul.menon@example.com',
        treatment: 'Root Canal Treatment (RCT)',
        doctor: 'Dr. Priya Sundaram',
        appointmentDate: formatDateOffset(1),
        appointmentTime: '11:30 AM',
        message: 'Experiencing mild sensitivity on lower right tooth.',
        status: 'Pending',
      },
      {
        bookingId: 'SMX-2026-1003',
        patientName: 'Divya Bharathi',
        phone: '+91 90032 11223',
        email: 'divya.b@example.com',
        treatment: 'Braces & Aligners',
        doctor: 'Dr. Karthik Venkataraman',
        appointmentDate: formatDateOffset(2),
        appointmentTime: '05:00 PM',
        message: 'Interested in clear aligners assessment.',
        status: 'Pending',
      },
      {
        bookingId: 'SMX-2026-1004',
        patientName: 'Vigneshwar Rao',
        phone: '+91 94440 88990',
        email: 'vignesh.rao@example.com',
        treatment: 'Teeth Whitening',
        doctor: 'Dr. Priya Sundaram',
        appointmentDate: formatDateOffset(0),
        appointmentTime: '04:00 PM',
        message: 'Pre-wedding smile brightening session.',
        status: 'Completed',
      },
    ]);
    console.log('Seeded 4 sample appointments.');
  }
}

module.exports = { seedDatabase };
