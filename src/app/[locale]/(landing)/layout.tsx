import '@/config/style/trump.css';

import { ReactNode } from 'react';

import {
  TrumpVideoFooter,
  TrumpVideoHeader,
  TrumpVideoQueueOverlay,
} from '@/shared/blocks/trump/site';

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="tv-shell">
      <TrumpVideoHeader />
      <main className="tv-main">{children}</main>
      <TrumpVideoFooter />
      <TrumpVideoQueueOverlay />
    </div>
  );
}
