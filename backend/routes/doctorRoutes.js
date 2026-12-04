const express = require('express');
const { body, validationResult } = require('express-validator');
const Doctor = require('../models/Doctor');
const { protectAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * GET /api/doctors
 * Lists all specialist doctors.
 */
router.get('/', async (req, res, next) => {
  try {
    const doctors = await Doctor.find().sort({ experienceYears: -1, name: 1 });
    return res.json({ success: true, count: doctors.length, data: doctors });
  } catch (err) {
    return next(err);
  }
});

/**
 * GET /api/doctors/:slug
 * Retrieves a single doctor profile by slug.
 */
router.get('/:slug', async (req, res, next) => {
  try {
    const doctor = await Doctor.findOne({ slug: req.params.slug.toLowerCase() });
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found.' });
    }
    return res.json({ success: true, data: doctor });
  } catch (err) {
    return next(err);
  }
});

/**
 * POST /api/doctors
 * Admin endpoint to add a new specialist doctor.
 */
router.post(
  '/',
  protectAdmin,
  upload.single('image'),
  [
    body('name').trim().isLength({ min: 2 }).withMessage('Doctor name is required.'),
    body('qualification').trim().notEmpty().withMessage('Qualification is required.'),
    body('experienceYears')
      .isInt({ min: 0 })
      .withMessage('Experience years must be a valid number.'),
    body('specialization').trim().notEmpty().withMessage('Specialization is required.'),
    body('availabilityDays').trim().notEmpty().withMessage('Availability days are required.'),
    body('consultationHours').trim().notEmpty().withMessage('Consultation hours are required.'),
    body('bio').trim().isLength({ min: 5 }).withMessage('Doctor bio is required.'),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: errors.array()[0].msg,
        });
      }

      const {
        name,
        qualification,
        experienceYears,
        specialization,
        availabilityDays,
        consultationHours,
        bio,
        image,
      } = req.body;

      let slug = slugify(name);
      const exists = await Doctor.exists({ slug });
      if (exists) {
        slug = `${slug}-${Date.now().toString().slice(-4)}`;
      }

      const uploadedImage = req.file ? `/uploads/${req.file.filename}` : null;

      const doctor = await Doctor.create({
        name: name.trim(),
        slug,
        qualification: qualification.trim(),
        experienceYears: Number(experienceYears),
        specialization: specialization.trim(),
        availabilityDays: availabilityDays.trim(),
        consultationHours: consultationHours.trim(),
        bio: bio.trim(),
        image:
          uploadedImage ||
          (image && image.trim()
            ? image.trim()
            : 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80'),
        isFeatured: true,
      });

      return res.status(201).json({
        success: true,
        message: 'Doctor added successfully!',
        data: doctor,
      });
    } catch (err) {
      return next(err);
    }
  }
);

/**
 * DELETE /api/doctors/:id
 * Admin endpoint to remove a doctor.
 */
router.delete('/:id', protectAdmin, async (req, res, next) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found.' });
    }
    return res.json({ success: true, message: 'Doctor removed successfully.' });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
