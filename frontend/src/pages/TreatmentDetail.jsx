import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import api from '../api/api';
import BlobButton from '../components/BlobButton';

export default function TreatmentDetail() {
  const { slug } = useParams();
  const [treatment, setTreatment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .get(`/treatments/${slug}`)
      .then((res) => setTreatment(res.data?.data))
      .catch(() => setError('Treatment details could not be found.'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-teal-600 border-t-transparent" />
      </div>
    );
  }

  if (error || !treatment) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">{error}</h1>
        <Link
          to="/treatments"
          className="mt-4 inline-flex items-center gap-2 text-teal-600 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to All Treatments
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <section className="bg-sky-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            to="/treatments"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            <ArrowLeft className="h-4 w-4" /> All Treatments
          </Link>
          <h1 className="mt-4 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            {treatment.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            {treatment.shortDescription}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="image-sheen overflow-hidden rounded-[24px] border border-sky-100 shadow-md">
            <img
              src={treatment.image}
              alt={treatment.title}
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>

          <h2 className="mt-8 text-2xl font-extrabold text-slate-900">
            Overview &amp; Clinical Approach
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {treatment.fullDescription}
          </p>

          <h3 className="mt-8 text-xl font-bold text-slate-900">Key Benefits</h3>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(treatment.benefits || []).map((benefit) => (
              <div
                key={benefit}
                className="flex items-start gap-2.5 rounded-2xl border border-sky-100 bg-sky-50/50 p-4 text-sm text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          {treatment.procedureSteps?.length > 0 && (
            <>
              <h3 className="mt-10 text-xl font-bold text-slate-900">
                Step-by-Step Procedure
              </h3>
              <div className="mt-4 space-y-3">
                {treatment.procedureSteps.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-sm font-semibold text-slate-800">{step}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-28 rounded-[24px] border border-teal-600/25 bg-sky-50 p-7 shadow-sm">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-teal-700 uppercase">
              <Sparkles className="h-4 w-4" /> Treatment Summary
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-slate-900">
              {treatment.title}
            </h3>
            <div className="mt-4 flex items-center gap-2 text-sm font-medium text-slate-700">
              <Clock className="h-4 w-4 text-teal-600" />
              <span>Typical Duration: {treatment.duration}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Ready to consult our specialist at Smilix Dental, Navalur? Book your
              appointment online and receive an instant booking reference.
            </p>
            <BlobButton
              to={`/book-appointment?treatment=${encodeURIComponent(treatment.title)}`}
              className="mt-6 w-full px-6 py-4 text-base font-semibold"
            >
              Book Appointment
              <ArrowRight className="h-5 w-5" />
            </BlobButton>
          </div>
        </aside>
      </section>
    </div>
  );
}
