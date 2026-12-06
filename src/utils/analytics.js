import { track } from '@vercel/analytics';

export function trackEvent(name, props) {
  try {
    if (typeof window === 'undefined') return;
    track(name, props);
  } catch {
    // Ignore analytics errors in blocked/offline environments
  }
}
