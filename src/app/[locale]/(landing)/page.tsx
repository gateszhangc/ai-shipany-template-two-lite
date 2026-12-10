import Image from 'next/image';
import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';
import {
  ArrowRight,
  Captions,
  Check,
  Clock3,
  Clapperboard,
  Globe2,
  LayoutTemplate,
  Megaphone,
  MessageSquareText,
  Mic2,
  Play,
  ScanFace,
  Sparkles,
  Zap,
} from 'lucide-react';

import { getMetadata } from '@/shared/lib/seo';
import {
  TrumpPromptStudio,
  TrumpVideoAction,
} from '@/shared/blocks/trump/site';
import { TrumpVideoStructuredData } from '@/shared/blocks/trump/structured-data';

export const revalidate = 3600;

export const generateMetadata = getMetadata({
  title: 'Trump AI Video Generator: Create Parody Videos Fast',
  description:
    'Create Trump-style AI parody videos from a headline or prompt. Plan scenes, captions, and social formats, then generate from one creator studio.',
  keywords:
    'Trump AI video generator, Trump AI video, Donald Trump AI video, political parody video, AI video generator, Trump meme video',
  canonicalUrl: '/',
  imageUrl: '/trumpaivideo/og.jpg',
});

const proofPoints = [
  ['Vertical-first', '9:16, 1:1 and 16:9'],
  ['Trend-ready', 'Fast social formats'],
  ['Caption-led', 'Built for muted feeds'],
  ['Clearly labeled', 'AI parody disclosure'],
] as const;

const features = [
  {
    title: 'Create Complete Trump AI Videos',
    description:
      'Start with a headline, joke, or speech idea. Shape the scene, pacing, captions, and payoff in one guided studio.',
    image: '/trumpaivideo/feature-rally.webp',
    alt: 'Illustrated political rally stage with a fictional speaker',
  },
  {
    title: 'Capture the Public Persona',
    description:
      'Direct a rally stage, debate moment, press-room reaction, or cable-news parody with strong visual cues and comic timing.',
    image: '/trumpaivideo/feature-headline.webp',
    alt: 'Illustrated news desk turning headlines into video scenes',
  },
  {
    title: 'Make Trump AI Videos Faster',
    description:
      'Turn breaking moments into watchable short-form concepts before the news cycle moves on. Reuse formats and prompts.',
    image: '/trumpaivideo/feature-language.webp',
    alt: 'Illustrated multilingual video captions on mobile screens',
  },
  {
    title: 'Ready-To-Post Trump AI Videos',
    description:
      'Plan bold captions, quick cuts, platform ratios, and a clear ending without opening a separate editor.',
    image: '/trumpaivideo/feature-export.webp',
    alt: 'Illustrated creator workspace with finished vertical video previews',
  },
] as const;

const useCases = [
  {
    eyebrow: 'Trump election news',
    title: 'Turn breaking headlines into videos',
    body: 'Shape election updates, campaign twists, poll reactions, and viral quotes into short, timely concepts.',
    icon: Zap,
  },
  {
    eyebrow: 'Debate and rally reactions',
    title: 'Make the moment easier to share',
    body: 'Build around debate comebacks, crowd reactions, podium moments, and punchy political one-liners.',
    icon: Megaphone,
  },
  {
    eyebrow: 'Parody and meme clips',
    title: 'Build jokes around the public persona',
    body: 'Use red-tie visuals, big gestures, press-room tension, and comic timing to create shareable political satire.',
    icon: Clapperboard,
  },
  {
    eyebrow: 'Global commentary',
    title: 'Localize the joke for more viewers',
    body: 'Plan translated narration, localized captions, and campaign-news visuals for audiences outside the U.S.',
    icon: Globe2,
  },
] as const;

const steps = [
  {
    number: '01',
    title: 'Describe your idea',
    body: 'Write the scene, speech, reaction, or parody premise. Add the headline or detail that makes it timely.',
    icon: MessageSquareText,
  },
  {
    number: '02',
    title: 'Set the visual direction',
    body: 'Choose the format, tone, and setting: rally, press briefing, debate stage, cable-news desk, or meme edit.',
    icon: LayoutTemplate,
  },
  {
    number: '03',
    title: 'Generate your video',
    body: 'Send the brief into the studio queue after login and plan verification, then return for your first cut.',
    icon: Play,
  },
] as const;

const platformCards = [
  {
    title: 'Animate static ideas',
    body: 'Describe camera motion, reaction beats, and transitions for content that feels made for the feed.',
    icon: ScanFace,
  },
  {
    title: 'Create without an editing suite',
    body: 'Keep the scene, captions, voice, and social format in one brief instead of rebuilding the story in three tools.',
    icon: Clapperboard,
  },
  {
    title: 'Go from idea to publish-ready',
    body: 'Start with text and finish with a clear plan for the hook, the visual payoff, and the final call to action.',
    icon: Sparkles,
  },
] as const;

const faqs = [
  {
    question: 'What is a Trump AI video generator?',
    answer:
      'A Trump AI video generator helps creators turn a headline, script, or parody idea into a short political-style video with scenes, motion, captions, and social pacing.',
  },
  {
    question: 'What can I create with this Trump AI video generator?',
    answer:
      'You can plan MAGA rally parodies, debate-reaction clips, fake press briefings, election memes, “You’re fired” sketches, Oval Office-style scenes, and political commentary videos.',
  },
  {
    question: 'What should I write for a better Trump AI video?',
    answer:
      'Include the scene, topic, mood, and format. For example: describe a MAGA-style rally, a debate-stage comeback, a press-briefing response, or a cable-news reaction to a viral headline.',
  },
  {
    question: 'Can I make Trump AI videos in other languages?',
    answer:
      'You can plan Donald Trump-inspired video concepts for different audiences with translated narration, localized captions, and platform-ready formats.',
  },
  {
    question: 'Is Trump AI Video affiliated with Donald Trump?',
    answer:
      'No. Trump AI Video is an independent, English-only satire and video-creation concept. It is not affiliated with or endorsed by Donald Trump or any political campaign.',
  },
  {
    question: 'Can I try the Trump AI video generator for free?',
    answer:
      'This site offers paid plans only. Sign in with Google, choose a plan, and continue directly to Stripe checkout. Generate opens the studio queue after an active plan is confirmed.',
  },
] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <TrumpVideoStructuredData />

      <section
        className="tv-hero"
        id="generator"
        aria-labelledby="hero-heading"
      >
        <div className="tv-hero-grid" aria-hidden="true" />
        <div className="tv-hero-inner">
          <div className="tv-hero-copy">
            <p className="tv-hero-kicker">
              <span>
                <i />
                AI political parody
              </span>
              <span>Built for the news cycle</span>
            </p>
            <h1 id="hero-heading">
              Make Trump-style videos <span>before the trend moves on.</span>
            </h1>
            <p className="tv-hero-lede">
              Turn a headline, quote, or parody idea into a ready-to-post
              political video with scenes, captions, and social pacing.
            </p>
            <div className="tv-hero-actions">
              <TrumpVideoAction
                className="tv-button tv-button-primary tv-button-large"
                ctaId="hero_create_video"
              >
                <Play fill="currentColor" />
                Generate Trump video
              </TrumpVideoAction>
              <Link href="#features" className="tv-button tv-button-secondary">
                See how it works
                <ArrowRight />
              </Link>
            </div>
            <TrumpPromptStudio />
          </div>

          <div className="tv-hero-preview">
            <div className="tv-previews" aria-label="Example video previews">
              <article className="tv-preview-card">
                <Image
                  src="/trumpaivideo/hero.webp"
                  alt="Illustrated political rally video scene"
                  fill
                  priority
                  sizes="(max-width: 900px) 90vw, 42vw"
                />
                <div className="tv-preview-shade" />
                <span className="tv-preview-ai">AI parody preview</span>
                <span className="tv-preview-play">
                  <Play fill="currentColor" />
                </span>
                <div className="tv-preview-caption">
                  <span>Rally reaction</span>
                  <strong>“The headline just changed.”</strong>
                </div>
              </article>

              <article className="tv-preview-small tv-preview-small-top">
                <Image
                  src="/trumpaivideo/feature-headline.webp"
                  alt=""
                  fill
                  sizes="180px"
                />
                <span>NEWS DESK</span>
              </article>

              <article className="tv-preview-small tv-preview-small-bottom">
                <Image
                  src="/trumpaivideo/feature-language.webp"
                  alt=""
                  fill
                  sizes="180px"
                />
                <span>GLOBAL CUT</span>
              </article>
            </div>
            <div className="tv-render-status">
              <div>
                <span className="tv-render-icon">
                  <Clapperboard />
                </span>
                <span>
                  <strong>Scene 01</strong>
                  <small>Captions and cutaway ready</small>
                </span>
              </div>
              <span className="tv-render-badge">
                <i />
                Preview
              </span>
            </div>
          </div>
        </div>

        <div className="tv-proof-bar" aria-label="Product highlights">
          {proofPoints.map(([title, detail]) => (
            <div key={title}>
              <Check />
              <span>
                <strong>{title}</strong>
                <small>{detail}</small>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="tv-section tv-feature-section" id="features">
        <div className="tv-section-heading">
          <p className="tv-eyebrow">One brief. A complete concept.</p>
          <h2>Create Trump AI videos that feel native to social.</h2>
          <p>
            Start with the public persona people recognize, then direct the
            setting, reaction, caption, and timing that make the parody land.
          </p>
        </div>

        <div className="tv-feature-grid">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className={`tv-feature-card ${index === 0 ? 'is-large' : ''}`}
            >
              <div className="tv-feature-image">
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  fill
                  sizes={
                    index === 0
                      ? '(max-width: 900px) 92vw, 54vw'
                      : '(max-width: 900px) 92vw, 38vw'
                  }
                />
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="tv-feature-copy">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="tv-section tv-use-cases" id="use-cases">
        <div className="tv-section-heading tv-section-heading-row">
          <div>
            <p className="tv-eyebrow">Made for the moment</p>
            <h2>Create videos that catch the conversation fast.</h2>
          </div>
          <p>
            The best political parody is specific about the idea and immediate
            about the format. Pick a lane, then make the visual payoff obvious.
          </p>
        </div>

        <div className="tv-use-case-grid">
          {useCases.map((item, index) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="tv-use-case-card">
                <div className="tv-use-case-top">
                  <span className="tv-use-case-icon">
                    <Icon />
                  </span>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <p>{item.eyebrow}</p>
                <h3>{item.title}</h3>
                <span className="tv-use-case-body">{item.body}</span>
                <Link href="/pricing">
                  Start this format
                  <ArrowRight />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="tv-section tv-how" id="how-it-works">
        <div className="tv-how-panel">
          <div className="tv-how-intro">
            <p className="tv-eyebrow">How it works</p>
            <h2>Three moves from viral idea to video plan.</h2>
            <p>
              Keep the creative decisions clear. The studio turns your brief
              into a scene-led concept with the pacing already considered.
            </p>
            <TrumpVideoAction
              className="tv-button tv-button-light"
              ctaId="steps_create_video"
            >
              Start your first video
              <ArrowRight />
            </TrumpVideoAction>
          </div>

          <div className="tv-steps">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <article key={step.number}>
                  <div className="tv-step-top">
                    <span>{step.number}</span>
                    <Icon />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="tv-section tv-platform">
        <div className="tv-platform-copy">
          <p className="tv-eyebrow">Your AI video studio</p>
          <h2>One idea. More ways to make it watchable.</h2>
          <p>
            A parody needs more than a prompt. Give every video a recognizable
            setting, a sharp visual beat, and a format built for how people
            watch now.
          </p>
          <ul>
            <li>
              <Mic2 />
              Narration-led scenes
            </li>
            <li>
              <Captions />
              Muted-feed captions
            </li>
            <li>
              <Clock3 />
              Fast, timely production
            </li>
          </ul>
        </div>

        <div className="tv-platform-grid">
          {platformCards.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.title}>
                <Icon />
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="tv-social-proof" aria-labelledby="proof-heading">
        <div className="tv-social-score">
          <span>★</span>
          <div>
            <strong>Made for creators</strong>
            <small>
              Political satire, news reaction, and social storytelling
            </small>
          </div>
        </div>
        <div className="tv-social-quote">
          <p id="proof-heading">
            “The idea is the hard part. TrumpVideo gives the idea a scene,
            captions, and a shareable rhythm.”
          </p>
          <span>Built for the daily news cycle</span>
        </div>
        <div className="tv-social-platforms" aria-label="Video formats">
          <span>TikTok</span>
          <span>Shorts</span>
          <span>Reels</span>
        </div>
      </section>

      <section className="tv-section tv-faq" id="faq">
        <div className="tv-faq-head">
          <p className="tv-eyebrow">Questions</p>
          <h2>FAQs about the Trump AI video generator</h2>
          <p>
            Clear answers before you choose a plan or send your first scene to
            the studio.
          </p>
        </div>
        <div className="tv-faq-list">
          {faqs.map((item, index) => (
            <details key={item.question} open={index === 0}>
              <summary>
                {item.question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="tv-final-cta">
        <div className="tv-final-cta-grid" aria-hidden="true" />
        <div className="tv-final-cta-copy">
          <span className="tv-final-label">
            <i />
            The next headline is already moving
          </span>
          <h2>Create a Trump parody video people want to watch.</h2>
          <p>
            Turn the idea into a scene-led concept with captions, pacing, and a
            ready-to-post format.
          </p>
          <TrumpVideoAction
            className="tv-button tv-button-light tv-button-large"
            ctaId="footer_create_video"
          >
            Create your first video
            <ArrowRight />
          </TrumpVideoAction>
        </div>
        <div className="tv-final-cta-art">
          <Image
            src="/trumpaivideo/cta.webp"
            alt=""
            fill
            sizes="(max-width: 900px) 92vw, 46vw"
          />
          <span className="tv-final-ai">AI-generated parody concept</span>
        </div>
      </section>
    </>
  );
}
