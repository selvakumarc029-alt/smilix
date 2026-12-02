import { useState } from 'react';
import {
  CheckCircle2,
  Facebook,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import api from '../api/api';
import BlobButton from '../components/BlobButton';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const res = await api.post('/contact', form);
      setSuccessMsg(
        res.data?.message || 'Thank you for reaching out! We will contact you shortly.'
      );
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message || 'Unable to send message. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="bg-sky-50 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <span className="text-sm font-bold tracking-wider text-teal-600 uppercase">
            Contact Us
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            Visit Smilix Dental, Navalur
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
            Have a dental question or need directions to our Navalur, Chennai hospital?
            Reach out via phone, WhatsApp, or the form below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* Animated Social & Quick-Connect Icons Row */}
        <div className="flex flex-wrap items-center justify-center gap-4 rounded-[20px] border border-sky-100 bg-sky-50/50 px-6 py-5">
          <span className="text-sm font-bold text-[#0B253A]">Connect With Us:</span>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.instagram.com/smilixdental/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="@smilixdental on Instagram"
              style={{ '--icon-color': '#DD2A7B' }}
              className="icon-anim icon-anim--light icon-fill"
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
              className="icon-anim icon-anim--light icon-enter"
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
              className="icon-anim icon-anim--light icon-expand"
            >
              <Youtube className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/917550320327"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="Chat on WhatsApp"
              style={{ '--icon-color': '#25D366' }}
              className="icon-anim icon-anim--light icon-collapse"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href="mailto:care@smilixdental.com"
              aria-label="Email"
              title="Email care@smilixdental.com"
              style={{ '--icon-color': '#0EA5E9' }}
              className="icon-anim icon-anim--light icon-collapse"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="tel:+917550320327"
              aria-label="Call"
              title="Call +91 75503 20327"
              style={{ '--icon-color': '#0E6278' }}
              className="icon-anim icon-anim--light icon-rotate"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Form + Google Map */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="rounded-[24px] border border-sky-100 bg-sky-50/60 p-8">
            <h2 className="text-2xl font-extrabold text-slate-900">Send Us a Message</h2>
            <p className="mt-1 text-sm text-slate-600">
              Our patient care coordinator will respond within a few hours.
            </p>

            {successMsg && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-sky-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600"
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
                    className="w-full rounded-xl border border-sky-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-sky-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Treatment Inquiry"
                    className="w-full rounded-xl border border-sky-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Message *
                </label>
                <textarea
                  name="message"
                  rows="4"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  className="w-full rounded-xl border border-sky-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600"
                />
              </div>

              <BlobButton
                type="submit"
                disabled={submitting}
                className="w-full px-6 py-3.5 text-sm font-semibold"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Sending...' : 'Send Message'}
              </BlobButton>
            </form>
          </div>

          <div className="overflow-hidden rounded-[24px] border border-sky-100 shadow-sm">
            <iframe
              title="Smilix Dental Multispeciality Hospital Thazhambur Navalur Chennai"
              src="https://www.google.com/maps?q=Thazhambur,Navalur,Chennai,Tamil+Nadu&output=embed"
              className="h-full min-h-[420px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
