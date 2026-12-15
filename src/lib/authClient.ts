import { emailOTPClient, inferAdditionalFields } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';
import { accountFields } from './accountOptions';

export const authClient = createAuthClient({
  plugins: [emailOTPClient(), inferAdditionalFields({ user: accountFields })],
});

export type AccountUser = typeof authClient.$Infer.Session.user;

const errorMessages: Record<string, string> = {
  INVALID_OTP: "That code isn't right. Check the email and try again.",
  OTP_EXPIRED: 'That code has expired. Please ask for a new one.',
  TOO_MANY_ATTEMPTS: 'Too many wrong codes. Please ask for a new one.',
};

export interface AuthError {
  code?: string;
  message?: string;
  status: number;
}

export function authErrorMessage({ code, message, status }: AuthError): string {
  if (code && errorMessages[code]) return errorMessages[code];
  if (status === 429) return 'Too many attempts. Please wait a few minutes and try again.';
  return message || 'Something went wrong. Please try again.';
}
