import { Resend } from "resend";
import { env } from "@/lib/env";

const resend = new Resend(env.RESEND_API_KEY);

interface SendEmailProps {
  to: string;
  subject: string;
  react: React.ReactNode;
}

export async function sendEmail({ to, subject, react }: SendEmailProps) {
  await resend.emails.send({
    from: env.RESEND_EMAIL,
    to,
    subject,
    react,
  });
}

