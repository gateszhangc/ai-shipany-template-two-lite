import { Check, CreditCard, LockKeyhole, Sparkles } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { TrumpVideoPricing } from '@/shared/blocks/trump/pricing';
import { getMetadata } from '@/shared/lib/seo';
import { getCurrentSubscription } from '@/shared/models/subscription';
import { getUserInfo } from '@/shared/models/user';
import { Pricing as PricingType } from '@/shared/types/blocks/pricing';

export const revalidate = 3600;

export const generateMetadata = getMetadata({
  title: 'Pricing — Trump AI Video Studio',
  description:
    'Choose a Trump AI Video plan and continue directly to Stripe Checkout. Paid plans only, with Google sign-in and one-click plan access.',
  canonicalUrl: '/pricing',
  imageUrl: '/trumpaivideo/og.jpg',
});

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  let currentSubscription;
  try {
    const user = await getUserInfo();
    if (user) {
      currentSubscription = await getCurrentSubscription(user.id);
    }
  } catch (error) {
    console.log('getting current subscription failed:', error);
  }

  const t = await getTranslations('pages.pricing');
  const section = t.raw('page.sections.pricing') as PricingType;

  return (
    <>
      <section className="tv-page-hero">
        <div className="tv-page-orbit" aria-hidden="true" />
        <p className="tv-eyebrow">TrumpVideo plans</p>
        <h1>Keep the idea moving.</h1>
        <p>
          Pick a monthly or annual plan, continue straight to Stripe, and sign
          in with Google when you are ready to generate.
        </p>
        <div className="tv-page-hero-points">
          <span>
            <LockKeyhole />
            Google sign-in
          </span>
          <span>
            <CreditCard />
            Stripe checkout
          </span>
          <span>
            <Sparkles />
            No provider picker
          </span>
        </div>
      </section>

      <TrumpVideoPricing
        section={section}
        currentSubscription={currentSubscription}
      />

      <section className="tv-pricing-note">
        <div>
          <h2>What happens after checkout?</h2>
          <p>
            Return to the studio, sign in with Google, and generate. The site
            verifies your active plan first, then opens the video queue.
          </p>
        </div>
        <ul>
          <li>
            <Check />
            Plan access tied to your Google account
          </li>
          <li>
            <Check />
            Billing history inside your account
          </li>
          <li>
            <Check />
            Cancel from billing at any time
          </li>
        </ul>
      </section>
    </>
  );
}
