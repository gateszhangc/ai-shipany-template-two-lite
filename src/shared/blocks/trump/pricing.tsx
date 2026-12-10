'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Loader2 } from 'lucide-react';
import { useLocale } from 'next-intl';
import { toast } from 'sonner';

import { useAppContext } from '@/shared/contexts/app';
import { cn } from '@/shared/lib/utils';
import { Subscription } from '@/shared/models/subscription';
import { Pricing as PricingType } from '@/shared/types/blocks/pricing';

export function TrumpVideoPricing({
  section,
  currentSubscription,
}: {
  section: PricingType;
  currentSubscription?: Subscription;
}) {
  const locale = useLocale();
  const { user, setIsShowSignModal } = useAppContext();
  const [group, setGroup] = useState(() => {
    const featured = section.groups?.find((item) => item.is_featured);
    return featured?.name || section.groups?.[0]?.name || 'monthly';
  });
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const checkout = async (productId: string) => {
    if (!user) {
      setIsShowSignModal(true);
      return;
    }

    try {
      setLoadingId(productId);
      const response = await fetch('/api/payment/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: productId,
          currency: 'USD',
          locale: locale || 'en',
          payment_provider: 'stripe',
          metadata: { source: 'trumpaivideo.homes' },
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (
        response.status === 401 ||
        /sign in|auth/i.test(result?.message || '')
      ) {
        setIsShowSignModal(true);
        return;
      }
      if (!response.ok || result?.code !== 0) {
        throw new Error(result?.message || 'Checkout could not be started');
      }
      if (!result?.data?.checkoutUrl) {
        throw new Error('Stripe Checkout did not return a URL');
      }

      window.location.assign(result.data.checkoutUrl);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Checkout could not be started'
      );
      setLoadingId(null);
    }
  };

  const visibleItems =
    section.items?.filter((item) => !item.group || item.group === group) || [];

  return (
    <section className="tv-pricing-section" aria-labelledby="plans-heading">
      <div className="tv-pricing-intro">
        <p className="tv-eyebrow">Plans</p>
        <h2 id="plans-heading">Pick the pace of your next post.</h2>
        <p>
          Every plan goes straight to Stripe checkout. No free tier, no payment
          chooser, and no surprise step before your video queue.
        </p>
      </div>

      <div className="tv-pricing-toggle" aria-label="Billing period">
        {section.groups?.map((item) => (
          <button
            key={item.name}
            type="button"
            className={cn(group === item.name && 'is-active')}
            onClick={() => setGroup(item.name || '')}
          >
            {item.title}
            {item.label && <span>{item.label}</span>}
          </button>
        ))}
      </div>

      <div className="tv-pricing-grid">
        {visibleItems.map((item) => {
          const isCurrentPlan =
            currentSubscription?.productId === item.product_id;
          const loading = loadingId === item.product_id;

          return (
            <article
              key={item.product_id}
              className={cn('tv-plan', item.is_featured && 'is-featured')}
            >
              <div className="tv-plan-head">
                <span className="tv-plan-icon" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                {item.label && (
                  <span className="tv-plan-label">{item.label}</span>
                )}
              </div>

              <h3>{item.title}</h3>
              <p className="tv-plan-description">{item.description}</p>

              <div className="tv-plan-price">
                <strong>{item.price}</strong>
                {item.unit && <span>{item.unit}</span>}
                {item.original_price && <del>{item.original_price}</del>}
              </div>
              {item.tip && <p className="tv-plan-tip">{item.tip}</p>}

              <button
                type="button"
                className="tv-button tv-plan-button"
                disabled={Boolean(loadingId) || isCurrentPlan}
                onClick={() => void checkout(item.product_id)}
              >
                {isCurrentPlan ? (
                  'Current plan'
                ) : loading ? (
                  <>
                    <Loader2 className="tv-spin" />
                    Opening Stripe
                  </>
                ) : (
                  <>
                    {item.button?.title || 'Choose this plan'}
                    <ArrowUpRight />
                  </>
                )}
              </button>

              {item.features_title && (
                <p className="tv-plan-features-title">{item.features_title}</p>
              )}
              <ul className="tv-plan-features">
                {item.features?.map((feature) => (
                  <li key={feature}>
                    <Check />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="tv-pricing-footnote">
        <strong>stripe</strong>
        <p>
          Plans are billed in USD, renew automatically, and can be cancelled
          from billing. Generate opens the studio queue only after an active
          plan is confirmed.
        </p>
      </div>
    </section>
  );
}
