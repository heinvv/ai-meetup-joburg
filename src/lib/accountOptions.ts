export const SIGN_IN_CODE_LENGTH = 6;
export const SIGN_IN_CODE_MINUTES = 10;
export const MAX_NAME_LENGTH = 100;

export const accountFields = {
  announcements: { type: 'boolean', required: false, defaultValue: false },
} as const;

export const SOCIAL_PROVIDERS = [
  { id: 'github', label: 'GitHub' },
  { id: 'google', label: 'Google' },
] as const;

export type SocialProviderId = (typeof SOCIAL_PROVIDERS)[number]['id'];
