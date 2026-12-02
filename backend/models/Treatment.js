const mongoose = require('mongoose');

const treatmentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Treatment title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
    },
    fullDescription: {
      type: String,
      required: [true, 'Full description is required'],
    },
    benefits: {
      type: [String],
      default: [],
    },
    procedureSteps: {
      type: [String],
      default: [],
    },
    duration: {
      type: String,
      default: '30 - 60 mins',
    },
    image: {
      type: String,
      required: [true, 'Treatment image URL is required'],
    },
    iconName: {
      type: String,
      default: 'Sparkles',
    },
    isFeatured: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Treatment', treatmentSchema);
