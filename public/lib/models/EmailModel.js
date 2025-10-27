import mongoose from 'mongoose';

const EmailSchema = new mongoose.Schema(
  {
    email: { type: String, required: true },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Email = mongoose.models.Email || mongoose.model('Email', EmailSchema);
export default Email;
