/**
 * Directory feature flags.
 *
 * Activation checklist (also in README):
 * 1. Add real profiles to entries.ts with visibility "public" or "unlisted".
 * 2. Set directoryEnabled to true — unlocks /moderatori routes.
 * 3. Set showInNavigation to true when the section should appear in header/footer.
 * 4. Confirm portraits/gallery assets exist under public/ (or your CDN paths).
 * 5. Smoke-test inquiry links: /kontakt?moderator=<slug>
 *
 * Keep both flags false until at least one approved public profile exists.
 */
export const moderatorDirectorySettings = {
  /** When false, /moderatori and /moderatori/[slug] return 404. */
  directoryEnabled: true,
  /** When true (and directoryEnabled), include Moderátori in main and footer nav. */
  showInNavigation: false,
} as const;
