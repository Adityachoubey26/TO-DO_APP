const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required']
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      trim: true,
      lowercase: true
    },
    password: {
      type: String,
      required: [true, 'Password sequence is required'],
      minlength: [6, 'Password must contain at least 6 characters']
    },
    role: {
      type: String,
      default: 'Student'
    },
    goals: {
      type: [String],
      default: []
    },
    avatarUrl: {
      type: String,
      default: 'aditya'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('User', UserSchema);
