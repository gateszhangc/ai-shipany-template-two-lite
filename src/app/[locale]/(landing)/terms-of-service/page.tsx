import { setRequestLocale } from 'next-intl/server';

import { getMetadata } from '@/shared/lib/seo';

export const revalidate = 3600;

export const generateMetadata = getMetadata({
  title: 'Terms of Service — Trump AI Video',
  description:
    'The terms that apply when you use trumpaivideo.homes, sign in with Google, or subscribe to a paid Trump AI Video plan through Stripe.',
  canonicalUrl: '/terms-of-service',
});

const sections = [
  [
    '1. Who we are',
    'Trump AI Video (trumpaivideo.homes) is an independent, English-only AI political-parody video concept. It is not affiliated with or endorsed by Donald Trump or any political campaign. These terms apply to this website and the paid plans offered here.',
  ],
  [
    '2. Accounts',
    'You sign in with Google and are responsible for activity on your account. You must be old enough to enter a binding contract in your country. Keep access to your Google account secure; Trump AI Video never asks for your Google password.',
  ],
  [
    '3. Plans and billing',
    'Every plan shown on this site is paid. There is no free tier. Subscriptions are processed directly by Stripe, renew automatically for the interval shown at checkout, and continue until you cancel from the billing page. Prices are shown in US dollars and may exclude local taxes.',
  ],
  [
    '4. The concept queue',
    'Generate is available only after sign-in and an active paid plan are confirmed. For eligible accounts, Generate opens a concept video queue. The queue is an interface demonstration; it does not reserve compute capacity, guarantee a finished file, or create a completion time.',
  ],
  [
    '5. Acceptable use',
    'Use the site lawfully. Do not attempt to disrupt the service, bypass access controls, abuse payment systems, present AI output as authentic footage, or infringe another person’s rights.',
  ],
  [
    '6. Political parody and AI disclosure',
    'The site is designed for satire, commentary, and clearly labeled AI-generated concepts. You are responsible for using any output lawfully and for following the rules of the platform where you publish it.',
  ],
  [
    '7. Availability',
    'We work to keep the site online, but it is provided “as is” and may change, pause, or remove features while it is improved. The concept queue may reset or stop at any time and is not a promise of service capacity or output delivery.',
  ],
  [
    '8. Changes',
    'We may update these terms. The version that applies when you subscribe is the one published at that time. Continued use after an update means you accept the revised terms.',
  ],
] as const;

export default async function TermsOfServicePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <article className="tv-legal-page">
      <header className="tv-legal-head">
        <p className="tv-eyebrow">Legal</p>
        <h1>Terms of Service</h1>
        <p className="tv-legal-updated">Last updated: 10 December 2026</p>
      </header>
      <div className="tv-legal-body">
        {sections.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
      <p className="tv-legal-contact">
        Questions? Email{' '}
        <a href="mailto:support@trumpaivideo.homes">
          support@trumpaivideo.homes
        </a>
        .
      </p>
    </article>
  );
}
