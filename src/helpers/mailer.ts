import nodemailer from "nodemailer";
import User from "@/models/userModel";
import bcryptjs from "bcryptjs";

export const sendEmail = async ({ email, emailType, userId }: any) => {
  try {
    const hashedToken = await bcryptjs.hash(userId.toString(), 10);

    if (emailType === "VERIFY") {
      await User.findByIdAndUpdate(userId, {
        verifyToken: hashedToken,
        verifyTokenExpiry: Date.now() + 3600000,
      });
    } else if (emailType === "RESET") {
      await User.findByIdAndUpdate(userId, {
        forgotPasswordToken: hashedToken,
        forgotPasswordTokenExpiry: Date.now() + 3600000,
      });
    }

    var transport = nodemailer.createTransport({
      host: process.env.NODEMAILER_HOST,
      port: Number(process.env.NODEMAILER_PORT),
      auth: {
        user: process.env.NODEMAILER_USER,
        pass: process.env.NODEMAILER_PASS,
      },
    });

    const url =
      emailType === "VERIFY"
        ? `${process.env.DOMAIN}/verifyemail?token=${hashedToken}`
        : `${process.env.DOMAIN}/resetpassword?token=${hashedToken}`;

    const mailOptions = {
      from: "prakhardubey0110@gmail.com",
      to: email,
      subject:
        emailType === "VERIFY" ? "Verify Your Email" : "Reset Your Password",

      html: `
        <div style="font-family: Arial, sans-serif; background:#f4f4f4; padding:40px;">
          <div style="max-width:600px; margin:auto; background:white; border-radius:10px; padding:40px; text-align:center;">

            <h1 style="color:#2563eb;">Authorization System</h1>

            <h2>
              ${
                emailType === "VERIFY" ? "Verify Your Email" : "Reset Your Password"
              }
            </h2>

            <p style="font-size:16px; color:#555;">
              ${
                emailType === "VERIFY"
                  ? "Thank you for signing up! Please verify your email by clicking the button below."
                  : "We received a request to reset your password. Click the button below to continue."
              }
            </p>

            <a
              href="${url}"
              style="
                display:inline-block;
                margin-top:20px;
                padding:14px 28px;
                background:#2563eb;
                color:white;
                text-decoration:none;
                border-radius:6px;
                font-weight:bold;
              "
            >
              ${emailType === "VERIFY" ? "Verify Email" : "Reset Password"}
            </a>

            <p style="margin-top:30px;">
              If the button doesn't work, copy and paste this link into your browser:
            </p>

            <p style="word-break:break-all; color:#2563eb;">
              ${url}
            </p>

            <hr style="margin:30px 0;" />

            <p style="font-size:12px; color:#999;">
              If you didn't request this email, you can safely ignore it.
            </p>

          </div>
        </div>
      `,
    };

    const mailResponse = await transport.sendMail(mailOptions);
    return mailResponse;
  } 
  catch (error: any) {
    throw new Error(error.message);
  }
};
