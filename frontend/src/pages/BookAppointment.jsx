import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CalendarCheck2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
  Smile,
  Stethoscope,
} from 'lucide-react';
import api from '../api/api';
import BlobButton from '../components/BlobButton';

const TIME_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
  '07:00 PM',
];

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function BookAppointment() {
  const [searchParams] = useSearchParams();
  const todayStr = getTodayDateString();

  const [treatments, setTreatments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    patientName: '',
    phone: '',
    email: '',
    treatment: searchParams.get('treatment') || '',
    doctor: searchParams.get('doctor') || '',
    appointmentDate: todayStr,
    appointmentTime: '10:30 AM',
    message: '',
  });

  const [btnState, setBtnState] = useState('idle'); // 'idle' | 'loading' | 'success'
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    api
      .get('/treatments')
      .then((res) => setTreatments(res.data?.data || []))
      .catch(() => {});
    api
      .get('/doctors')
      .then((res) => setDoctors(res.data?.data || []))
      .catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    // Client-side validation
    if (form.patientName.trim().length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[+\d\s()-]{8,18}$/.test(form.phone.trim())) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!form.treatment) {
      setErrorMsg('Please select a dental treatment.');
      return;
    }
    if (form.appointmentDate < todayStr) {
      setErrorMsg('Past dates cannot be booked. Please select today or a future date.');
      return;
    }

    setBtnState('loading');
    try {
      const [res] = await Promise.all([
        api.post('/appointments', form),
        new Promise((resolve) => setTimeout(resolve, 950)),
      ]);
      if (res.data?.success) {
        setBtnState('success');
        setTimeout(() => {
          setConfirmedBooking(res.data.data);
          setBtnState('idle');
        }, 850);
      } else {
        setBtnState('idle');
      }
    } catch (err) {
      setBtnState('idle');
      setErrorMsg(
        err.response?.data?.message ||
          'Could not complete booking. Please check your details and try again.'
      );
    }
  };

  const handleBookAnother = () => {
    setConfirmedBooking(null);
    setForm({
      patientName: '',
      phone: '',
      email: '',
      treatment: '',
      doctor: '',
      appointmentDate: todayStr,
      appointmentTime: '10:30 AM',
      message: '',
    });
  };

  return (
    <div className="bg-sky-50/50 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 text-sm font-bold tracking-wider text-teal-600 uppercase">
            <CalendarCheck2 className="h-4 w-4" /> Online Appointment
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            Book Your Dental Visit
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Schedule a consultation at Smilix Dental Multispeciality Hospital, Navalur,
            Chennai and receive an instant booking reference.
          </p>
        </div>

        {confirmedBooking ? (
          /* BOOKING CONFIRMATION CARD */
          <div className="mx-auto mt-10 max-w-2xl rounded-[24px] border border-teal-500/30 bg-white p-8 shadow-xl animate-fade-up">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
                Appointment Request Confirmed!
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Your appointment has been saved. Please keep your Booking ID for reference.
              </p>

              <div className="mt-5 rounded-2xl border border-teal-200 bg-sky-50 px-6 py-3">
                <span className="block text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Booking Reference ID
                </span>
                <span className="text-2xl font-extrabold tracking-wide text-teal-700">
                  {confirmedBooking.bookingId}
                </span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-5 text-sm sm:grid-cols-2">
              <div>
                <span className="text-xs font-semibold text-slate-500">Patient Name</span>
                <p className="font-bold text-slate-900">{confirmedBooking.patientName}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500">Phone Number</span>
                <p className="font-bold text-slate-900">{confirmedBooking.phone}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500">Email Address</span>
                <p className="font-bold text-slate-900">{confirmedBooking.email}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500">Status</span>
                <p className="inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-800">
                  {confirmedBooking.status}
                </p>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500">Treatment</span>
                <p className="font-bold text-teal-700">{confirmedBooking.treatment}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500">Doctor</span>
                <p className="font-bold text-slate-900">{confirmedBooking.doctor}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500">Date</span>
                <p className="font-bold text-slate-900">
                  {confirmedBooking.appointmentDate}
                </p>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500">Time Slot</span>
                <p className="font-bold text-slate-900">
                  {confirmedBooking.appointmentTime}
                </p>
              </div>
              {confirmedBooking.message && (
                <div className="sm:col-span-2">
                  <span className="text-xs font-semibold text-slate-500">Notes</span>
                  <p className="text-slate-700">{confirmedBooking.message}</p>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <BlobButton
                type="button"
                onClick={handleBookAnother}
                className="px-6 py-3 text-sm font-semibold"
              >
                Book Another Appointment
              </BlobButton>
              <BlobButton
                to="/"
                variant="outline"
                className="px-6 py-3 text-sm font-semibold"
              >
                Return to Home
              </BlobButton>
            </div>
          </div>
        ) : (
          /* BOOKING FORM */
          <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSubmit}
              className="rounded-[24px] border border-teal-600/20 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
            >
              <h2 className="text-xl font-bold text-slate-900">Patient &amp; Visit Details</h2>

              {errorMsg && (
                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                  {errorMsg}
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Patient Name *
                  </label>
                  <input
                    type="text"
                    name="patientName"
                    required
                    value={form.patientName}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98400 XXXXX"
                    className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="patient@example.com"
                    className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Select Treatment *
                  </label>
                  <select
                    name="treatment"
                    required
                    value={form.treatment}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:bg-white"
                  >
                    <option value="">-- Choose Treatment --</option>
                    {treatments.map((t) => (
                      <option key={t._id || t.slug} value={t.title}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Select Doctor (Optional)
                  </label>
                  <select
                    name="doctor"
                    value={form.doctor}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:bg-white"
                  >
                    <option value="">Any Available Specialist</option>
                    {doctors.map((d) => (
                      <option key={d._id || d.slug} value={d.name}>
                        {d.name} ({d.specialization})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Appointment Date *
                  </label>
                  <input
                    type="date"
                    name="appointmentDate"
                    required
                    min={todayStr}
                    value={form.appointmentDate}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:bg-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Preferred Appointment Time *
                  </label>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, appointmentTime: slot }))
                        }
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                          form.appointmentTime === slot
                            ? 'border-teal-600 bg-teal-600 text-white shadow-sm'
                            : 'border-sky-200 bg-sky-50/50 text-slate-700 hover:border-teal-400'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    name="message"
                    rows="3"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share any symptoms, tooth pain, or preferences..."
                    className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="mt-7 flex justify-center">
                <button
                  type="submit"
                  disabled={btnState !== 'idle'}
                  aria-label="Confirm Appointment"
                  className={`relative flex h-14 items-center justify-center overflow-hidden rounded-full font-bold transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    btnState === 'loading'
                      ? 'w-14 bg-white shadow-md'
                      : btnState === 'success'
                      ? 'w-full bg-[#0EA5E9] text-white shadow-lg shadow-[#0EA5E9]/30'
                      : 'w-full bg-[#0E6278] text-white shadow-lg shadow-[#0E6278]/25 hover:bg-[#0B4F61]'
                  }`}
                >
                  {btnState === 'idle' && (
                    <span className="inline-flex items-center gap-2 text-base">
                      <CalendarCheck2 className="h-5 w-5" />
                      Confirm Appointment
                    </span>
                  )}

                  {btnState === 'loading' && (
                    <svg
                      viewBox="0 0 56 56"
                      className="h-14 w-14"
                      aria-hidden="true"
                    >
                      <circle
                        cx="28"
                        cy="28"
                        r="24"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="3.5"
                      />
                      <circle
                        cx="28"
                        cy="28"
                        r="24"
                        fill="none"
                        stroke="#0EA5E9"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray="150.8"
                        strokeDashoffset="150.8"
                        className="confirm-ring-svg"
                      />
                    </svg>
                  )}

                  {btnState === 'success' && (
                    <Check className="confirm-check-icon h-7 w-7 stroke-[3] text-white" />
                  )}
                </button>
              </div>
            </form>

            {/* Right 4-Step Dental Process Timeline */}
            <aside className="flex lg:col-span-5">
              <div className="relative flex w-full flex-col justify-between gap-8 rounded-[24px] border border-sky-100 bg-white p-7 shadow-sm sm:p-10">
                {/* Vertical Connecting Line */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-16 left-[59px] top-16 w-px bg-teal-600/30 sm:left-[75px]"
                />

                {[
                  {
                    step: 1,
                    icon: ClipboardCheck,
                    title: 'Book Your Consultation',
                    desc: 'Begin your journey with a seamless appointment experience. Our team ensures a warm welcome and smooth onboarding.',
                  },
                  {
                    step: 2,
                    icon: Stethoscope,
                    title: 'Expert Diagnosis & Guidance',
                    desc: 'Comprehensive evaluation by experienced dental specialists. Clear insights and honest advice tailored to your needs.',
                  },
                  {
                    step: 3,
                    icon: ShieldCheck,
                    title: 'Personalized Treatment Plan',
                    desc: 'A carefully crafted plan designed for your smile goals. Combining advanced technology with precision-driven care.',
                  },
                  {
                    step: 4,
                    icon: Smile,
                    title: 'Achieve Your Confident Smile',
                    desc: 'Experience comfortable treatment and lasting results. Walk away with a healthy, radiant, and confident smile.',
                  },
                ].map((item) => (
                  <div key={item.step} className="process-step group relative flex cursor-pointer items-start gap-5">
                    <div className="relative shrink-0">
                      <div className="process-icon-box flex h-16 w-16 items-center justify-center rounded-2xl border border-teal-600/40 bg-white text-[#0E6278] shadow-sm sm:h-[72px] sm:w-[72px]">
                        <item.icon className="h-7 w-7 sm:h-8 sm:w-8" />
                      </div>
                      <span className="absolute -right-2 -top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#0E6278] text-xs font-bold text-white shadow transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#0EA5E9]">
                        {item.step}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold text-[#0B253A] transition-colors duration-300 group-hover:text-[#0E6278] sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
