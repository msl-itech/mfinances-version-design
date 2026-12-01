import * as React from 'npm:react@18.3.1'
import { Body, Container, Head, Heading, Html, Preview, Text, Hr, Link } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface BrokenLink { url: string; status: number; pages: string[] }
interface Props { broken?: BrokenLink[]; pagesChecked?: number }

const label = (s: number) => (s === 0 ? 'injoignable' : s === 404 ? 'page introuvable (404)' : `erreur ${s}`)

const BrokenLinksAlert = ({ broken = [], pagesChecked = 0 }: Props) => (
  <Html lang="fr" dir="ltr">
    <Head />
    <Preview>{`${broken.length} lien(s) cassé(s) sur mfinances.be`}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>{broken.length} lien(s) cassé(s) détecté(s)</Heading>
        <Text style={text}>La vérification de nuit a parcouru {pagesChecked} pages de mfinances.be. Voici les liens qui ne fonctionnent pas :</Text>
        {broken.slice(0, 40).map((b) => (
          <Text key={b.url} style={item}>
            <Link href={b.url} style={link}>{b.url}</Link><br />
            {label(b.status)} · trouvé sur : {b.pages.join(', ')}
          </Text>
        ))}
        <Hr style={hr} />
        <Text style={footer}>Courriel automatique MFinances · un seul envoi par jour au maximum.</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: BrokenLinksAlert,
  subject: (d: Record<string, unknown>) => `Alerte : ${(d.broken as unknown[] | undefined)?.length ?? 0} lien(s) cassé(s) sur mfinances.be`,
  to: 'junior@msl-itech.com',
  displayName: 'Alerte liens cassés',
  previewData: { pagesChecked: 96, broken: [{ url: 'https://mfinances.be/politique-cookies/', status: 404, pages: ['https://mfinances.be/'] }] },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif' }
const container = { padding: '20px 25px', maxWidth: '600px' }
const h1 = { fontSize: '22px', fontWeight: 'bold' as const, color: '#1B2B5E', margin: '0 0 20px', fontFamily: "'Playfair Display', Georgia, serif" }
const text = { fontSize: '14px', color: '#55575d', lineHeight: '1.6', margin: '0 0 16px' }
const item = { fontSize: '13px', color: '#55575d', lineHeight: '1.5', margin: '0 0 12px' }
const link = { color: '#1B2B5E', wordBreak: 'break-all' as const }
const hr = { borderColor: '#e5e7eb', margin: '24px 0' }
const footer = { fontSize: '12px', color: '#999999' }
