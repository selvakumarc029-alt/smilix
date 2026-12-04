import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Binoculars,
  Calendar,
  Clock,
  Heart,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
} from 'lucide-react';
import api from '../api/api';
import BlobButton from '../components/BlobButton';

const HERO_SLIDES = [
  {
    eyebrow: 'Healthy Smile • Happy Life',
    titleTop: 'Smilix Dental',
    titleBottom: 'Multispeciality Hospital',
    subtitle: 'Advanced Dental Care for a Brighter, Healthier Smile',
  },
  {
    eyebrow: '3D Digital Dentistry',
    titleTop: 'Pain-Free Implants',
    titleBottom: '& Smile Architecture',
    subtitle: 'Computer-Guided Precision & Class-B Sterilization in Navalur, Chennai',
  },
  {
    eyebrow: 'Family & Pediatric Care',
    titleTop: 'Gentle Specialists',
    titleBottom: 'For Every Generation',
    subtitle: 'Single-Sitting Root Canals, Clear Aligners & Kids Dentistry Under One Roof',
  },
];

const TESTIMONIALS = [
  {
    name: 'Jerry Romario',
    date: 'a day ago',
    quote: 'Great atmosphere. Doctors & Staffs are very professional.',
    avatar: '/images/reviews/jerry.png',
    rating: 5,
  },
  {
    name: 'soubramaniane ramamoorthy',
    date: '2 days ago',
    quote: 'Dr.sowmiya I am very happy to taken treatment here. Madhu madam assist good.',
    initial: 'S',
    avatarBg: '#8D6E63',
    rating: 5,
  },
  {
    name: 'Hari Krishnan',
    date: '3 days ago',
    quote: 'Over all dental care is good',
    avatar: '/images/reviews/hari.png',
    rating: 5,
  },
  {
    name: 'Vichu Sree',
    date: '3 days ago',
    quote: 'I went for my tooth pain and cavity issues. They explained and treatment was so good.',
    initial: 'V',
    avatarBg: '#E65100',
    rating: 5,
  },
  {
    name: 'anna sheri george',
    date: '4 days ago',
    quote: 'Dr Sowmya has been really great during my first visit in this Clinc. The experience has been nice. Highly recommended',
    avatar: '/images/reviews/anna.png',
    rating: 5,
  },
  {
    name: 'Ranjith Ranjithrr',
    date: '4 days ago',
    quote:
      'I had a wonderful experience with my Invisalign treatment at Smilix Dental, Thalambur, Chennai, under the guidance of Dr. Nivedha Pravin. Dr. Nivedha explained the entire clear aligner treatment process in detail and made sure I was comfortable at every stage. The clinic is equipped with advanced technology, and the entire team is friendly, professional and supportive.',
    avatar: '/images/reviews/ranjith.png',
    rating: 5,
  },
  {
    name: 'Vasanthi G',
    date: '5 days ago',
    quote: 'Doctor.sowmiya very excellent treatment',
    initial: 'V',
    avatarBg: '#5C6BC0',
    rating: 5,
  },
  {
    name: 'Prabhu R',
    date: '5 days ago',
    quote: 'Very quick service. Explained the procedure very clearly',
    initial: 'P',
    avatarBg: '#33691E',
    rating: 5,
  },
  {
    name: 'saranya m',
    date: '6 days ago',
    quote: 'Dr.Nivedha is very knowledgeable doctor. We had a good experience.',
    initial: 'S',
    avatarBg: '#AB47BC',
    rating: 5,
  },
  {
    name: 'Nandan',
    date: 'a week ago',
    quote: 'Very professional',
    initial: 'N',
    avatarBg: '#1E293B',
    rating: 5,
  },
  {
    name: 'SS Real Estate',
    date: 'a week ago',
    quote:
      'நான் 22/11/2026 அன்று சென்றேன். சிறப்பான வரவேற்பு. உயர்ந்த தொழில் நுட்பம். தரமான சிகிச்சை. வாழ்க. வளர்க!',
    avatar: '/images/reviews/ss.png',
    rating: 5,
  },
  {
    name: 'Krishna Nagarajan',
    date: 'a week ago',
    quote: 'The service was very good and helpful',
    avatar: '/images/reviews/krishna.png',
    rating: 5,
  },
  {
    name: 'Vishnu Abi',
    date: 'a week ago',
    quote:
      'Dr Nivetha Pravin is very friendly and patient,properly explain about the treatment options and the clinic has good infrastructure',
    initial: 'V',
    avatarBg: '#E65100',
    rating: 5,
  },
  {
    name: 'Pavi Archu',
    date: '2 weeks ago',
    quote:
      'I had a good experience at this dental clinic. The tooth extraction was done well, and the treatment was satisfactory. The doctors and staff were also good and supportive. Overall, everything else was good. Thank you for your service!',
    avatar: '/images/reviews/pavi.png',
    rating: 4,
  },
  {
    name: 'nithya audhi',
    date: '2 weeks ago',
    quote: 'Went with daughter for dental issue.. They consulted me well thank you',
    initial: 'n',
    avatarBg: '#C2185B',
    rating: 5,
  },
  {
    name: 'Swagath S',
    date: '2 weeks ago',
    quote: 'Came for tooth cleaning, and I’m really satisfied with the results, amazing happy with the service',
    avatar: '/images/reviews/swagath.png',
    rating: 5,
  },
  {
    name: 'Priscilla Sasikumar',
    date: '2 weeks ago',
    quote: 'Had good experience in Smilix.... friendly approach and clarifies the doubt clearly with patience....overall good to visit',
    avatar: '/images/reviews/priscilla.png',
    rating: 5,
  },
  {
    name: 'Magie',
    date: '3 weeks ago',
    quote: 'The doctor treated me well. It was a good experience. They treated me well every time I came for treatment. They worked hard for me. I am very grateful to the doctor who treated me.',
    avatar: '/images/reviews/magie.png',
    rating: 5,
  },
  {
    name: 'Sumi Chitra',
    date: '3 weeks ago',
    quote: 'I came for the treatment for the cavity.. Dr. Sowmya is so friendly and professional. She explained everything clearly and provided a proper guidance.',
    avatar: '/images/reviews/sumi.png',
    rating: 5,
  },
  {
    name: 'Harish Kumar',
    date: 'a month ago',
    quote: 'Had a really great experience at the clinic! Sowmiya doctor was extremely polite, patient, and took the time to explain the issue clearly before starting the procedure',
    avatar: '/images/reviews/harish.png',
    rating: 5,
  },
  {
    name: 'karthikadevi sekar',
    date: 'a month ago',
    quote: 'Have done a scaling. It was so professional... keep up the good work',
    initial: 'k',
    avatarBg: '#00796B',
    rating: 5,
  },
  {
    name: 'M Ravi',
    date: 'a month ago',
    quote: 'Had my RCt and crown fixed at smilix dental Dr nivedha explained each and every steps clearly and professionally the whole procedure was pain free and the clinic ambience was neat and clean highly recommended',
    avatar: '/images/reviews/mravi.png',
    rating: 5,
  },
  {
    name: 'Aakash Varun',
    date: 'a month ago',
    quote: 'Had a great experience with Dr. Nivedha for my root canal treatment. She listened patiently, gave clear guidance, and made me feel comfortable throughout the procedure. The assisting doctor was also excellent, and the clinic had high-quality equipment. Overall, a very professional and reassuring experience. Highly recommend!',
    avatar: '/images/reviews/aakash.png',
    rating: 5,
  },
  {
    name: 'Chitra Arun',
    date: 'a month ago',
    quote: 'It was a wonderful experience in Smilix Dental. Dr.Nivetha, Dr.Sowmiya are very professional and comfortable, Assistant Madhu was very friendly. Treatment was painless and clinic is very clean.Highly recommend!',
    initial: 'C',
    avatarBg: '#5E35B1',
    rating: 5,
  },
  {
    name: 'Pradeep Prabhakaran',
    date: 'a month ago',
    quote: 'Did scaling and filling for my daughter. Impressed with the service, care and results. Recommended',
    avatar: '/images/reviews/pradeep.png',
    rating: 5,
  },
  {
    name: 'Binesh Mk',
    date: 'a month ago',
    quote: 'This was our first visit for my mom’s tooth extraction. Sowmya explained the pre-treatment and post-treatment care very clearly, which made us feel comfortable and confident. We are happy with the experience and appreciate her care and guidance. Thank you',
    avatar: '/images/reviews/binesh.png',
    rating: 4,
  },
  {
    name: 'Precisaligner SriLanka',
    date: 'a month ago',
    quote: 'Good explanation on aligners , good customer service .',
    avatar: '/images/reviews/precisaligner.png',
    rating: 5,
  },
  {
    name: 'Aniita Shree',
    date: 'a month ago',
    quote: 'Clearer all my doubts regarding wisdom tooth removal.highly recommanded',
    initial: 'A',
    avatarBg: '#455A64',
    rating: 5,
  },
  {
    name: 'Vignesh Shankar',
    date: 'a month ago',
    quote: 'Dr. Sowmya did the scaling for me.. comfortable and good',
    initial: 'V',
    avatarBg: '#EF6C00',
    rating: 5,
  },
  {
    name: 'Balaji P',
    date: 'a month ago',
    quote: 'I consulted the doctor for my wife, and we had a very good experience. The doctors were extremely friendly, patient, and professional. They carefully understood the problem, explained everything clearly, and provided a proper diagnosis and treatment guidance. We really appreciated the way they handled the consultation and made us feel comfortable. Highly recommended for their excellent care and professionalism.',
    avatar: '/images/reviews/balaji.png',
    rating: 5,
  },
];

export default function Home() {
  const [treatments, setTreatments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    api
      .get('/treatments')
      .then((res) => setTreatments(res.data?.data || []))
      .catch(() => { });
    api
      .get('/doctors')
      .then((res) => setDoctors(res.data?.data || []))
      .catch(() => { });
  }, []);

  const currentHero = HERO_SLIDES[heroIndex];

  return (
    <div className="bg-[#F4FAFE]">
      {/* 1. HERO SECTION (Curved Split Banner matching mockup) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#E6F4FC] via-[#F2F9FE] to-[#DCF0FA] lg:min-h-[580px]">
        {/* Right-side Reception Photo with Curved Left Mask on Desktop */}
        <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[55%]">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80"
            alt="Smilix Dental Multispeciality Hospital Reception"
            className="h-72 w-full object-cover sm:h-96 lg:h-full"
          />
          {/* Curved Gradient/Cyan Arc Overlay separating left text & right photo */}
          <svg
            viewBox="0 0 140 600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-36 lg:block"
            aria-hidden="true"
          >
            <path d="M0 0 H140 C40 165 40 435 140 600 H0 Z" fill="#EDF7FD" />
            <path
              d="M128 0 C28 165 28 435 128 600"
              stroke="#7DD3FC"
              strokeWidth="14"
              strokeOpacity="0.55"
              fill="none"
            />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:py-24">
          <div className="max-w-xl animate-fade-up text-center lg:text-left">
            {/* Eyebrow with horizontal flanking lines */}
            <div className="flex items-center justify-center gap-3 text-xs font-bold tracking-wide text-[#0E6278] sm:text-sm lg:justify-start">
              <span className="h-px w-8 bg-sky-300" />
              <span>{currentHero.eyebrow}</span>
              <span className="h-px w-8 bg-sky-300" />
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.14] tracking-tight text-[#0B253A] sm:text-5xl lg:text-[56px]">
              {currentHero.titleTop}
              <span className="block text-[#147B8C]">{currentHero.titleBottom}</span>
            </h1>

            <p className="mt-4 text-base font-medium text-slate-700 sm:text-xl">
              {currentHero.subtitle}
            </p>

            {/* 3 Inline Trust Badges */}
            <div className="mt-7 grid grid-cols-3 gap-2 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-7 lg:justify-start">
              <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:text-left">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0E6278] shadow-sm sm:h-12 sm:w-12">
                  <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <span className="text-xs font-bold leading-tight text-[#0B253A] sm:text-sm">
                  Expert
                  <br />
                  Doctors
                </span>
              </div>

              <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:text-left">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#147B8C] shadow-sm sm:h-12 sm:w-12">
                  <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <span className="text-xs font-bold leading-tight text-[#0B253A] sm:text-sm">
                  Modern
                  <br />
                  Technology
                </span>
              </div>

              <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:text-left">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0EA5E9] shadow-sm sm:h-12 sm:w-12">
                  <Heart className="h-5 w-5 fill-current sm:h-6 sm:w-6" />
                </div>
                <span className="text-xs font-bold leading-tight text-[#0B253A] sm:text-sm">
                  Personalized
                  <br />
                  Care
                </span>
              </div>
            </div>

            {/* Primary Pill CTA */}
            <div className="mt-9">
              <BlobButton
                to="/book-appointment"
                className="w-full px-8 py-4 text-base font-semibold shadow-lg shadow-[#116D82]/25 sm:w-auto"
              >
                <Calendar className="h-5 w-5" />
                Book Appointment
                <ArrowRight className="h-5 w-5" />
              </BlobButton>
            </div>
          </div>

          {/* Bottom Carousel Dots */}
          <div className="mt-10 flex justify-center gap-2 lg:justify-start">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Hero slide ${idx + 1}`}
                onClick={() => setHeroIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${heroIndex === idx
                  ? 'w-7 bg-[#0E6278]'
                  : 'w-2.5 bg-sky-300 hover:bg-sky-400'
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. ABOUT SMILIX DENTAL + MISSION & VISION (3-Column Section) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-7 rounded-[24px] bg-white p-5 shadow-sm sm:gap-10 sm:rounded-[28px] sm:p-10 lg:grid-cols-12">
          {/* Left: Auto-playing Clinic Video */}
          <div className="relative lg:col-span-4">
            <div className="overflow-hidden rounded-2xl bg-white shadow-md">
              <video
                src="/videos/smilix-about.mp4"
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                disablePictureInPicture
                className="pointer-events-none h-60 w-full origin-center scale-[1.12] object-cover sm:h-80"
              />
            </div>
          </div>

          {/* Middle: About Copy */}
          <div className="text-center lg:col-span-4 lg:text-left">
            <span className="text-xs font-bold tracking-wider text-[#147B8C] uppercase sm:text-sm">
              About Smilix Dental
            </span>
            <h2 className="mt-2 text-2xl font-extrabold leading-snug text-[#0B253A] sm:text-3xl">
              Your Trusted Dental Care Partner in Navalur, Chennai
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
              At Smilix Dental Multispeciality Hospital, we are committed to providing
              world-class dental care with advanced technology, experienced specialists
              and a patient-first approach.
            </p>
            <div className="mt-5 flex justify-center sm:mt-6 lg:justify-start">
              <BlobButton
                to="/about"
                variant="outline"
                className="px-6 py-3 text-sm font-bold"
              >
                Know More <ArrowRight className="h-4 w-4" />
              </BlobButton>
            </div>
          </div>

          {/* Right: Mission & Vision */}
          <div className="space-y-6 border-t border-slate-100 pt-6 sm:space-y-8 sm:pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#0EA5E9]">
                <Target className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#0B253A]">Our Mission</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  To deliver exceptional dental care for every smile.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#147B8C]">
                <Binoculars className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#0B253A]">Our Vision</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  To be the most trusted dental hospital in India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR TREATMENTS — Comprehensive Dental Solutions */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-12">
        <div className="rounded-[24px] bg-white p-5 shadow-sm sm:rounded-[28px] sm:p-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 text-xs font-bold tracking-wider text-[#147B8C] uppercase sm:text-sm">
              <span className="h-px w-8 bg-sky-200" />
              <span>Our Treatments</span>
              <span className="h-px w-8 bg-sky-200" />
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0B253A] sm:text-4xl">
              Comprehensive Dental Solutions
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {treatments.map((t) => (
              <div
                key={t._id || t.slug}
                className="treatment-curtain-card group flex flex-col justify-between rounded-[20px] border border-sky-200 bg-white p-5 text-center shadow-sm hover:-translate-y-1 hover:border-[#0B253A] hover:shadow-xl"
              >
                <div>
                  <Link
                    to={`/treatments/${t.slug}`}
                    className="image-sheen block aspect-[4/3] w-full overflow-hidden rounded-xl bg-sky-50"
                  >
                    <img
                      src={t.image}
                      alt={t.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <Link to={`/treatments/${t.slug}`}>
                    <h3 className="mt-4 text-base font-bold leading-snug text-[#0B253A] transition-colors duration-300 group-hover:text-white">
                      {t.title}
                    </h3>
                  </Link>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600 transition-colors duration-300 group-hover:text-sky-100">
                    {t.shortDescription}
                  </p>
                </div>

                <BlobButton
                  to={`/book-appointment?treatment=${encodeURIComponent(t.title)}`}
                  variant="outline"
                  className="mt-4 px-4 py-2 text-xs font-bold"
                >
                  Book Now <ArrowRight className="h-3.5 w-3.5" />
                </BlobButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR EXPERT DOCTORS — Meet Our Specialists */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <div className="rounded-[24px] bg-white p-5 shadow-sm sm:rounded-[28px] sm:p-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 text-xs font-bold tracking-wider text-[#147B8C] uppercase sm:text-sm">
              <span className="h-px w-8 bg-sky-200" />
              <span>Our Expert Doctors</span>
              <span className="h-px w-8 bg-sky-200" />
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0B253A] sm:text-4xl">
              Meet Our Specialists
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {doctors.map((doc) => (
              <div
                key={doc._id || doc.slug}
                className="flex flex-col justify-between rounded-2xl border border-sky-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <div className="image-sheen h-64 overflow-hidden rounded-xl bg-sky-50">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-[#0B253A]">
                    {doc.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    {doc.qualification}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0EA5E9]">
                    {doc.specialization}
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-600">
                    <Calendar className="h-4 w-4 text-[#147B8C]" />
                    <span>Consultation: {doc.availabilityDays}</span>
                  </div>
                </div>

                <BlobButton
                  to={`/book-appointment?doctor=${encodeURIComponent(doc.name)}`}
                  className="mt-5 w-full px-5 py-3 text-sm font-semibold"
                >
                  Book Appointment
                </BlobButton>
              </div>
            ))}

            {/* Promo Card: Expert Care. Beautiful Smiles. */}
            <div className="relative flex flex-col items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#E6F4FA] to-[#D4EEFA] p-6 text-center sm:items-start sm:p-8 sm:text-left">
              <svg
                viewBox="0 0 100 100"
                fill="none"
                className="pointer-events-none absolute -bottom-4 -right-6 h-44 w-44 opacity-35"
                aria-hidden="true"
              >
                <path
                  d="M30 16C20 16 14 25 14 36C14 48 20 56 24 68C27 77 28 88 35 88C41 88 43 78 50 78C57 78 59 88 65 88C72 88 73 77 76 68C80 56 86 48 86 36C86 25 80 16 70 16C62 16 57 20 50 20C43 20 38 16 30 16Z"
                  stroke="#0EA5E9"
                  strokeWidth="4"
                />
              </svg>

              <div className="relative z-10">
                <h3 className="text-2xl font-extrabold leading-snug text-[#0B253A]">
                  Expert Care.
                  <br />
                  Beautiful Smiles.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  Book an appointment with our specialists today for personalized,
                  pain-free dental care!
                </p>
              </div>

              <BlobButton
                to="/doctors"
                className="relative z-10 mt-6 w-fit px-6 py-3 text-sm font-semibold shadow-sm"
              >
                View All Doctors <ArrowRight className="h-4 w-4" />
              </BlobButton>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FULL-WIDTH ANIMATED PATIENT REVIEWS MARQUEE (Left-to-Right) */}
      <section className="w-full overflow-hidden py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <div className="inline-flex items-center gap-3 text-xs font-bold tracking-wider text-[#147B8C] uppercase sm:text-sm">
            <span className="h-px w-8 bg-sky-200" />
            <span>What Our Patients Say</span>
            <span className="h-px w-8 bg-sky-200" />
          </div>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0B253A] sm:text-4xl">
            Trusted by Thousands
          </h2>

          {/* Dribbble-Inspired Arced 5-Star Animated Trust Badge Above Reviews */}
          <div className="star-arc-group mx-auto mt-5 inline-flex flex-col items-center rounded-2xl border border-sky-100 bg-white px-5 py-3.5 shadow-sm sm:mt-6 sm:px-7 sm:py-4">
            <div className="flex items-center gap-2.5 pb-1">
              {[
                { y: '5px', rot: '-10deg' },
                { y: '1px', rot: '-5deg' },
                { y: '-3px', rot: '0deg' },
                { y: '1px', rot: '5deg' },
                { y: '5px', rot: '10deg' },
              ].map((pos, i) => (
                <Star
                  key={i}
                  style={{
                    '--star-idx': i,
                    '--star-y': pos.y,
                    '--star-rot': pos.rot,
                  }}
                  className="star-arc-item h-7 w-7 fill-[#F5B82E] text-[#F5B82E] drop-shadow-sm"
                />
              ))}
            </div>
            <p className="mt-1.5 text-sm font-bold text-[#0B253A]">
              4.9 / 5.0 Google Rating{' '}
              <span className="font-medium text-slate-500">
                &bull; Verified Patient Reviews
              </span>
            </p>
          </div>
        </div>

        <div className="mt-7 w-full overflow-hidden sm:mt-10">
          <div className="animate-marquee-ltr flex gap-4 px-4 sm:gap-6">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="review-card flex w-[280px] shrink-0 flex-col justify-between rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:w-[420px] sm:p-6"
              >
                {/* Profile Picture & Name ABOVE */}
                <div className="flex items-center gap-3.5 border-b border-slate-100 pb-4">
                  {item.avatar ? (
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="h-12 w-12 shrink-0 rounded-full border border-sky-100 object-cover"
                    />
                  ) : (
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white"
                      style={{ backgroundColor: item.avatarBg || '#0E6278' }}
                    >
                      {item.initial || item.name[0]}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-base font-bold text-[#0B253A]">
                      {item.name}
                    </div>
                    <div className="mt-0.5 flex items-center gap-2">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            style={{ '--star-idx': i }}
                            className={`review-star-item h-4 w-4 ${i < item.rating
                              ? 'fill-current text-amber-400'
                              : 'text-slate-300'
                              }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-medium text-slate-400">
                        {item.date}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Review Text BELOW in Double Quotations */}
                <p className="mt-4 line-clamp-4 text-[15px] leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLINIC TIMINGS, EMERGENCY CONTACT & FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-6 sm:pb-20 sm:pt-6">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Clinic Timings & Emergency Contact */}
          <div className="flex flex-col justify-center rounded-2xl bg-[#E8F6FC] p-6 shadow-sm sm:p-10 lg:col-span-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#147B8C] shadow-sm">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#0B253A]">
                  Clinic Timings
                </h3>
                <p className="mt-1.5 text-sm font-medium text-slate-700 sm:text-base">
                  Mon – Sat : 9:30 AM – 8:30 PM
                </p>
                <p className="text-sm font-medium text-slate-700 sm:text-base">
                  Sunday : 10:00 AM – 2:00 PM
                </p>
              </div>
            </div>

            <div className="my-5 h-px bg-sky-200/80 sm:my-6" />

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#147B8C] shadow-sm">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#0B253A]">
                  Emergency Contact
                </h3>
                <div className="mt-1.5 flex flex-wrap gap-x-6 gap-y-1">
                  <a
                    href="tel:+917550320327"
                    className="text-lg font-extrabold text-[#0B253A] hover:text-[#0E6278] sm:text-xl"
                  >
                    +91 75503 20327
                  </a>
                  <a
                    href="tel:+917550326555"
                    className="text-lg font-bold text-[#147B8C] hover:text-[#0E6278] sm:text-xl"
                  >
                    +91 75503 26555
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Ready for a Healthier Smile? */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#E6F4FA] to-[#D6EFFA] p-6 text-center shadow-sm sm:flex-row sm:items-center sm:p-10 sm:text-left lg:col-span-6">
            <div className="relative z-10 sm:w-3/5">
              <h3 className="text-2xl font-extrabold leading-snug text-[#0E6278] sm:text-3xl">
                Ready for a
                <br />
                Healthier Smile?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                Book your appointment now and take the first step towards a brighter
                smile.
              </p>
              <div className="mt-5 flex justify-center sm:mt-6 sm:justify-start">
                <BlobButton
                  to="/book-appointment"
                  className="px-7 py-3.5 text-base font-semibold shadow-sm"
                >
                  Book Appointment <ArrowRight className="h-5 w-5" />
                </BlobButton>
              </div>
            </div>

            <div className="mt-6 sm:mt-0 sm:w-2/5">
              <img
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80"
                alt="Happy Dental Patient"
                className="mx-auto h-52 w-52 rounded-2xl object-cover object-top shadow-md sm:h-56 sm:w-full"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
