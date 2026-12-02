const express = require('express');
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const { protectAdmin } = require('../middleware/auth');

const router = express.Router();

/**
 * POST /api/contact
 * Public endpoint to submit a contact inquiry.
 */
router.post(
  '/',
  [
    body('name').trim().isLength({ min: 2 }).withMessage('Please enter your name.'),
    body('email').trim().isEmail().withMessage('Please enter a valid email address.'),
    body('phone')
      .trim()
      .matches(/^[+\d\s()-]{8,18}$/)
      .withMessage('Please enter a valid phone number.'),
    body('message').trim().isLength({ min: 5 }).withMessage('Please enter your message (at least 5 characters).'),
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

      const { name, email, phone, subject, message } = req.body;
      const contact = await Contact.create({
        name,
        email,
        phone,
        subject: subject || 'General Inquiry',
        message,
      });

      return res.status(201).json({
        success: true,
        message: 'Thank you for contacting Smilix Dental! Our team will reach out shortly.',
        data: contact,
      });
    } catch (err) {
      return next(err);
    }
  }
);

/**
 * GET /api/contact
 * Admin endpoint to retrieve all contact inquiries.
 */
router.get('/', protectAdmin, async (req, res, next) => {
  try {
    const inquiries = await Contact.find().sort({ createdAt: -1 });
    return res.json({ success: true, count: inquiries.length, data: inquiries });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
