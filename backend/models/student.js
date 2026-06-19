const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,   // can't create a student without a name
      trim: true,       // removes accidental spaces
    },
    phone: {
      type: String,
      trim: true,
      required: true,
    },
    hasPaid: {
      type: Boolean,
      default: false,   // everyone starts as unpaid
    },
    paidAt: {
      type: Date,
      default: null,    // will be set when admin marks as paid
    },
  },
  {
    timestamps: true,   // auto-adds createdAt and updatedAt fields
  }
);

module.exports = mongoose.model('Student', studentSchema);