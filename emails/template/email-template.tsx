import * as React from "react";
import {
  Body,
  Button,
  Container,
  Column,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Row,
  Section,
  Text,
} from "react-email";

interface EmailVerificationTemplateProps {
  url: string;
  token: string;
  user: { name: string; email: string };
}

export default function EmailVerificationTemplate({
  url,
  user,
}: EmailVerificationTemplateProps) {
  const firstName = user.name?.split(" ")[0] ?? "there";

  return (
    <Html lang="en" dir="ltr">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />
        <style>{`
          @media only screen and (max-width: 600px) {
            .email-container { width: 100% !important; border-radius: 0 !important; }
            .email-header { padding: 18px 20px !important; }
            .email-body { padding: 28px 20px 20px !important; }
            .cta-button { width: 100% !important; text-align: center !important; }
            .footer-section { padding: 20px !important; }
            .hr-section { margin: 0 20px !important; }
          }
        `}</style>
      </Head>

      <Preview>Confirm your email to access MediXcare – {firstName}</Preview>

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

          {/* ── Hero Banner ── */}
          <Section style={heroBanner}>
            <Text style={heroIcon}>✉️</Text>
            <Text style={heroTagline}>One step away from better health</Text>
          </Section>

          {/* ── Body ── */}
          <Section style={body} className="email-body">
            <Heading style={headingStyle}>Confirm your email address</Heading>

            <Text style={greeting}>Hi {firstName},</Text>

            <Text style={text}>
              Welcome to <strong style={{ color: "#2563eb" }}>MediXcare</strong>!
              We&apos;re thrilled to have you on board. To start booking
              appointments and managing your health records, please verify your
              email address by clicking the button below.
            </Text>

            {/* CTA Button */}
            <Section style={ctaSection}>
              <Button href={url} style={button} className="cta-button">
                Verify My Email →
              </Button>
            </Section>

            <Text style={linkFallback}>
              If the button doesn&apos;t work, copy and paste this link into
              your browser:
            </Text>
            <Text style={linkText}>{url}</Text>

            <Hr style={divider} />

            {/* What's next section */}
            <Text style={nextStepsHeading}>What&apos;s next after verifying?</Text>
            <Section style={featureList}>
              <Row style={{ marginBottom: "12px" }}>
                <Column style={{ width: "32px" }}>
                  <Text style={featureIcon}>🩺</Text>
                </Column>
                <Column>
                  <Text style={featureText}>
                    <strong>Book appointments</strong> with verified doctors
                    across specializations
                  </Text>
                </Column>
              </Row>
              <Row style={{ marginBottom: "12px" }}>
                <Column style={{ width: "32px" }}>
                  <Text style={featureIcon}>💊</Text>
                </Column>
                <Column>
                  <Text style={featureText}>
                    <strong>Manage prescriptions</strong> with AI-powered
                    extraction and storage
                  </Text>
                </Column>
              </Row>
              <Row>
                <Column style={{ width: "32px" }}>
                  <Text style={featureIcon}>📋</Text>
                </Column>
                <Column>
                  <Text style={featureText}>
                    <strong>Access medical reports</strong> and health history
                    anytime, anywhere
                  </Text>
                </Column>
              </Row>
            </Section>

            <Text style={cautionText}>
              If you didn&apos;t create a MediXcare account, you can safely
              ignore this email. This link expires in <strong>24 hours</strong>.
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
            <Text style={footerEmail}>
              This email was sent to{" "}
              <span style={{ color: "#2563eb" }}>{user.email}</span>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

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
  maxWidth: "580px",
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

const heroBanner: React.CSSProperties = {
  background: "linear-gradient(180deg, #dbeafe 0%, #eff6ff 100%)",
  padding: "32px 36px",
  textAlign: "center",
};

const heroIcon: React.CSSProperties = {
  fontSize: "48px",
  margin: "0 0 8px",
  lineHeight: "1",
};

const heroTagline: React.CSSProperties = {
  color: "#1d4ed8",
  fontSize: "14px",
  fontWeight: "600",
  letterSpacing: "0.5px",
  textTransform: "uppercase",
  margin: "0",
};

const body: React.CSSProperties = {
  padding: "36px 36px 28px",
};

const headingStyle: React.CSSProperties = {
  color: "#0f172a",
  fontSize: "24px",
  fontWeight: "700",
  margin: "0 0 16px",
  letterSpacing: "-0.5px",
};

const greeting: React.CSSProperties = {
  color: "#1e293b",
  fontSize: "16px",
  fontWeight: "600",
  margin: "0 0 8px",
};

const text: React.CSSProperties = {
  color: "#475569",
  fontSize: "15px",
  lineHeight: "1.7",
  margin: "0 0 28px",
};

const ctaSection: React.CSSProperties = {
  textAlign: "center",
  margin: "0 0 24px",
};

const button: React.CSSProperties = {
  backgroundColor: "#2563eb",
  borderRadius: "10px",
  color: "#ffffff",
  display: "inline-block",
  fontSize: "15px",
  fontWeight: "700",
  padding: "14px 36px",
  textDecoration: "none",
  letterSpacing: "-0.2px",
};

const linkFallback: React.CSSProperties = {
  color: "#94a3b8",
  fontSize: "12px",
  margin: "0 0 6px",
};

const linkText: React.CSSProperties = {
  color: "#3b82f6",
  fontSize: "12px",
  wordBreak: "break-all",
  margin: "0 0 28px",
};

const divider: React.CSSProperties = {
  borderColor: "#e2e8f0",
  margin: "0 0 24px",
};

const nextStepsHeading: React.CSSProperties = {
  color: "#0f172a",
  fontSize: "15px",
  fontWeight: "700",
  margin: "0 0 16px",
};

const featureList: React.CSSProperties = {
  marginBottom: "24px",
};

const featureIcon: React.CSSProperties = {
  fontSize: "20px",
  margin: "0",
  lineHeight: "1.5",
};

const featureText: React.CSSProperties = {
  color: "#475569",
  fontSize: "14px",
  lineHeight: "1.6",
  margin: "0",
};

const cautionText: React.CSSProperties = {
  backgroundColor: "#fafafa",
  border: "1px solid #e2e8f0",
  borderRadius: "8px",
  color: "#94a3b8",
  fontSize: "12px",
  lineHeight: "1.6",
  margin: "0",
  padding: "12px 16px",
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
  margin: "0 0 8px",
};

const footerEmail: React.CSSProperties = {
  color: "#94a3b8",
  fontSize: "12px",
  margin: "0",
};
