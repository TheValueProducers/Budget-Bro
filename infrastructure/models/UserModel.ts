import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type: String, required: true },
  notification: { type: Boolean, required: true },
  token: { type: String, required: false },
  isVerified: { type: Boolean, required: true },
  googleId: { type: String, required: false },
  provider: { type: String, required: false },
});

const UserModel = mongoose.models.User || mongoose.model('User', userSchema);

export default UserModel;
