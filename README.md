# Trump AI Video

English-only creator-studio site for **Trump AI Video** at
`https://trumpaivideo.homes`, built from the ShipAny template and designed for
clearly labeled political-parody video concepts.

## Local development

```bash
pnpm install
pnpm dev
```

## Verification

```bash
pnpm exec tsc --noEmit
pnpm build
```

## Product flow

- Generate while signed out: opens the Google sign-in dialog.
- Generate while signed in without a paid plan: redirects to `/pricing`.
- Generate while signed in with an active subscription: opens the concept
  TrumpVideo studio queue.
- Pricing buttons open Stripe hosted Checkout directly with no provider picker.

The repository contains no production credentials and performs no deployment.
