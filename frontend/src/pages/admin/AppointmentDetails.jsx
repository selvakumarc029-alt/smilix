import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Mail, Phone, Trash2, User } from 'lucide-react';
import api from '../../api/api';
import AdminLayout from '../../components/AdminLayout';

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

export default function AppointmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    api
      .get(`/appointments/${id}`)
      .then((res) => setAppointment(res.data?.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const handleStatusUpdate = async (status) => {
    setUpdating(true);
    try {
      const res = await api.patch(`/appointments/${id}/status`, { status });
      setAppointment(res.data?.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status.');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this appointment?')) return;
    await api.delete(`/appointments/${id}`);
    navigate('/admin');
  };

  if (loading) {
    return (
      <AdminLayout title="Appointment Details">
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-teal-600 border-t-transparent" />
        </div>
      </AdminLayout>
    );
  }

  if (!appointment) {
    return (
      <AdminLayout title="Appointment Details">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-slate-900">Appointment not found</h1>
          <Link to="/admin" className="mt-4 inline-block text-teal-600 hover:underline">
            Back to Dashboard
          </Link>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title={`Appointment ${appointment.bookingId}`}>
      <div className="mx-auto max-w-3xl">
        <Link
          to="/admin"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Appointments
        </Link>

        <div className="mt-5 rounded-[24px] border border-sky-100 bg-white p-8 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <span className="text-xs font-bold tracking-wider text-teal-600 uppercase">
                Booking Reference
              </span>
              <h1 className="text-3xl font-extrabold text-slate-900">
                {appointment.bookingId}
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Created on {new Date(appointment.createdAt).toLocaleString()}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <select
                disabled={updating}
                value={appointment.status}
                onChange={(e) => handleStatusUpdate(e.target.value)}
                className="rounded-xl border border-teal-300 bg-sky-50 px-4 py-2.5 text-sm font-bold text-teal-800 outline-none"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleDelete}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
              >
                <Trash2 className="h-4 w-4" /> Delete
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <User className="mt-0.5 h-5 w-5 text-teal-600" />
              <div>
                <span className="text-xs font-semibold text-slate-500">Patient Name</span>
                <p className="font-bold text-slate-900">{appointment.patientName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 text-teal-600" />
              <div>
                <span className="text-xs font-semibold text-slate-500">Phone Number</span>
                <p className="font-bold text-slate-900">{appointment.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-teal-600" />
              <div>
                <span className="text-xs font-semibold text-slate-500">Email Address</span>
                <p className="font-bold text-slate-900">{appointment.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-5 w-5 text-teal-600" />
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Appointment Date
                </span>
                <p className="font-bold text-slate-900">{appointment.appointmentDate}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 text-teal-600" />
              <div>
                <span className="text-xs font-semibold text-slate-500">Time Slot</span>
                <p className="font-bold text-slate-900">{appointment.appointmentTime}</p>
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-500">Treatment</span>
              <p className="font-bold text-teal-700">{appointment.treatment}</p>
              <p className="text-xs text-slate-500">Doctor: {appointment.doctor}</p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-sky-50/70 p-4">
            <span className="text-xs font-semibold text-slate-500">
              Patient Notes / Message
            </span>
            <p className="mt-1 text-sm text-slate-800">
              {appointment.message || 'No additional message provided.'}
            </p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
