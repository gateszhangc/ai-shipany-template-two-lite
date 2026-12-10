'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronDown,
  CreditCard,
  Loader2,
  LogOut,
  Menu,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { toast } from 'sonner';

import { signOut } from '@/core/auth/client';
import { SignUser } from '@/shared/blocks/sign/sign-user';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { useAppContext } from '@/shared/contexts/app';
import { trackEvent } from '@/shared/lib/analytics';

export const QUEUE_QUERY = 'queued';
export const QUEUE_EVENT = 'trumpvideo:queue';
const QUEUE_INTENT_KEY = 'trumpvideo:queue-intent';

const initialQueueParam = (() => {
  if (typeof window === 'undefined') return null;
  try {
    return new URLSearchParams(window.location.search).get(QUEUE_QUERY);
  } catch {
    return null;
  }
})();

function readQueueIntent() {
  try {
    return window.sessionStorage.getItem(QUEUE_INTENT_KEY) === '1';
  } catch {
    return false;
  }
}

function writeQueueIntent(value: boolean) {
  try {
    if (value) {
      window.sessionStorage.setItem(QUEUE_INTENT_KEY, '1');
    } else {
      window.sessionStorage.removeItem(QUEUE_INTENT_KEY);
    }
  } catch {
    // The queue still works when sessionStorage is unavailable.
  }
}

function openQueue() {
  window.dispatchEvent(new Event(QUEUE_EVENT));
}

function useTrumpAction() {
  const router = useRouter();
  const { user, isCheckSign, setIsShowSignModal } = useAppContext();
  const [checking, setChecking] = useState(false);

  const act = useCallback(
    async (ctaId: string) => {
      if (checking || isCheckSign) return;

      if (!user) {
        trackEvent('cta_click', { cta_id: ctaId, destination: 'sign_in' });
        setIsShowSignModal(true);
        return;
      }

      setChecking(true);
      try {
        const response = await fetch('/api/user/get-subscription', {
          method: 'POST',
        });
        const result = await response.json().catch(() => ({}));

        if (!response.ok || result?.code !== 0) {
          trackEvent('cta_click', { cta_id: ctaId, destination: 'sign_in' });
          setIsShowSignModal(true);
          return;
        }

        if (!result?.data?.subscribed) {
          trackEvent('cta_click', { cta_id: ctaId, destination: '/pricing' });
          router.push('/pricing');
          return;
        }

        trackEvent('cta_click', { cta_id: ctaId, destination: 'queue' });
        if (window.location.pathname === '/') {
          writeQueueIntent(false);
          openQueue();
          return;
        }

        writeQueueIntent(true);
        router.push(`/?${QUEUE_QUERY}=1`);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : 'Please try again'
        );
      } finally {
        setChecking(false);
      }
    },
    [checking, isCheckSign, router, setIsShowSignModal, user]
  );

  return { act, checking };
}

export function TrumpVideoMark({ size = 34 }: { size?: number }) {
  return (
    <span
      className="tv-mark"
      aria-hidden="true"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 40 40" fill="none">
        <path
          d="M20 2.75 24.9 15.1 38 16.22l-9.98 8.66L30.93 38 20 30.76 9.07 38l2.91-13.12L2 16.22l13.1-1.12L20 2.75Z"
          fill="currentColor"
        />
        <path d="m16.2 14.4 10.15 5.61L16.2 25.6V14.4Z" fill="white" />
      </svg>
    </span>
  );
}

export function TrumpVideoLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`tv-brand ${className}`} aria-label="Trump AI Video">
      <TrumpVideoMark size={34} />
      <span className="tv-brand-lockup">
        <span className="tv-brand-name">TrumpVideo</span>
        <span className="tv-brand-ai">AI STUDIO</span>
      </span>
    </span>
  );
}

export function TrumpVideoAction({
  children,
  className = 'tv-button tv-button-primary',
  ctaId = 'trumpvideo_generate',
}: {
  children: React.ReactNode;
  className?: string;
  ctaId?: string;
}) {
  const { act, checking } = useTrumpAction();

  return (
    <button
      type="button"
      className={className}
      disabled={checking}
      onClick={() => void act(ctaId)}
    >
      {checking ? (
        <>
          <Loader2 aria-hidden="true" className="tv-spin" />
          Checking plan
        </>
      ) : (
        children
      )}
    </button>
  );
}

function AccountControl() {
  const router = useRouter();
  const { user, isCheckSign, setIsShowSignModal, setUser } = useAppContext();

  if (isCheckSign) {
    return (
      <span className="tv-account-loading" aria-label="Checking account">
        <Loader2 className="tv-spin" />
      </span>
    );
  }

  if (!user) {
    return (
      <button
        type="button"
        className="tv-nav-signin"
        onClick={() => setIsShowSignModal(true)}
      >
        Log in
      </button>
    );
  }

  const initial = (user.name || user.email || 'T').charAt(0).toUpperCase();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" className="tv-account-trigger">
          {user.image ? (
            <Image
              src={user.image}
              alt=""
              width={28}
              height={28}
              className="tv-avatar-image"
            />
          ) : (
            <span className="tv-avatar-fallback">{initial}</span>
          )}
          <span className="tv-account-name">
            {(user.name || user.email || 'Account').split(' ')[0]}
          </span>
          <ChevronDown aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="tv-dropdown">
        <div className="tv-dropdown-meta">
          <strong>{user.name || 'TrumpVideo account'}</strong>
          <span>{user.email}</span>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/settings/billing">
            <CreditCard />
            Billing
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            signOut({
              fetchOptions: {
                onSuccess: () => {
                  setUser(null);
                  router.refresh();
                },
              },
            })
          }
        >
          <LogOut />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const primaryNav = [
  ['AI video', '/#generator'],
  ['Features', '/#features'],
  ['How it works', '/#how-it-works'],
  ['Pricing', '/pricing'],
] as const;

export function TrumpVideoHeader() {
  const [open, setOpen] = useState(false);
  const { setIsShowSignModal } = useAppContext();

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get('signin') !== '1') return;
      setIsShowSignModal(true);
      url.searchParams.delete('signin');
      window.history.replaceState(null, '', url.toString());
    } catch {
      // The header still works without query-string handling.
    }
  }, [setIsShowSignModal]);

  return (
    <header className="tv-header">
      <div className="tv-header-inner">
        <Link
          href="/"
          className="tv-logo-link"
          aria-label="Trump AI Video home"
        >
          <TrumpVideoLogo />
        </Link>

        <nav className="tv-nav" aria-label="Primary">
          {primaryNav.map(([label, href]) => (
            <Link key={label} href={href}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="tv-header-actions">
          <AccountControl />
          <TrumpVideoAction
            className="tv-button tv-button-primary tv-header-cta"
            ctaId="header_generate"
          >
            Create video
            <Sparkles />
          </TrumpVideoAction>
        </div>

        <button
          className="tv-menu-button"
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="tv-mobile-menu">
          {primaryNav.map(([label, href]) => (
            <Link key={label} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <div className="tv-mobile-menu-actions">
            <AccountControl />
            <TrumpVideoAction
              className="tv-button tv-button-primary"
              ctaId="mobile_generate"
            >
              Create video
            </TrumpVideoAction>
          </div>
        </div>
      )}

      <div className="tv-session-bootstrap" aria-hidden="true">
        <SignUser
          googleOnly
          signModalClassName="tv-sign-dialog"
          userNav={{ items: [] }}
        />
      </div>
    </header>
  );
}

export function TrumpPromptStudio() {
  const [prompt, setPrompt] = useState('');
  const [format, setFormat] = useState('TikTok');
  const [tone, setTone] = useState('Satirical spot');
  const { act, checking } = useTrumpAction();

  const examples = [
    'A rally-style response to tonight’s biggest headline',
    'A mock press briefing about a breaking economic story',
    'A cinematic parody ad with cheering supporters',
  ];

  return (
    <form
      className="tv-prompt"
      onSubmit={(event) => {
        event.preventDefault();
        void act('hero_generate');
      }}
    >
      <div className="tv-prompt-topline">
        <span>
          <i />
          Studio ready
        </span>
        <span>AI parody · 8 sec</span>
      </div>
      <label className="tv-prompt-label" htmlFor="tv-prompt-input">
        Describe the scene
      </label>
      <textarea
        id="tv-prompt-input"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        placeholder="A high-energy rally-style parody where an AI host reacts to tonight’s viral headline..."
        rows={4}
      />
      <div className="tv-prompt-examples" aria-label="Prompt examples">
        {examples.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => setPrompt(example)}
          >
            {example}
          </button>
        ))}
      </div>
      <div className="tv-prompt-controls">
        <label>
          <span>Format</span>
          <select value={format} onChange={(e) => setFormat(e.target.value)}>
            <option>TikTok</option>
            <option>YouTube Shorts</option>
            <option>Instagram Reels</option>
            <option>Landscape</option>
          </select>
        </label>
        <label>
          <span>Style</span>
          <select value={tone} onChange={(e) => setTone(e.target.value)}>
            <option>Satirical spot</option>
            <option>Breaking-news parody</option>
            <option>Rally cinematic</option>
            <option>Meme edit</option>
          </select>
        </label>
        <button type="submit" className="tv-prompt-submit" disabled={checking}>
          {checking ? (
            <Loader2 className="tv-spin" />
          ) : (
            <Play fill="currentColor" />
          )}
          Generate
        </button>
      </div>
      <p className="tv-prompt-note">
        Google login required. An active plan opens your video queue.
      </p>
    </form>
  );
}

const footerGroups = [
  {
    title: 'Create',
    links: [
      ['Trump AI video', '/#generator'],
      ['Features', '/#features'],
      ['How it works', '/#how-it-works'],
      ['Pricing', '/pricing'],
    ],
  },
  {
    title: 'Use cases',
    links: [
      ['Political parody', '/#use-cases'],
      ['News reaction', '/#use-cases'],
      ['Social ads', '/#use-cases'],
      ['Global commentary', '/#use-cases'],
    ],
  },
  {
    title: 'Legal',
    links: [
      ['Privacy Policy', '/privacy-policy'],
      ['Terms of Service', '/terms-of-service'],
    ],
  },
] as const;

export function TrumpVideoFooter() {
  return (
    <footer className="tv-footer">
      <div className="tv-footer-grid">
        <div className="tv-footer-brand">
          <TrumpVideoLogo />
          <p>
            Original AI video ideas for the fast-moving political news cycle.
            Built for parody, commentary, and social storytelling.
          </p>
          <span className="tv-footer-disclaimer">
            Independent satire tool. Not affiliated with or endorsed by Donald
            Trump or any political campaign.
          </span>
        </div>

        {footerGroups.map((group) => (
          <div className="tv-footer-column" key={group.title}>
            <h2>{group.title}</h2>
            {group.links.map(([label, href]) => (
              <Link key={label} href={href}>
                {label}
              </Link>
            ))}
          </div>
        ))}
      </div>

      <div className="tv-footer-base">
        <span>© 2026 Trump AI Video</span>
        <span className="tv-footer-status">
          <i />
          English only
        </span>
        <span>trumpaivideo.homes</span>
      </div>
    </footer>
  );
}

const waitSteps = [
  'Writing your shot list',
  'Casting the AI parody host',
  'Building the rally stage',
  'Layering captions and sound',
  'Rendering your first cut',
];

export function TrumpVideoQueueOverlay() {
  const router = useRouter();
  const { isCheckSign, setIsShowSignModal } = useAppContext();
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState(184_206);
  const [progress, setProgress] = useState(22);
  const [step, setStep] = useState(0);
  const [waited, setWaited] = useState(0);
  const openedAt = useRef<number | null>(null);
  const gateChecked = useRef(false);

  const show = useCallback(() => {
    openedAt.current = Date.now();
    setPosition(184_206);
    setProgress(22);
    setStep(0);
    setWaited(0);
    setOpen(true);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get(QUEUE_QUERY) !== '1') {
        url.searchParams.set(QUEUE_QUERY, '1');
        window.history.replaceState(null, '', url.toString());
      }
    } catch {
      // The queue still runs if history is unavailable.
    }
  }, []);

  const hide = useCallback(() => {
    setOpen(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete(QUEUE_QUERY);
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore history failures.
    }
  }, []);

  useEffect(() => {
    const listener = () => show();
    window.addEventListener(QUEUE_EVENT, listener);
    return () => window.removeEventListener(QUEUE_EVENT, listener);
  }, [show]);

  const stripQueueParam = useCallback(() => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete(QUEUE_QUERY);
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore history failures.
    }
  }, []);

  const verifyAccess = useCallback(async () => {
    try {
      const response = await fetch('/api/user/get-subscription', {
        method: 'POST',
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result?.code === 0) {
        if (result?.data?.subscribed) {
          writeQueueIntent(false);
          return true;
        }

        stripQueueParam();
        writeQueueIntent(false);
        router.replace('/pricing');
        return false;
      }
    } catch {
      // Fall through to sign-in.
    }

    stripQueueParam();
    writeQueueIntent(false);
    setIsShowSignModal(true);
    return false;
  }, [router, setIsShowSignModal, stripQueueParam]);

  useEffect(() => {
    if (isCheckSign || gateChecked.current) return;
    const deepLinked =
      initialQueueParam === '1' ||
      new URLSearchParams(window.location.search).get(QUEUE_QUERY) === '1';
    if (!deepLinked && !readQueueIntent()) return;

    gateChecked.current = true;
    void (async () => {
      const allowed = await verifyAccess();
      if (allowed) show();
    })();
  }, [isCheckSign, verifyAccess, show]);

  useEffect(() => {
    if (!open) return;
    const tick = window.setInterval(() => {
      setPosition((current) =>
        Math.max(4, current - Math.round(2 + Math.random() * 8))
      );
      setProgress((current) => (current >= 96 ? 22 : current + 1));
      setStep((current) => (current + 1) % waitSteps.length);
      setWaited(
        Math.round((Date.now() - (openedAt.current || Date.now())) / 1000)
      );
    }, 1500);
    return () => window.clearInterval(tick);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') hide();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, hide]);

  if (!open) return null;

  const minutes = Math.floor(waited / 60);
  const seconds = String(waited % 60).padStart(2, '0');

  return (
    <div className="tv-queue-overlay" role="status" aria-live="polite">
      <div className="tv-queue-card">
        <div className="tv-queue-visual" aria-hidden="true">
          <span className="tv-queue-orbit tv-queue-orbit-a" />
          <span className="tv-queue-orbit tv-queue-orbit-b" />
          <span className="tv-queue-orbit tv-queue-orbit-c" />
          <span className="tv-queue-play">
            <Play fill="currentColor" />
          </span>
        </div>
        <p className="tv-eyebrow">TrumpVideo Studio</p>
        <h2>Your video is in the queue</h2>
        <p className="tv-queue-step">{waitSteps[step]}…</p>
        <div className="tv-queue-position">
          #{position.toLocaleString('en-US')}
        </div>
        <div className="tv-queue-bar" aria-hidden="true">
          <i style={{ width: `${progress}%` }} />
        </div>
        <div className="tv-queue-meta">
          <span>
            Elapsed {minutes}:{seconds}
          </span>
          <span>Rendering room secured</span>
        </div>
        <p className="tv-queue-note">
          Keep this tab open. This concept queue holds your place while the
          studio finishes the cut.
        </p>
        <button type="button" className="tv-queue-leave" onClick={hide}>
          Leave queue
        </button>
      </div>
    </div>
  );
}
