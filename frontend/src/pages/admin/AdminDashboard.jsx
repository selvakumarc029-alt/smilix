import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Eye,
  Mail,
  Plus,
  Search,
  Sparkles,
  Stethoscope,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import api from '../../api/api';
import AdminLayout from '../../components/AdminLayout';

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

const STATUS_BADGE = {
  Pending: 'bg-amber-100 text-amber-800',
  Confirmed: 'bg-sky-100 text-sky-800',
  Completed: 'bg-emerald-100 text-emerald-800',
  Cancelled: 'bg-rose-100 text-rose-800',
};

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [services, setServices] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    Pending: 0,
    Confirmed: 0,
    Completed: 0,
    Cancelled: 0,
  });

  const [activeTab, setActiveTab] = useState('overview');
  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  // Add Doctor Form State
  const [docForm, setDocForm] = useState({
    name: '',
    qualification: '',
    experienceYears: '',
    specialization: '',
    availabilityDays: 'Mon – Sat',
    consultationHours: '10:00 AM – 2:00 PM & 4:30 PM – 8:00 PM',
    bio: '',
  });
  const [docImageFile, setDocImageFile] = useState(null);
  const [docImagePreview, setDocImagePreview] = useState('');
  const [docMsg, setDocMsg] = useState({ type: '', text: '' });
  const [savingDoc, setSavingDoc] = useState(false);

  // Add Service Form State
  const [serviceForm, setServiceForm] = useState({
    title: '',
    shortDescription: '',
    fullDescription: '',
    duration: '30 - 60 mins',
  });
  const [benefitInput, setBenefitInput] = useState('');
  const [benefitsList, setBenefitsList] = useState([]);
  const [stepInput, setStepInput] = useState('');
  const [stepsList, setStepsList] = useState([]);
  const [serviceImageFile, setServiceImageFile] = useState(null);
  const [serviceImagePreview, setServiceImagePreview] = useState('');
  const [serviceMsg, setServiceMsg] = useState({ type: '', text: '' });
  const [savingService, setSavingService] = useState(false);

  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (dateFilter) params.date = dateFilter;
      if (statusFilter !== 'All') params.status = statusFilter;

      const res = await api.get('/appointments', { params });
      setAppointments(res.data?.data || []);
      if (res.data?.stats) setStats(res.data.stats);
    } catch (err) {
      console.error('Failed to fetch appointments', err);
    } finally {
      setLoading(false);
    }
  }, [search, dateFilter, statusFilter]);

  const fetchInquiries = useCallback(async () => {
    try {
      const res = await api.get('/contact');
      setInquiries(res.data?.data || []);
    } catch {
      // ignore
    }
  }, []);

  const fetchDoctors = useCallback(async () => {
    try {
      const res = await api.get('/doctors');
      setDoctors(res.data?.data || []);
    } catch {
      // ignore
    }
  }, []);

  const fetchServices = useCallback(async () => {
    try {
      const res = await api.get('/treatments');
      setServices(res.data?.data || []);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    fetchAppointments();
    fetchInquiries();
    fetchDoctors();
    fetchServices();
  }, [fetchAppointments, fetchInquiries, fetchDoctors, fetchServices]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.patch(`/appointments/${id}/status`, { status: newStatus });
      fetchAppointments();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status.');
    }
  };

  const handleDeleteAppointment = async (id, bookingId) => {
    if (!window.confirm(`Delete appointment ${bookingId}?`)) return;
    try {
      await api.delete(`/appointments/${id}`);
      fetchAppointments();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete appointment.');
    }
  };

  const handleDocImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocImageFile(file);
    setDocImagePreview(URL.createObjectURL(file));
  };

  const handleServiceImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setServiceImageFile(file);
    setServiceImagePreview(URL.createObjectURL(file));
  };

  const handleAddBenefit = () => {
    const trimmed = benefitInput.trim();
    if (!trimmed) return;
    setBenefitsList((prev) => [...prev, trimmed]);
    setBenefitInput('');
  };

  const handleAddStep = () => {
    const trimmed = stepInput.trim();
    if (!trimmed) return;
    setStepsList((prev) => [...prev, trimmed]);
    setStepInput('');
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    setSavingDoc(true);
    setDocMsg({ type: '', text: '' });
    try {
      const formData = new FormData();
      formData.append('name', docForm.name);
      formData.append('qualification', docForm.qualification);
      formData.append('experienceYears', docForm.experienceYears);
      formData.append('specialization', docForm.specialization);
      formData.append('availabilityDays', docForm.availabilityDays);
      formData.append('consultationHours', docForm.consultationHours);
      formData.append('bio', docForm.bio);
      if (docImageFile) {
        formData.append('image', docImageFile);
      }

      const res = await api.post('/doctors', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setDocMsg({
        type: 'success',
        text: res.data?.message || 'Doctor added! Now live on Home & Doctors pages.',
      });
      setDocForm({
        name: '',
        qualification: '',
        experienceYears: '',
        specialization: '',
        availabilityDays: 'Mon – Sat',
        consultationHours: '10:00 AM – 2:00 PM & 4:30 PM – 8:00 PM',
        bio: '',
      });
      setDocImageFile(null);
      setDocImagePreview('');
      fetchDoctors();
    } catch (err) {
      setDocMsg({
        type: 'error',
        text: err.response?.data?.message || 'Could not add doctor.',
      });
    } finally {
      setSavingDoc(false);
    }
  };

  const handleDeleteDoctor = async (id, name) => {
    if (!window.confirm(`Remove ${name} from the hospital roster?`)) return;
    try {
      await api.delete(`/doctors/${id}`);
      fetchDoctors();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete doctor.');
    }
  };

  const handleAddService = async (e) => {
    e.preventDefault();
    setSavingService(true);
    setServiceMsg({ type: '', text: '' });
    try {
      const formData = new FormData();
      formData.append('title', serviceForm.title);
      formData.append('shortDescription', serviceForm.shortDescription);
      formData.append('fullDescription', serviceForm.fullDescription);
      formData.append('duration', serviceForm.duration);

      const finalBenefits = benefitInput.trim()
        ? [...benefitsList, benefitInput.trim()]
        : benefitsList;
      const finalSteps = stepInput.trim()
        ? [...stepsList, stepInput.trim()]
        : stepsList;

      formData.append('benefits', JSON.stringify(finalBenefits));
      formData.append('procedureSteps', JSON.stringify(finalSteps));
      if (serviceImageFile) {
        formData.append('image', serviceImageFile);
      }

      const res = await api.post('/treatments', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setServiceMsg({
        type: 'success',
        text: res.data?.message || 'Service added! Now live on Home & Treatments pages.',
      });
      setServiceForm({
        title: '',
        shortDescription: '',
        fullDescription: '',
        duration: '30 - 60 mins',
      });
      setBenefitsList([]);
      setBenefitInput('');
      setStepsList([]);
      setStepInput('');
      setServiceImageFile(null);
      setServiceImagePreview('');
      fetchServices();
    } catch (err) {
      setServiceMsg({
        type: 'error',
        text: err.response?.data?.message || 'Could not add service.',
      });
    } finally {
      setSavingService(false);
    }
  };

  const handleDeleteService = async (id, title) => {
    if (!window.confirm(`Delete service "${title}"?`)) return;
    try {
      await api.delete(`/treatments/${id}`);
      fetchServices();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete service.');
    }
  };

  const resetFilters = () => {
    setSearch('');
    setDateFilter('');
    setStatusFilter('All');
  };

  const pageTitleMap = {
    overview: 'Dashboard Overview',
    appointments: 'Appointments Overview',
    doctors: 'Manage Doctors',
    services: 'Manage Dental Services',
    inquiries: 'Contact Inquiries',
  };

  return (
    <AdminLayout
      title={pageTitleMap[activeTab] || 'Admin Dashboard'}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      onRefresh={() => {
        fetchAppointments();
        fetchInquiries();
        fetchDoctors();
        fetchServices();
      }}
      appointmentsCount={stats.total}
      inquiriesCount={inquiries.length}
      doctorsCount={doctors.length}
      servicesCount={services.length}
    >
      {/* Tab-Specific KPI Cards */}
      {(activeTab === 'overview' || activeTab === 'appointments') && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
          {[
            { label: 'Total Bookings', value: stats.total, color: 'text-slate-900' },
            { label: 'Pending', value: stats.Pending, color: 'text-amber-600' },
            { label: 'Confirmed', value: stats.Confirmed, color: 'text-sky-600' },
            { label: 'Completed', value: stats.Completed, color: 'text-emerald-600' },
            { label: 'Cancelled', value: stats.Cancelled, color: 'text-rose-600' },
          ].map((kpi, idx) => (
            <div
              key={kpi.label}
              className={`rounded-2xl border border-sky-100 bg-white p-4 shadow-2xs sm:p-5 ${idx === 0 ? 'col-span-2 sm:col-span-1' : ''
                }`}
            >
              <span className="text-xs font-semibold text-slate-500">{kpi.label}</span>
              <div className={`mt-1 text-2xl font-extrabold sm:text-3xl ${kpi.color}`}>
                {kpi.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'doctors' && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {[
            { label: 'Total Doctors', value: doctors.length, color: 'text-[#0B253A]' },
            {
              label: 'Specializations',
              value: new Set(doctors.map((d) => d.specialization).filter(Boolean)).size,
              color: 'text-[#0E6278]',
            },
            {
              label: 'Avg. Experience',
              value: doctors.length
                ? `${Math.round(
                  doctors.reduce((sum, d) => sum + (Number(d.experienceYears) || 0), 0) /
                  doctors.length
                )} yrs`
                : '0 yrs',
              color: 'text-sky-600',
            },
          ].map((kpi, idx) => (
            <div
              key={kpi.label}
              className={`rounded-2xl border border-sky-100 bg-white p-4 shadow-2xs sm:p-5 ${idx === 0 ? 'col-span-2 sm:col-span-1' : ''
                }`}
            >
              <span className="text-xs font-semibold text-slate-500">{kpi.label}</span>
              <div className={`mt-1 text-2xl font-extrabold sm:text-3xl ${kpi.color}`}>
                {kpi.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'services' && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {[
            { label: 'Total Services', value: services.length, color: 'text-[#0B253A]' },
            {
              label: 'Featured on Home',
              value: services.filter((s) => s.isFeatured).length,
              color: 'text-[#0E6278]',
            },
            {
              label: 'Active Treatments',
              value: services.length,
              color: 'text-emerald-600',
            },
          ].map((kpi, idx) => (
            <div
              key={kpi.label}
              className={`rounded-2xl border border-sky-100 bg-white p-4 shadow-2xs sm:p-5 ${idx === 0 ? 'col-span-2 sm:col-span-1' : ''
                }`}
            >
              <span className="text-xs font-semibold text-slate-500">{kpi.label}</span>
              <div className={`mt-1 text-2xl font-extrabold sm:text-3xl ${kpi.color}`}>
                {kpi.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'inquiries' && (
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {[
            { label: 'Total Inquiries', value: inquiries.length, color: 'text-[#0B253A]' },
            {
              label: "Today's Inquiries",
              value: inquiries.filter(
                (i) => new Date(i.createdAt).toDateString() === new Date().toDateString()
              ).length,
              color: 'text-[#0E6278]',
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-sky-100 bg-white p-4 shadow-2xs sm:p-5"
            >
              <span className="text-xs font-semibold text-slate-500">{kpi.label}</span>
              <div className={`mt-1 text-2xl font-extrabold sm:text-3xl ${kpi.color}`}>
                {kpi.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 0: DASHBOARD OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="mt-5 space-y-5 sm:mt-6 sm:space-y-6">
          {/* Quick Resource Cards */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
            <div className="flex items-center justify-between rounded-[20px] border border-sky-100 bg-white p-4 shadow-2xs sm:p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#0E6278]">
                  <Stethoscope className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-500">
                    Specialist Doctors
                  </span>
                  <div className="text-2xl font-extrabold text-[#0B253A]">
                    {doctors.length}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('doctors')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0E6278] hover:underline"
              >
                Manage <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between rounded-[20px] border border-sky-100 bg-white p-4 shadow-2xs sm:p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#0EA5E9]">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-500">
                    Dental Services
                  </span>
                  <div className="text-2xl font-extrabold text-[#0B253A]">
                    {services.length}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('services')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0E6278] hover:underline"
              >
                Manage <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between rounded-[20px] border border-sky-100 bg-white p-4 shadow-2xs sm:p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-teal-600">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-500">
                    Contact Inquiries
                  </span>
                  <div className="text-2xl font-extrabold text-[#0B253A]">
                    {inquiries.length}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('inquiries')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0E6278] hover:underline"
              >
                View <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Recent Appointments Preview */}
          <div className="rounded-[20px] border border-sky-100 bg-white p-4 shadow-2xs sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <Calendar className="h-5 w-5 shrink-0 text-[#0E6278]" />
                <h2 className="truncate text-base font-extrabold text-[#0B253A] sm:text-lg">
                  Recent Appointments
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('appointments')}
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[#0E6278] hover:underline"
              >
                View All <span className="hidden sm:inline">Appointments</span>{' '}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {appointments.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                No appointments booked yet.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-slate-100">
                {appointments.slice(0, 5).map((apt) => (
                  <div
                    key={apt._id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div>
                      <span className="text-xs font-bold text-teal-700">
                        {apt.bookingId}
                      </span>
                      <div className="text-sm font-bold text-slate-900">
                        {apt.patientName}{' '}
                        <span className="font-normal text-slate-500">
                          &bull; {apt.treatment}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500">
                        {apt.appointmentDate} at {apt.appointmentTime} &bull; {apt.doctor}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS_BADGE[apt.status] || 'bg-slate-100 text-slate-700'
                          }`}
                      >
                        {apt.status}
                      </span>
                      <Link
                        to={`/admin/appointments/${apt._id}`}
                        className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 1: APPOINTMENTS */}
      {activeTab === 'appointments' && (
        <div className="mt-6 rounded-[20px] border border-sky-100 bg-white p-6 shadow-2xs">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <div className="relative md:col-span-2">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by patient name, phone, or booking ID..."
                className="w-full rounded-xl border border-sky-200 bg-sky-50/30 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-teal-600 focus:bg-white"
              />
            </div>

            <div>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
              >
                <option value="All">All Statuses</option>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {(search || dateFilter || statusFilter !== 'All') && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="shrink-0 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="mt-6">
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-600 border-t-transparent" />
              </div>
            ) : appointments.length === 0 ? (
              <div className="py-12 text-center text-sm text-slate-500">
                No appointments match your current filters.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:hidden">
                  {appointments.map((apt) => (
                    <div
                      key={apt._id}
                      className="rounded-2xl border border-sky-100 bg-sky-50/40 p-4 shadow-2xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-xs font-bold text-teal-700">
                            {apt.bookingId}
                          </span>
                          <h3 className="text-base font-bold text-slate-900">
                            {apt.patientName}
                          </h3>
                          <p className="text-xs text-slate-500">{apt.phone}</p>
                        </div>
                        <select
                          value={apt.status}
                          onChange={(e) => handleStatusChange(apt._id, e.target.value)}
                          className={`rounded-full px-3 py-1 text-xs font-bold outline-none ${STATUS_BADGE[apt.status] || 'bg-slate-100 text-slate-700'
                            }`}
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s} className="bg-white text-slate-900">
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="mt-3 space-y-1 text-xs text-slate-700">
                        <p>
                          <strong>Treatment:</strong> {apt.treatment}
                        </p>
                        <p>
                          <strong>Doctor:</strong> {apt.doctor}
                        </p>
                        <p>
                          <strong>Schedule:</strong> {apt.appointmentDate} at{' '}
                          {apt.appointmentTime}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-end gap-2 border-t border-sky-100 pt-3">
                        <Link
                          to={`/admin/appointments/${apt._id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-50"
                        >
                          <Eye className="h-3.5 w-3.5" /> View Details
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDeleteAppointment(apt._id, apt.bookingId)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="hidden overflow-x-auto lg:block">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-bold tracking-wider text-slate-500 uppercase">
                        <th className="py-3 pr-4">Booking ID</th>
                        <th className="py-3 pr-4">Patient</th>
                        <th className="py-3 pr-4">Treatment</th>
                        <th className="py-3 pr-4">Date &amp; Time</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {appointments.map((apt) => (
                        <tr key={apt._id} className="hover:bg-sky-50/40">
                          <td className="py-4 pr-4 font-bold text-teal-700">
                            {apt.bookingId}
                          </td>
                          <td className="py-4 pr-4">
                            <div className="font-semibold text-slate-900">
                              {apt.patientName}
                            </div>
                            <div className="text-xs text-slate-500">{apt.phone}</div>
                          </td>
                          <td className="py-4 pr-4">
                            <div className="font-medium text-slate-800">
                              {apt.treatment}
                            </div>
                            <div className="text-xs text-slate-500">{apt.doctor}</div>
                          </td>
                          <td className="py-4 pr-4">
                            <div className="font-medium text-slate-800">
                              {apt.appointmentDate}
                            </div>
                            <div className="text-xs text-slate-500">
                              {apt.appointmentTime}
                            </div>
                          </td>
                          <td className="py-4 pr-4">
                            <select
                              value={apt.status}
                              onChange={(e) => handleStatusChange(apt._id, e.target.value)}
                              className={`rounded-full px-3 py-1 text-xs font-bold outline-none ${STATUS_BADGE[apt.status] || 'bg-slate-100 text-slate-700'
                                }`}
                            >
                              {STATUS_OPTIONS.map((s) => (
                                <option
                                  key={s}
                                  value={s}
                                  className="bg-white text-slate-900"
                                >
                                  {s}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              <Link
                                to={`/admin/appointments/${apt._id}`}
                                title="View Full Details"
                                className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100"
                              >
                                <Eye className="h-3.5 w-3.5" /> Details
                              </Link>
                              <button
                                type="button"
                                onClick={() =>
                                  handleDeleteAppointment(apt._id, apt.bookingId)
                                }
                                title="Delete Appointment"
                                className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-100"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: MANAGE DOCTORS */}
      {activeTab === 'doctors' && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Add Doctor Form */}
          <form
            onSubmit={handleAddDoctor}
            className="rounded-[20px] border border-sky-100 bg-white p-6 shadow-2xs lg:col-span-5"
          >
            <h2 className="text-lg font-extrabold text-[#0B253A]">Add New Doctor</h2>
            <p className="mt-1 text-xs text-slate-500">
              Added doctors automatically appear on the Home page, Doctors page, and
              Booking form.
            </p>

            {docMsg.text && (
              <div
                className={`mt-4 flex items-center gap-2 rounded-xl p-3 text-xs font-semibold ${docMsg.type === 'success'
                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border border-red-200 bg-red-50 text-red-700'
                  }`}
              >
                {docMsg.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                <span>{docMsg.text}</span>
              </div>
            )}

            <div className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Doctor Name *
                </label>
                <input
                  type="text"
                  required
                  value={docForm.name}
                  onChange={(e) => setDocForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Dr. Karthik Raja"
                  className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Qualification *
                  </label>
                  <input
                    type="text"
                    required
                    value={docForm.qualification}
                    onChange={(e) =>
                      setDocForm((p) => ({ ...p, qualification: e.target.value }))
                    }
                    placeholder="BDS, MDS"
                    className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Experience (Yrs) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={docForm.experienceYears}
                    onChange={(e) =>
                      setDocForm((p) => ({ ...p, experienceYears: e.target.value }))
                    }
                    placeholder="8"
                    className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Specialization *
                </label>
                <input
                  type="text"
                  required
                  value={docForm.specialization}
                  onChange={(e) =>
                    setDocForm((p) => ({ ...p, specialization: e.target.value }))
                  }
                  placeholder="e.g. Implantology & Prosthodontics"
                  className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Availability Days *
                </label>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {['Mon – Sat', 'Mon – Fri', 'Tue – Sun', 'All Days'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() =>
                        setDocForm((p) => ({ ...p, availabilityDays: preset }))
                      }
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${docForm.availabilityDays === preset
                          ? 'bg-[#0E6278] text-white'
                          : 'border border-sky-200 bg-sky-50 text-slate-700 hover:bg-sky-100'
                        }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  required
                  value={docForm.availabilityDays}
                  onChange={(e) =>
                    setDocForm((p) => ({ ...p, availabilityDays: e.target.value }))
                  }
                  placeholder="e.g. Mon – Sat"
                  className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Consultation Hours *
                </label>
                <input
                  type="text"
                  required
                  value={docForm.consultationHours}
                  onChange={(e) =>
                    setDocForm((p) => ({ ...p, consultationHours: e.target.value }))
                  }
                  placeholder="10:00 AM – 2:00 PM & 4:30 PM – 8:00 PM"
                  className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Upload Doctor Profile Photo *
                </label>
                {docImagePreview ? (
                  <div className="flex items-center gap-4 rounded-xl border border-sky-200 bg-sky-50/40 p-3">
                    <img
                      src={docImagePreview}
                      alt="Doctor preview"
                      className="h-16 w-16 rounded-xl object-cover object-top"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-slate-800">
                        {docImageFile?.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setDocImageFile(null);
                          setDocImagePreview('');
                        }}
                        className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
                      >
                        <X className="h-3.5 w-3.5" /> Remove Photo
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-sky-200 bg-sky-50/30 px-4 py-5 text-center transition hover:border-teal-500 hover:bg-sky-50">
                    <Upload className="h-6 w-6 text-[#0E6278]" />
                    <span className="mt-1.5 text-xs font-bold text-[#0B253A]">
                      Click to upload doctor photo
                    </span>
                    <span className="mt-0.5 text-[11px] text-slate-500">
                      JPG, PNG or WEBP (Max 5MB)
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleDocImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Detailed Clinical Bio *
                </label>
                <textarea
                  rows="4"
                  required
                  value={docForm.bio}
                  onChange={(e) => setDocForm((p) => ({ ...p, bio: e.target.value }))}
                  placeholder="Describe clinical background, degrees, and patient care approach..."
                  className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={savingDoc}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0E6278] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0B4F61] disabled:opacity-60"
              >
                <Plus className="h-4 w-4" />
                {savingDoc ? 'Adding Doctor...' : 'Add Doctor'}
              </button>
            </div>
          </form>

          {/* Existing Doctors List */}
          <div className="rounded-[20px] border border-sky-100 bg-white p-6 shadow-2xs lg:col-span-7">
            <h2 className="text-lg font-extrabold text-[#0B253A]">
              Active Hospital Doctors ({doctors.length})
            </h2>
            <div className="mt-4 space-y-3">
              {doctors.map((doc) => (
                <div
                  key={doc._id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-sky-100 bg-sky-50/40 p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover object-top"
                    />
                    <div>
                      <h3 className="text-base font-bold text-[#0B253A]">{doc.name}</h3>
                      <p className="text-xs font-semibold text-teal-700">
                        {doc.qualification} &bull; {doc.experienceYears} Yrs
                      </p>
                      <p className="text-xs text-slate-600">{doc.specialization}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteDoctor(doc._id, doc.name)}
                    className="inline-flex w-fit items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MANAGE SERVICES */}
      {activeTab === 'services' && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Add Service Form */}
          <form
            onSubmit={handleAddService}
            className="rounded-[20px] border border-sky-100 bg-white p-6 shadow-2xs lg:col-span-5"
          >
            <h2 className="text-lg font-extrabold text-[#0B253A]">
              Add Extra Dental Service
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              New services immediately appear on the main landing page, Treatments page,
              and Booking dropdown.
            </p>

            {serviceMsg.text && (
              <div
                className={`mt-4 flex items-center gap-2 rounded-xl p-3 text-xs font-semibold ${serviceMsg.type === 'success'
                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border border-red-200 bg-red-50 text-red-700'
                  }`}
              >
                {serviceMsg.type === 'success' && (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                )}
                <span>{serviceMsg.text}</span>
              </div>
            )}

            <div className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Service Title *
                </label>
                <input
                  type="text"
                  required
                  value={serviceForm.title}
                  onChange={(e) =>
                    setServiceForm((p) => ({ ...p, title: e.target.value }))
                  }
                  placeholder="e.g. Wisdom Tooth Surgery"
                  className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Short Description *
                </label>
                <textarea
                  rows="2"
                  required
                  value={serviceForm.shortDescription}
                  onChange={(e) =>
                    setServiceForm((p) => ({ ...p, shortDescription: e.target.value }))
                  }
                  placeholder="Brief 1-2 line summary for landing page card..."
                  className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Full Clinical Overview *
                </label>
                <textarea
                  rows="3"
                  required
                  value={serviceForm.fullDescription}
                  onChange={(e) =>
                    setServiceForm((p) => ({ ...p, fullDescription: e.target.value }))
                  }
                  placeholder="Detailed clinical explanation for the Treatments & Detail pages..."
                  className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Estimated Duration *
                </label>
                <input
                  type="text"
                  required
                  value={serviceForm.duration}
                  onChange={(e) =>
                    setServiceForm((p) => ({ ...p, duration: e.target.value }))
                  }
                  placeholder="e.g. 45 - 60 mins"
                  className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>

              {/* Upload Service Image */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Upload Service Image *
                </label>
                {serviceImagePreview ? (
                  <div className="flex items-center gap-4 rounded-xl border border-sky-200 bg-sky-50/40 p-3">
                    <img
                      src={serviceImagePreview}
                      alt="Service preview"
                      className="h-16 w-20 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-slate-800">
                        {serviceImageFile?.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setServiceImageFile(null);
                          setServiceImagePreview('');
                        }}
                        className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
                      >
                        <X className="h-3.5 w-3.5" /> Remove Image
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-sky-200 bg-sky-50/30 px-4 py-5 text-center transition hover:border-teal-500 hover:bg-sky-50">
                    <Upload className="h-6 w-6 text-[#0E6278]" />
                    <span className="mt-1.5 text-xs font-bold text-[#0B253A]">
                      Click to upload treatment image
                    </span>
                    <span className="mt-0.5 text-[11px] text-slate-500">
                      JPG, PNG or WEBP (Max 5MB)
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleServiceImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Dynamic Key Benefits Builder */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Key Benefits
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={benefitInput}
                    onChange={(e) => setBenefitInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddBenefit();
                      }
                    }}
                    placeholder="e.g. Painless laser procedure"
                    className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2 text-sm outline-none focus:border-teal-600 focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddBenefit}
                    className="shrink-0 rounded-xl bg-sky-100 px-3.5 py-2 text-xs font-bold text-[#0E6278] hover:bg-sky-200"
                  >
                    + Add
                  </button>
                </div>
                {benefitsList.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {benefitsList.map((b, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800"
                      >
                        {b}
                        <button
                          type="button"
                          onClick={() =>
                            setBenefitsList((prev) => prev.filter((_, idx) => idx !== i))
                          }
                          className="text-teal-600 hover:text-rose-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Dynamic Procedure Steps Builder */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Procedure Steps (Step-by-Step)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={stepInput}
                    onChange={(e) => setStepInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddStep();
                      }
                    }}
                    placeholder="e.g. 3D Digital X-Ray Scan"
                    className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3.5 py-2 text-sm outline-none focus:border-teal-600 focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddStep}
                    className="shrink-0 rounded-xl bg-sky-100 px-3.5 py-2 text-xs font-bold text-[#0E6278] hover:bg-sky-200"
                  >
                    + Step
                  </button>
                </div>
                {stepsList.length > 0 && (
                  <div className="mt-2 space-y-1.5">
                    {stepsList.map((s, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between rounded-xl bg-sky-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
                      >
                        <span>
                          Step {i + 1}: {s}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setStepsList((prev) => prev.filter((_, idx) => idx !== i))
                          }
                          className="text-slate-400 hover:text-rose-600"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={savingService}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0E6278] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0B4F61] disabled:opacity-60"
              >
                <Plus className="h-4 w-4" />
                {savingService ? 'Adding Service...' : 'Add Service'}
              </button>
            </div>
          </form>

          {/* Existing Services List */}
          <div className="rounded-[20px] border border-sky-100 bg-white p-6 shadow-2xs lg:col-span-7">
            <h2 className="text-lg font-extrabold text-[#0B253A]">
              Active Dental Services ({services.length})
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {services.map((srv) => (
                <div
                  key={srv._id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-sky-100 bg-sky-50/40 p-3.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      className="h-12 w-12 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-[#0B253A]">
                        {srv.title}
                      </h3>
                      <p className="text-xs text-slate-500">{srv.duration}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteService(srv._id, srv.title)}
                    title="Delete Service"
                    className="shrink-0 rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: CONTACT INQUIRIES */}
      {activeTab === 'inquiries' && (
        <div className="mt-6 rounded-[20px] border border-sky-100 bg-white p-6 shadow-2xs">
          <h2 className="text-lg font-bold text-slate-900">Patient Contact Inquiries</h2>
          {inquiries.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              No contact inquiries yet.
            </p>
          ) : (
            <div className="mt-4 space-y-4">
              {inquiries.map((inq) => (
                <div
                  key={inq._id}
                  className="rounded-2xl border border-slate-100 bg-sky-50/40 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-bold text-slate-900">{inq.name}</span>
                      <span className="mx-2 text-slate-300">|</span>
                      <span className="text-xs text-teal-700">{inq.phone}</span>
                      <span className="mx-2 text-slate-300">|</span>
                      <span className="text-xs text-slate-500">{inq.email}</span>
                    </div>
                    <span className="text-xs text-slate-400">
                      {new Date(inq.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-sky-700">
                    Subject: {inq.subject}
                  </p>
                  <p className="mt-2 text-sm text-slate-700">{inq.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
