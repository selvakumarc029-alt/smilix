import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Calendar, Clock, Stethoscope } from 'lucide-react';
import api from '../api/api';
import BlobButton from '../components/BlobButton';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/doctors')
      .then((res) => setDoctors(res.data?.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-white">
      <section className="bg-sky-50 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <span className="text-sm font-bold tracking-wider text-teal-600 uppercase">
            Meet Our Specialists
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            Experienced MDS Doctors
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
            Our multispeciality team brings decades of combined clinical expertise across
            implantology, endodontics, orthodontics, and pediatric dentistry.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-teal-600 border-t-transparent" />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {doctors.map((doc) => (
              <div
                key={doc._id || doc.slug}
                className="flex flex-col overflow-hidden rounded-[24px] border border-teal-600/20 bg-white shadow-sm transition hover:border-teal-600/50 hover:shadow-lg sm:flex-row"
              >
                <div className="image-sheen shrink-0 sm:w-56">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="h-64 w-full object-cover object-top sm:h-full"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
                        <Award className="h-3.5 w-3.5" />
                        {doc.experienceYears}+ Years Experience
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-extrabold text-slate-900">
                      {doc.name}
                    </h2>
                    <p className="text-sm font-semibold text-teal-600">
                      {doc.qualification}
                    </p>
                    <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-sky-700">
                      <Stethoscope className="h-4 w-4 shrink-0" />
                      {doc.specialization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{doc.bio}</p>

                    <div className="mt-4 space-y-1.5 rounded-xl bg-sky-50/70 p-3 text-xs text-slate-700">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-teal-600" />
                        <span>
                          <strong>Days:</strong> {doc.availabilityDays}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-teal-600" />
                        <span>
                          <strong>Hours:</strong> {doc.consultationHours}
                        </span>
                      </div>
                    </div>
                  </div>

                  <BlobButton
                    to={`/book-appointment?doctor=${encodeURIComponent(doc.name)}`}
                    className="mt-5 w-full px-5 py-3 text-sm font-semibold"
                  >
                    Book Appointment
                    <ArrowRight className="h-4 w-4" />
                  </BlobButton>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
