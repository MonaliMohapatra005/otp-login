
const User = require("../models/user.js");
const OTP = require("../models/otp.js");
const nodemailer = require("nodemailer");
const bcrypt = require("bcryptjs");


exports.signup = async (req, res)=> {
    try {
        const { name, email, password } = req.body;

        if(!email || !password) {
            return res.status(400).json({message:"require all fields"});
        }

        const existingUser = await User.findOne({email});
        if(existingUser) {
            return res.status(400).json({message: " user exist"});
        }

        
        // const user = await User.create({name, email, password});
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name, 
            email,
            password: hashedPassword
        });
        res.status(201).json({
            message:"user resister successfully",
            user
        });
    }catch(err){
        res.status(500).json({
            message: "error message",
            err: err.message
        });
    }
}


exports.login = async(req, res)=>{
    try{
        const {email, password} = req.body;
        if(!email || !password) {
            return res.status(400).json({messagge:"require all"});
        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"user is not exist "});
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message:"invalid password "});
        }
        await OTP.deleteMany({email});
        const otp = Math.floor(100000 + Math.random()*900000);

        await OTP.create({
            email,
            otp,
            expiresAt: Date.now()+5*60*1000
        });
        const transporter = nodemailer.createTransport({
            service:"gmail",
            auth: {
                user:process.env.EMAIL_USER,
                pass:process.env.EMAIL_PASS
            }
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "your otp code",
            text: `your otp id ${otp}`
        };
        await transporter.sendMail(mailOptions);

        res.status(200).json({
            message:"otp send successfully",
            
        });        



    } catch(err){
        res.status(500).json({
            message: "error in login",
            err: err.message
        });
    };
}


exports.sendOTP = async(req, res) =>{
    try {
        const { email } = req.body;
        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({message:"user not found"});
        }
        await OTP.deleteMany({email});
        const otp = Math.floor(100000 + Math.random()*900000);

        await OTP.create({
            email,
            otp,
            expiresAt: Date.now()+5*60*1000
        });
        const transporter = nodemailer.createTransport({
            service:"gmail",
            auth: {
                user:process.env.EMAIL_USER,
                pass:process.env.EMAIL_PASS
            }
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "your otp code",
            text: `your otp id ${otp}`
        };
        await transporter.sendMail(mailOptions);

        res.status(200).json({
            message:"otp send successfully",
            
        });
    } catch(err) {
        res.status(500).json({
            message: " error in send otp",
            err: err.message
        })

    }
};


exports.verifyOTP = async (req, res)=>{
    try{
        const { email, otp } = req.body;
        const user = await User.findOne({ email });
        if(!user){
            return res.status(400).json({ message: "user not found"});
        }
        const record = await OTP.findOne({email});
        if(!record) {
            return res.status(400).json({message:"no otp found"})
        }
        if (!record || !record.otp) {
    return res.status(400).json({ message: "OTP not found" });
}
if (String(record.otp) !== String(otp)) {
    return res.status(400).json({ message: "Invalid OTP" });
}

        // if(record.otp.toString() !== otp.toString()) {
        //     return res.status(400).json({message:"invalid OTP"})

        // }
        if(record.expiresAt < Date.now()){
           return res.status(400).json({message:"expired OTP"})
    
        }
        await OTP.deleteOne({_id: record._id});

        res.status(200).json({
            message:"login successfully",
            user: {
                id: user._id,
                email: user.email
            }
        });

        user.isVerified = true;
        await user.save();


    } catch(err) {
        res.status(500).json({
            message: "error in verifying otp",
            err: err.message
        });
    }
}

