import * as React from "react";
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
  Row,
  Column,
} from "react-email";

interface OTPEmailProps {
  otp: string;
  type: "email-verification" | "forget-password";
}

const content = {
  "email-verification": {
    preview: "Verify your email address – MediXcare",
    heading: "Verify your email",
    description:
      "Use the one-time code below to verify your email address. It expires in 10 minutes.",
    icon: "✉️",
  },
  "forget-password": {
    preview: "Reset your password – MediXcare",
    heading: "Reset your password",
    description:
      "Use the one-time code below to reset your account password. It expires in 10 minutes.",
    icon: "🔒",
  },
};

export const OTPEmail = ({ otp, type }: OTPEmailProps) => {
  const { preview, heading, description, icon } = content[type];
  const digits = otp.split("");

  return (
    <Html lang="en" dir="ltr">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />
        <style>{`
          @media only screen and (max-width: 600px) {
            .email-container { width: 100% !important; border-radius: 0 !important; }
            .email-body { padding: 28px 20px 20px !important; }
            .email-header { padding: 18px 20px !important; }
            .footer-section { padding: 20px !important; }
            .hr-section { margin: 0 20px !important; }
            .otp-digit {
              width: 36px !important;
              font-size: 24px !important;
              height: 44px !important;
              line-height: 44px !important;
              margin: 0 2px 0 0 !important;
            }
          }
        `}</style>
      </Head>
      <Preview>{preview}</Preview>

      <Body style={main}>
        <Container style={container} className="email-container">

          {/* ── Header ── */}
          <Section style={header} className="email-header">
            <Row>
              <Column>
                <Text style={logoMark}>✚</Text>
              </Column>
              <Column>
                <Text style={logoText}>MediXcare</Text>
              </Column>
            </Row>
          </Section>

          {/* ── Body ── */}
          <Section style={body} className="email-body">
            <Text style={iconStyle}>{icon}</Text>
            <Heading style={headingStyle}>{heading}</Heading>
            <Text style={text}>{description}</Text>

            {/* OTP Digits */}
            <Section style={otpWrapper}>
              <Row>
                {digits.map((digit, i) => (
                  <Column key={i} style={{ padding: "0 4px 0 0" }}>
                    <Text style={otpDigit} className="otp-digit">
                      {digit}
                    </Text>
                  </Column>
                ))}
              </Row>
            </Section>

            <Text style={expiryNote}>
              ⏱ This code expires in <strong>10 minutes</strong>.
            </Text>

            <Text style={cautionText}>
              If you didn&apos;t request this, you can safely ignore this email.
              Your account is secure.
            </Text>
          </Section>

          <Hr style={hr} className="hr-section" />

          {/* ── Footer ── */}
          <Section style={footerSection} className="footer-section">
            <Text style={footer}>
              © {new Date().getFullYear()}{" "}
              <strong style={{ color: "#3b82f6" }}>MediXcare</strong>. All
              rights reserved.
            </Text>
            <Text style={footerSub}>
              Your Health, Simplified · India&apos;s trusted healthcare portal
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default OTPEmail;

// ── Styles ──────────────────────────────────────────────────

const main: React.CSSProperties = {
  backgroundColor: "#f0f4ff",
  fontFamily:
    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  padding: "48px 16px",
};

const container: React.CSSProperties = {
  backgroundColor: "#ffffff",
  borderRadius: "16px",
  margin: "0 auto",
  maxWidth: "560px",
  overflow: "hidden",
  border: "1px solid #e0e7ff",
  boxShadow: "0 4px 24px rgba(59, 130, 246, 0.08)",
};

const header: React.CSSProperties = {
  background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)",
  padding: "24px 36px",
};

const logoMark: React.CSSProperties = {
  color: "#60a5fa",
  fontSize: "22px",
  fontWeight: "800",
  margin: "0",
  display: "inline-block",
  marginRight: "8px",
};

const logoText: React.CSSProperties = {
  color: "#ffffff",
  fontSize: "20px",
  fontWeight: "700",
  margin: "0",
  letterSpacing: "-0.4px",
  display: "inline-block",
  verticalAlign: "middle",
};

const body: React.CSSProperties = {
  padding: "40px 36px 28px",
};

const iconStyle: React.CSSProperties = {
  fontSize: "36px",
  margin: "0 0 12px",
  lineHeight: "1",
};

const headingStyle: React.CSSProperties = {
  color: "#0f172a",
  fontSize: "24px",
  fontWeight: "700",
  margin: "0 0 12px",
  letterSpacing: "-0.5px",
};

const text: React.CSSProperties = {
  color: "#475569",
  fontSize: "15px",
  lineHeight: "1.7",
  margin: "0 0 28px",
};

const otpWrapper: React.CSSProperties = {
  margin: "0 0 20px",
};

const otpDigit: React.CSSProperties = {
  display: "inline-block",
  backgroundColor: "#eff6ff",
  border: "2px solid #bfdbfe",
  borderRadius: "10px",
  color: "#1d4ed8",
  fontSize: "28px",
  fontWeight: "800",
  height: "52px",
  lineHeight: "52px",
  margin: "0 4px 0 0",
  textAlign: "center",
  width: "44px",
  letterSpacing: "-0.5px",
};

const expiryNote: React.CSSProperties = {
  color: "#64748b",
  fontSize: "13px",
  margin: "0 0 20px",
  backgroundColor: "#fafafa",
  border: "1px solid #e2e8f0",
  borderRadius: "8px",
  padding: "10px 14px",
};

const cautionText: React.CSSProperties = {
  color: "#94a3b8",
  fontSize: "13px",
  margin: "0",
  lineHeight: "1.6",
};

const hr: React.CSSProperties = {
  borderColor: "#e2e8f0",
  margin: "0 36px",
};

const footerSection: React.CSSProperties = {
  padding: "20px 36px 28px",
};

const footer: React.CSSProperties = {
  color: "#64748b",
  fontSize: "13px",
  margin: "0 0 4px",
};

const footerSub: React.CSSProperties = {
  color: "#94a3b8",
  fontSize: "12px",
  margin: "0",
};
