import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({ //creates a transporter object - manages communication b/w backend and SMTP server
    host: process.env.SMTP_HOST, //	Address of Google's SMTP server
    port: Number(process.env.SMTP_PORT), //	Network port used to establish a connection
    secure: false, //connection does not start with implicit TLS
    requireTLS: true, //needs connection to upgrade to TLS before sending
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

export const sendEmail = async ({ to, subject, text, html }) => {

     // Temporary fault injection
    //throw new Error("Simulated email delivery failure");

    return await transporter.sendMail({
        from: `"StackOverflow-Clone" <${process.env.SMTP_USER}>`,
        to,
        subject,
        text,
        html
    });
};