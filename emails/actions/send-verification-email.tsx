import EmailVerficationTemplate from "../template/email-template";
import { sendEmail } from "./send-email";

interface EmailVerificationData {
  user: {
    name: string;
    email: string;
  };
  url: string;
  token: string;
}

export async function sendEmailVerificationEmail({
  user,
  url,
  token,
}: EmailVerificationData) {
  await sendEmail({
    to: user.email,
    subject: "Verify your email address",
    react: <EmailVerficationTemplate url={url} token={token} user={user} />,
  });
}
