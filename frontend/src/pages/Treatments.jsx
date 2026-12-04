import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import api from '../api/api';
import BlobButton from '../components/BlobButton';

export default function Treatments() {
  const [treatments, setTreatments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/treatments')
      .then((res) => setTreatments(res.data?.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-sky-50 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <span className="text-sm font-bold tracking-wider text-teal-600 uppercase">
            Specialized Dental Care
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            Our Dental Treatments
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
            Explore our 8 core multispeciality treatments—each backed by digital
            diagnostics, experienced MDS specialists, and gentle clinical care.
          </p>
        </div>
      </section>

      {/* Treatments List */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-teal-600 border-t-transparent" />
          </div>
        ) : (
          <div className="space-y-10">
            {treatments.map((treatment, idx) => (
              <div
                key={treatment._id || treatment.slug}
                className="grid grid-cols-1 items-center gap-8 rounded-[24px] border border-teal-600/20 bg-white p-6 shadow-sm transition hover:border-teal-600/50 hover:shadow-lg lg:grid-cols-12 lg:p-8"
              >
                <div
                  className={`image-sheen overflow-hidden rounded-2xl bg-white lg:col-span-5 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={treatment.image}
                    alt={treatment.title}
                    className="h-64 w-full object-cover object-center sm:h-72"
                  />
                </div>

                <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700">
                      0{idx + 1} / Specialty
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-teal-600" />
                      {treatment.duration}
                    </span>
                  </div>

                  <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {treatment.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {treatment.fullDescription}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {(treatment.benefits || []).map((b) => (
                      <div key={b} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <BlobButton
                      to={`/book-appointment?treatment=${encodeURIComponent(treatment.title)}`}
                      className="px-6 py-3 text-sm font-semibold"
                    >
                      Book Appointment
                      <ArrowRight className="h-4 w-4" />
                    </BlobButton>
                    <BlobButton
                      to={`/treatments/${treatment.slug}`}
                      variant="outline"
                      className="px-6 py-3 text-sm font-semibold"
                    >
                      View Procedure Details
                    </BlobButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
