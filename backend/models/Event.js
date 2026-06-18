const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    title: {
      type: String,
      required: [true, 'Event descriptor is required'],
      trim: true
    },
    date: {
      type: String,
      required: [true, 'Temporal timestamp date is required']
    },
    type: {
      type: String,
      enum: ['meeting', 'deadline', 'personal'],
      default: 'personal'
    },
    description: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Event', EventSchema);
