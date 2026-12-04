import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { SmilixToothLogo } from './Navbar';

const FOOTER_SERVICES = [
  { label: 'Root Canal Treatment (RCT)', slug: 'root-canal-treatment' },
  { label: 'Crowns and Bridges', slug: 'crowns-and-bridges' },
  { label: 'Tooth Fillings', slug: 'tooth-fillings' },
  { label: 'Tooth Extraction', slug: 'tooth-extraction' },
  { label: 'Dentures', slug: 'dentures' },
  { label: 'Dental Implants', slug: 'dental-implants' },
  { label: 'Braces & Aligners', slug: 'braces-and-aligners' },
  { label: 'Laser Dentistry', slug: 'laser-dentistry' },
  { label: 'Kids Dentistry', slug: 'kids-dentistry' },
  { label: 'Teeth Cleaning', slug: 'teeth-cleaning' },
  { label: 'Teeth Whitening', slug: 'teeth-whitening' },
  { label: 'Smile Makeover', slug: 'smile-makeover' },
  { label: 'Cosmetic Dentistry', slug: 'cosmetic-dentistry' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0A4A63] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-3">
            <Link to="/" className="flex items-center gap-3">
              <SmilixToothLogo light />
              <div>
                <span className="block text-2xl font-extrabold leading-none text-white">
                  Smilix
                </span>
                <span className="mt-0.5 block text-xs font-medium text-sky-100">
                  crafting healthy smiles
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm font-medium text-sky-200">
              Healthy Smile. Happy Life.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-sky-100/80">
              Precision digital dentistry, pain-free root canals, implants, and family
              dental care in Thazhambur (Navalur), Chennai.
            </p>
            <Link
              to="/admin/login"
              className="mt-4 inline-block text-xs font-semibold text-sky-300 hover:text-white hover:underline"
            >
              Admin Portal &rarr;
            </Link>
          </div>

          {/* Column 2: All Available Services */}
          <div className="lg:col-span-4">
            <h3 className="text-base font-bold text-white">Our Services</h3>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-sky-100 sm:flex sm:flex-row sm:gap-10 sm:text-sm">
              <div className="flex flex-col gap-2.5">
                {FOOTER_SERVICES.slice(0, 7).map((service) => (
                  <Link
                    key={service.slug}
                    to={`/treatments/${service.slug}`}
                    className="transition hover:text-white hover:underline"
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-2.5">
                {FOOTER_SERVICES.slice(7).map((service) => (
                  <Link
                    key={service.slug}
                    to={`/treatments/${service.slug}`}
                    className="transition hover:text-white hover:underline"
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Follow Us (5 animated icons in a straight line) */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-white">Follow Us</h3>
            <div className="mt-4 flex flex-nowrap items-center gap-2.5">
              <a
                href="https://www.instagram.com/smilixdental/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="@smilixdental on Instagram"
                style={{ '--icon-color': '#DD2A7B' }}
                className="icon-anim icon-fill"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/p/Smilix-Dental-Multispeciality-Dental-Clinic-61590046692817/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Smilix Dental on Facebook"
                style={{ '--icon-color': '#1877F2' }}
                className="icon-anim icon-enter"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.youtube.com/@Smilix-o6n"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                title="Smilix Dental on YouTube"
                style={{ '--icon-color': '#FF0000' }}
                className="icon-anim icon-expand"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="mailto:info@smilixdental.com"
                aria-label="Email Smilix Dental"
                title="Email info@smilixdental.com"
                style={{ '--icon-color': '#0EA5E9' }}
                className="icon-anim icon-collapse"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="tel:+917550320327"
                aria-label="Call Smilix Dental"
                title="Call +91 75503 20327"
                style={{ '--icon-color': '#10B981' }}
                className="icon-anim icon-rotate"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 4: Location, Phone & Email */}
          <div className="space-y-3 text-sm text-sky-100 lg:col-span-2">
            <h3 className="text-base font-bold text-white">Clinic Info</h3>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
              <span>1st Floor, Thazhambur (Navalur), Chennai</span>
            </div>
            <div className="space-y-1 pl-6 font-semibold text-white">
              <a href="tel:+917550320327" className="block hover:text-sky-200">
                +91 75503 20327
              </a>
              <a href="tel:+917550326555" className="block hover:text-sky-200">
                +91 75503 26555
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-sky-300" />
              <a
                href="mailto:info@smilixdental.com"
                className="truncate hover:text-white hover:underline"
              >
                info@smilixdental.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#073547] py-4 text-xs text-sky-100/80 sm:text-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>
            &copy; {new Date().getFullYear()} Smilix Dental Multispeciality Hospital. All
            Rights Reserved.
          </span>
          <span>
            Designed with <span className="text-rose-400">&hearts;</span> for Healthy
            Smiles
          </span>
        </div>
      </div>
    </footer>
  );
}
