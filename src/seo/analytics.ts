import { track } from '@vercel/analytics';

export type AnalyticsEventName =
  | 'Email me'
  | 'Resume download'
  | 'LinkedIn click'
  | 'Hire me';

export function trackEvent(name: AnalyticsEventName, props?: Record<string, string>) {
  try {
    track(name, props);
  } catch {
    // No-op if analytics is blocked or unavailable
  }
}
