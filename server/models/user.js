const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    require:true
  },

  email: {
    type: String,
    require: true,
    unique: true,
  },          // unique
  password: {
    type: String,
    require: true,

  },       // hashed
  phone: {
    type: String,
    require: true
  },          // for OTP

  isVerified: {
    type: Boolean,
    default: false
  },    // OTP verified or not
  isBlocked: {
    type: Boolean,
    default: false

  },     // for security (optional)

  role: {
    type: String,
    enum:["user","admin"],
    default:"user"
  },           // "user" / "admin" (future use)

  
}, {timestamps: true}
);
// const User = mongoose.model("User", userSchema);

// module.exports = { User };

module.exports = mongoose.model("User", userSchema);