import mongoose from "mongoose";

const userschema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  about: { type: String },
  tags: { type: [String] },
  joinDate: { type: Date, default: Date.now },
});

userschema.virtual('passwordReset', {
  ref: 'PasswordReset',
  localField: '_id',
  foreignField: 'userId',
  justOne: true //if no document exist, the populated value will be null
})

export default mongoose.model("user", userschema);
