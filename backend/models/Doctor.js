const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Doctor name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    qualification: {
      type: String,
      required: [true, 'Qualification is required'],
    },
    experienceYears: {
      type: Number,
      required: [true, 'Experience years is required'],
      min: 0,
    },
    specialization: {
      type: String,
      required: [true, 'Specialization is required'],
    },
    availabilityDays: {
      type: String,
      required: [true, 'Availability days are required'],
    },
    consultationHours: {
      type: String,
      required: [true, 'Consultation hours are required'],
    },
    bio: {
      type: String,
      required: [true, 'Doctor bio is required'],
    },
    image: {
      type: String,
      required: [true, 'Profile image URL is required'],
    },
    isFeatured: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Doctor', doctorSchema);
