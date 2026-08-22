// controllers/authController.js — FIXED register() so email failures don't
// silently 500 the request. Everything else is identical to your original.

const User = require("../models/User");
const bcrypt = require("bcrypt");

const generateOTP = require("../utils/generateOTP");
const sendEmail = require("../services/emailService");
const generateToken = require("../utils/generateToken");

// REGISTER
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "name, email, password are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const otp = generateOTP();

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            verificationOTP: otp,
            verificationOTPExpire: Date.now() + 10 * 60 * 1000,
        });

        // Send the OTP email. If sending fails we roll back the half-created
        // user so the client can retry cleanly.
        try {
            await sendEmail(
                email,
                "Bookecom Email Verification",
                `<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto">
                    <h2 style="color:#1a1a1a">Bookecom</h2>
                    <p>Hi ${name}, welcome! Your verification code is:</p>
                    <h1 style="letter-spacing:6px;background:#f5f5f0;padding:16px;text-align:center;border-radius:8px">${otp}</h1>
                    <p style="color:#666;font-size:13px">This code expires in 10 minutes.</p>
                </div>`
            );
        } catch (mailErr) {
            await User.deleteOne({ _id: user._id }); // rollback
            console.error("[register] email send failed:", mailErr.message);
            return res.status(502).json({
                success: false,
                message: "We couldn't send the verification email. Please try again in a moment.",
            });
        }

        res.status(201).json({ success: true, message: "OTP sent to email" });
    } catch (error) {
        console.error("[register] error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// VERIFY EMAIL
const verifyEmail = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ success: false, message: "User not found" });

        if (user.verificationOTP !== otp || user.verificationOTPExpire < Date.now()) {
            return res.status(400).json({ success: false, message: "Invalid or expired OTP" });
        }

        user.isVerified = true;
        user.verificationOTP = "";
        user.verificationOTPExpire = null;
        await user.save();

        res.json({ success: true, message: "Email verified" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// LOGIN — now sends a "new login" notification email to the user.
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ success: false, message: "Invalid credentials" });
        if (!user.isVerified) return res.status(401).json({ success: false, message: "Verify email first" });

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(401).json({ success: false, message: "Invalid credentials" });

        const token = generateToken(user._id);

        // Fire-and-forget login notification — never blocks the response.
        sendEmail(
            user.email,
            "New sign-in to your Bookecom account",
            `<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto">
                <h2>Hi ${user.name},</h2>
                <p>We noticed a new sign-in to your account on ${new Date().toLocaleString()}.</p>
                <p>If this was you, you can ignore this message. If not, please reset your password immediately.</p>
                <p style="color:#666;font-size:13px">— E-Book Store Security</p>
            </div>`
        ).catch((e) => console.error("[login] notification email failed:", e.message));

        res.json({
            success: true,
            token,
            user: { id: user._id, name: user.name, email: user.email },
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// FORGOT PASSWORD
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ success: false, message: "Email not found" });

        const otp = generateOTP();
        user.resetPasswordOTP = otp;
        user.resetPasswordOTPExpire = Date.now() + 10 * 60 * 1000;
        await user.save();

        try {
            await sendEmail(
                email,
                "Reset your Bookecom password",
                `<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto">
                    <h2>Password reset</h2>
                    <p>Your OTP is:</p>
                    <h1 style="letter-spacing:6px;background:#f5f5f0;padding:16px;text-align:center;border-radius:8px">${otp}</h1>
                    <p style="color:#666;font-size:13px">Valid for 10 minutes.</p>
                </div>`
            );
        } catch (mailErr) {
            console.error("[forgotPassword] email failed:", mailErr.message);
            return res.status(502).json({ success: false, message: "Could not send reset email. Try again." });
        }

        res.json({ success: true, message: "Reset OTP sent" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// RESET PASSWORD
const resetPassword = async (req, res) => {
    try {
        const { email, otp, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ success: false, message: "User not found" });

        if (user.resetPasswordOTP !== otp || user.resetPasswordOTPExpire < Date.now()) {
            return res.status(400).json({ success: false, message: "Invalid or expired OTP" });
        }

        user.password = await bcrypt.hash(password, 12);
        user.resetPasswordOTP = "";
        user.resetPasswordOTPExpire = null;
        await user.save();

        res.json({ success: true, message: "Password updated" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const getProfile = async (req, res) => {
    res.json({ success: true, user: req.user });
};

module.exports = { register, verifyEmail, login, forgotPassword, resetPassword, getProfile };
