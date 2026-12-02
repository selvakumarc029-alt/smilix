const express = require('express');
const { body, validationResult } = require('express-validator');
const Appointment = require('../models/Appointment');
const { APPOINTMENT_STATUSES } = require('../models/Appointment');
const { protectAdmin } = require('../middleware/auth');

const router = express.Router();

/**
 * Generates a unique booking reference like SMX-2026-4821.
 */
async function generateUniqueBookingId() {
  const year = new Date().getFullYear();
  for (let i = 0; i < 10; i++) {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const candidate = `SMX-${year}-${randomNum}`;
    const existing = await Appointment.exists({ bookingId: candidate });
    if (!existing) return candidate;
  }
  return `SMX-${year}-${Date.now().toString().slice(-5)}`;
}

/**
 * Returns today's date in YYYY-MM-DD (local server date).
 */
function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * POST /api/appointments
 * Public endpoint to book a new patient appointment.
 */
router.post(
  '/',
  [
    body('patientName').trim().isLength({ min: 2 }).withMessage('Patient name must be at least 2 characters.'),
    body('phone')
      .trim()
      .matches(/^[+\d\s()-]{8,18}$/)
      .withMessage('Please provide a valid phone number.'),
    body('email').trim().isEmail().withMessage('Please provide a valid email address.'),
    body('treatment').trim().notEmpty().withMessage('Please select a dental treatment.'),
    body('appointmentDate')
      .matches(/^\d{4}-\d{2}-\d{2}$/)
      .withMessage('Appointment date must be in YYYY-MM-DD format.'),
    body('appointmentTime').trim().notEmpty().withMessage('Please select an appointment time.'),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: errors.array()[0].msg,
          errors: errors.array(),
        });
      }

      const {
        patientName,
        phone,
        email,
        treatment,
        doctor,
        appointmentDate,
        appointmentTime,
        message,
      } = req.body;

      // Prevent booking for past dates
      const todayStr = getTodayDateString();
      if (appointmentDate < todayStr) {
        return res.status(400).json({
          success: false,
          message: 'Past dates cannot be booked. Please select today or a future date.',
        });
      }

      const bookingId = await generateUniqueBookingId();

      const appointment = await Appointment.create({
        bookingId,
        patientName,
        phone,
        email,
        treatment,
        doctor: doctor && doctor.trim() ? doctor.trim() : 'Any Available Specialist',
        appointmentDate,
        appointmentTime,
        message: message || '',
        status: 'Pending',
      });

      return res.status(201).json({
        success: true,
        message: 'Appointment booked successfully!',
        data: appointment,
      });
    } catch (err) {
      return next(err);
    }
  }
);

/**
 * GET /api/appointments
 * Admin endpoint to list, search, and filter appointments.
 * Query params: ?date=YYYY-MM-DD&status=Pending&search=term
 */
router.get('/', protectAdmin, async (req, res, next) => {
  try {
    const { date, status, search } = req.query;
    const filter = {};

    if (date) {
      filter.appointmentDate = date;
    }

    if (status && status !== 'All') {
      filter.status = status;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ patientName: regex }, { phone: regex }, { bookingId: regex }];
    }

    const appointments = await Appointment.find(filter).sort({
      appointmentDate: 1,
      createdAt: -1,
    });

    // Aggregate status counts for dashboard KPIs (unfiltered overall counts)
    const allAppointments = await Appointment.find().select('status');
    const stats = {
      total: allAppointments.length,
      Pending: allAppointments.filter((a) => a.status === 'Pending').length,
      Confirmed: allAppointments.filter((a) => a.status === 'Confirmed').length,
      Completed: allAppointments.filter((a) => a.status === 'Completed').length,
      Cancelled: allAppointments.filter((a) => a.status === 'Cancelled').length,
    };

    return res.json({
      success: true,
      count: appointments.length,
      stats,
      data: appointments,
    });
  } catch (err) {
    return next(err);
  }
});

/**
 * GET /api/appointments/:id
 * Admin endpoint to view a single appointment's full details.
 */
router.get('/:id', protectAdmin, async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found.' });
    }
    return res.json({ success: true, data: appointment });
  } catch (err) {
    return next(err);
  }
});

/**
 * PATCH /api/appointments/:id/status
 * Admin endpoint to update appointment status.
 */
router.patch('/:id/status', protectAdmin, async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!APPOINTMENT_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${APPOINTMENT_STATUSES.join(', ')}`,
      });
    }

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found.' });
    }

    return res.json({
      success: true,
      message: `Appointment status updated to ${status}.`,
      data: appointment,
    });
  } catch (err) {
    return next(err);
  }
});

/**
 * DELETE /api/appointments/:id
 * Admin endpoint to delete an appointment record.
 */
router.delete('/:id', protectAdmin, async (req, res, next) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found.' });
    }
    return res.json({
      success: true,
      message: 'Appointment deleted successfully.',
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
