const express = require('express');
const { body, validationResult } = require('express-validator');
const Treatment = require('../models/Treatment');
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
 * GET /api/treatments
 * Lists all dental treatments ordered by display order.
 */
router.get('/', async (req, res, next) => {
  try {
    const treatments = await Treatment.find().sort({ order: 1, title: 1 });
    return res.json({ success: true, count: treatments.length, data: treatments });
  } catch (err) {
    return next(err);
  }
});

/**
 * GET /api/treatments/:slug
 * Retrieves a single treatment by slug.
 */
router.get('/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;
    const treatment = await Treatment.findOne({ slug: slug.toLowerCase() });
    if (!treatment) {
      return res.status(404).json({ success: false, message: 'Treatment not found.' });
    }
    return res.json({ success: true, data: treatment });
  } catch (err) {
    return next(err);
  }
});

/**
 * POST /api/treatments
 * Admin endpoint to add a new dental service/treatment.
 */
router.post(
  '/',
  protectAdmin,
  upload.single('image'),
  [
    body('title').trim().isLength({ min: 2 }).withMessage('Service title is required.'),
    body('shortDescription')
      .trim()
      .isLength({ min: 5 })
      .withMessage('Short description is required.'),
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
        title,
        shortDescription,
        fullDescription,
        benefits,
        procedureSteps,
        duration,
        image,
      } = req.body;

      let slug = slugify(title);
      const exists = await Treatment.exists({ slug });
      if (exists) {
        slug = `${slug}-${Date.now().toString().slice(-4)}`;
      }

      const count = await Treatment.countDocuments();

      const parseList = (val) => {
        if (Array.isArray(val)) return val.map((x) => String(x).trim()).filter(Boolean);
        if (typeof val === 'string') {
          try {
            const parsed = JSON.parse(val);
            if (Array.isArray(parsed)) {
              return parsed.map((x) => String(x).trim()).filter(Boolean);
            }
          } catch {
            // fallback to comma/newline separated
          }
          return val
            .split(/[\n,]+/)
            .map((x) => x.trim())
            .filter(Boolean);
        }
        return [];
      };

      const parsedBenefits = parseList(benefits);
      const parsedSteps = parseList(procedureSteps);
      const uploadedImage = req.file ? `/uploads/${req.file.filename}` : null;

      const treatment = await Treatment.create({
        title: title.trim(),
        slug,
        shortDescription: shortDescription.trim(),
        fullDescription:
          fullDescription && fullDescription.trim()
            ? fullDescription.trim()
            : shortDescription.trim(),
        benefits:
          parsedBenefits.length > 0
            ? parsedBenefits
            : ['Performed by MDS specialists', 'Digital clinical precision'],
        procedureSteps: parsedSteps,
        duration: duration && duration.trim() ? duration.trim() : '30 - 60 mins',
        image:
          uploadedImage ||
          (image && image.trim()
            ? image.trim()
            : 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80'),
        isFeatured: true,
        order: count + 1,
      });

      return res.status(201).json({
        success: true,
        message: 'Service added successfully!',
        data: treatment,
      });
    } catch (err) {
      return next(err);
    }
  }
);

/**
 * DELETE /api/treatments/:id
 * Admin endpoint to delete a dental service/treatment.
 */
router.delete('/:id', protectAdmin, async (req, res, next) => {
  try {
    const treatment = await Treatment.findByIdAndDelete(req.params.id);
    if (!treatment) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }
    return res.json({ success: true, message: 'Service removed successfully.' });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
