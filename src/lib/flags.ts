/**
 * Switches for things that are designed but not ready for the public.
 */
export const flags = {
  /**
   * Sample hours, story, team and reviews. On while you develop, off in a real
   * build, so invented words can never reach a client by accident.
   */
  showSamples: process.env.NEXT_PUBLIC_SHOW_SAMPLES
    ? process.env.NEXT_PUBLIC_SHOW_SAMPLES === "true"
    : process.env.NODE_ENV !== "production",
  /** Turned on when the client area is built (photo-selection branch). */
  clientLogin: false,
};

/** The public address, for example https://example.co.ke. Empty until the site launches. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || null;
