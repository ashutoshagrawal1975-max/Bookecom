

const nodemailer = require("nodemailer");

// Fail fast at boot with a clear message instead of silent 500s later.
if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error(
        "[emailService] EMAIL_USER / EMAIL_PASS missing. " +
        "Check that server.js calls require('dotenv').config() BEFORE anything else, " +
        "and that .env sits next to server.js."
    );
}

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // STARTTLS — more reliable through firewalls/hosting providers that block 465
    requireTLS: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // <-- MUST be a Gmail App Password (16 chars, no spaces)
    },
    tls: { rejectUnauthorized: false },
});

// Verify the SMTP connection once at boot so you see errors immediately.
transporter.verify((err) => {
    if (err) {
        console.error("[emailService] SMTP verify failed:", err.message);
        console.error(
            "  -> If you see 'Username and Password not accepted', you're using a normal " +
            "Gmail password. Generate an APP PASSWORD and put it in EMAIL_PASS."
        );
    } else {
        console.log("[emailService] SMTP ready. Emails will be sent from", process.env.EMAIL_USER);
    }
});

const sendEmail = async (to, subject, html) => {
    try {
        const info = await transporter.sendMail({
            from: `"Bookecom" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            html,
        });
        console.log(`[emailService] Email sent to ${to} (id: ${info.messageId})`);
        return { ok: true, messageId: info.messageId };
    } catch (error) {
        // Log full details so you can actually see the problem in the terminal.
        console.error("[emailService] Send failed to", to, "-", error.message);
        if (error.response) console.error("  SMTP response:", error.response);
        // Re-throw so callers can decide (register() below handles this).
        throw error;
    }
};

module.exports = sendEmail;
