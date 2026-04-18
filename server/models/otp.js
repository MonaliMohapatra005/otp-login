const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref:"User",
    require: true

  } , 
  email: {
    type: String,
    require: true
  },
  otp: {
    type:String,
    require:true
  },          // 6-digit code

  expiresAt: {
    type: Date,
    require:true,
    index: {
        expires:'0s'
    }
  },      // 5 minutes expiry
  attempts: {
    type: Number,
    default:0
  },     // how many tries

  
},  { timestamps: true }
);
const OTP = mongoose.model("OTP", otpSchema);

module.exports =  OTP ;