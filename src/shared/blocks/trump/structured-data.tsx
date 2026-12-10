import { envConfigs } from '@/config';

const faqs = [
  {
    question: 'What is a Trump AI video generator?',
    answer:
      'A Trump AI video generator helps creators turn a headline, script, or parody idea into a short political-style video with scenes, motion, captions, and social pacing.',
  },
  {
    question: 'What can I create with this Trump AI video generator?',
    answer:
      'You can plan rally parodies, mock press briefings, debate-reaction clips, campaign-style memes, “You’re fired” sketches, and commentary videos built for short-form platforms.',
  },
  {
    question: 'What should I write for a better Trump AI video?',
    answer:
      'Name the location, topic, mood, and format. For example: a MAGA-style rally response, a breaking-news desk reaction, or an Oval Office parody announcement.',
  },
  {
    question: 'Can I make Trump AI videos in other languages?',
    answer:
      'A modern Trump AI video workflow can localize narration, captions, and framing for audiences outside the United States, while keeping the parody clearly labeled.',
  },
  {
    question: 'Is Trump AI Video affiliated with Donald Trump?',
    answer:
      'No. Trump AI Video is an independent, English-only satire and video-creation concept. It is not affiliated with or endorsed by Donald Trump or any political campaign.',
  },
  {
    question: 'Can I try Trump AI Video for free?',
    answer:
      'The site offers paid plans only. Google sign-in is required, and Generate opens the studio queue after an active subscription is confirmed.',
  },
] as const;

export function TrumpVideoStructuredData() {
  const appUrl = (envConfigs.app_url || 'https://trumpaivideo.homes').replace(
    /\/$/,
    ''
  );

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Trump AI Video',
    url: `${appUrl}/`,
    logo: `${appUrl}/trumpaivideo/logo-mark-512.png`,
    description:
      'An independent AI political-parody video studio for creators turning breaking headlines into short-form video concepts.',
    disambiguatingDescription:
      'Not affiliated with or endorsed by Donald Trump or any political campaign.',
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Trump AI Video',
    alternateName: 'TrumpVideo',
    url: `${appUrl}/`,
    inLanguage: 'en-US',
  };

  const application = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Trump AI Video Generator',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Web',
    url: `${appUrl}/`,
    description:
      'Create short-form Donald Trump-inspired satire concepts with scene planning, captions, and social video presets.',
    offers: [
      {
        '@type': 'Offer',
        name: 'Creator',
        price: '19.00',
        priceCurrency: 'USD',
        url: `${appUrl}/pricing`,
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: 'Studio',
        price: '49.00',
        priceCurrency: 'USD',
        url: `${appUrl}/pricing`,
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: 'Newsroom',
        price: '99.00',
        priceCurrency: 'USD',
        url: `${appUrl}/pricing`,
        availability: 'https://schema.org/InStock',
      },
    ],
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      {[organization, website, application, faqPage].map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
