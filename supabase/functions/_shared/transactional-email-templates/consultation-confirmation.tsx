/// <reference types="npm:@types/react@18.3.1" />
import * as React from 'npm:react@18.3.1'
import {
  Body, Container, Head, Heading, Html, Preview, Text, Hr, Section,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const SITE_NAME = 'VaultLine Security'

interface ConsultationConfirmationProps {
  name?: string
  inquiryType?: string
}

const ConsultationConfirmationEmail = ({ name, inquiryType }: ConsultationConfirmationProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>We received your consultation request — a {SITE_NAME} expert will be in touch soon.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={logoBanner}>
          <Text style={logoText}>🛡 VaultLine</Text>
        </Section>
        <Heading style={h1}>
          {name ? `Thanks, ${name}!` : 'Thanks for reaching out!'}
        </Heading>
        <Text style={text}>
          We've received your request for a free 30-minute security consultation
          {inquiryType ? ` regarding <strong>${inquiryType}</strong>` : ''}.
        </Text>
        <Text style={text}>
          A VaultLine security expert will reach out within <strong>one business day</strong> to
          schedule your call. No pressure, no sales pitch — just an honest look at your
          security posture.
        </Text>
        <Hr style={hr} />
        <Text style={textMuted}>
          In the meantime, feel free to reply to this email if you have any questions.
        </Text>
        <Text style={footer}>
          — The {SITE_NAME} Team
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: ConsultationConfirmationEmail,
  subject: 'Your consultation request has been received',
  displayName: 'Consultation confirmation',
  previewData: { name: 'Sarah', inquiryType: 'CMMC Compliance' },
} satisfies TemplateEntry

// Styles — VaultLine brand: primary hsl(160, 84%, 39%) ≈ #0fa968
const main = { backgroundColor: '#ffffff', fontFamily: "'Inter', Arial, sans-serif" }
const container = { padding: '32px 28px', maxWidth: '560px', margin: '0 auto' }
const logoBanner = { marginBottom: '24px' }
const logoText = { fontSize: '20px', fontWeight: '700' as const, color: '#0fa968', margin: '0' }
const h1 = { fontSize: '22px', fontWeight: '700' as const, color: '#1e293b', margin: '0 0 16px', lineHeight: '1.3' }
const text = { fontSize: '15px', color: '#334155', lineHeight: '1.6', margin: '0 0 16px' }
const textMuted = { fontSize: '14px', color: '#64748b', lineHeight: '1.5', margin: '0 0 16px' }
const hr = { borderColor: '#e2e8f0', margin: '24px 0' }
const footer = { fontSize: '13px', color: '#94a3b8', margin: '24px 0 0' }
