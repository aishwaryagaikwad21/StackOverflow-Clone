import "dotenv/config"
import { sendEmail } from "../services/email.service.js"

const testEmail = async () => {
    try {
        const result = await sendEmail({
            to: process.env.SMTP_USER,
            subject: "StackOverflow-Clone - Email Service Test",
            text: "Your email service is working successfully!",
            html: "<h2>Your email service is working! Your OTP is 123456</h2>"
        });

        console.log("Email sent:", result.messageId);

    } catch (error) {
        console.error("Email failed:", error);
    }
};

testEmail();