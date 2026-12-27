import { OTPEmail } from "@/emails/template/otp-email";
import { sendEmail } from "./send-email";

interface SendOTPEmailProps {
  email: string;
  otp: string;
  type: "email-verification" | "forget-password";
}

const subjects = {
  "email-verification": "Verify your email address",
  "forget-password": "Reset your password",
};

export const sendOTPEmail = async ({ email, otp, type }: SendOTPEmailProps) => {
  await sendEmail({
    to: email,
    subject: subjects[type],
    react: OTPEmail({ otp, type }),
  });
};
