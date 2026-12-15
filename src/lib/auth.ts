import { betterAuth } from 'better-auth';
import { APIError } from 'better-auth/api';
import { captcha, emailOTP } from 'better-auth/plugins';
import { MAX_NAME_LENGTH, SIGN_IN_CODE_LENGTH, SIGN_IN_CODE_MINUTES, accountFields, type SocialProviderId } from './accountOptions';
import { deleteCommentsByUser } from './comments';
import { sendEmail, signInCodeEmail } from './email';

export interface AuthEnv {
  DB: D1Database;
  BETTER_AUTH_SECRET: string;
  TURNSTILE_SECRET_KEY: string;
  RESEND_API_KEY?: string;
  RSVP_FROM_EMAIL: string;
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
}

const DAY_SECONDS = 86_400;
const SEND_CODE_PATH = '/email-otp/send-verification-otp';
const CHECK_CODE_PATH = '/sign-in/email-otp';

async function withShortName<T extends { name?: string }>(user: T) {
  return { data: user.name === undefined ? user : { ...user, name: user.name.trim().slice(0, MAX_NAME_LENGTH) } };
}

function credentials(clientId?: string, clientSecret?: string) {
  return clientId && clientSecret ? { clientId, clientSecret } : undefined;
}

function configuredProviders(env: AuthEnv) {
  const github = credentials(env.GITHUB_CLIENT_ID, env.GITHUB_CLIENT_SECRET);
  const google = credentials(env.GOOGLE_CLIENT_ID, env.GOOGLE_CLIENT_SECRET);
  return { ...(github && { github }), ...(google && { google }) };
}

export function configuredProviderIds(env: AuthEnv): SocialProviderId[] {
  return Object.keys(configuredProviders(env)) as SocialProviderId[];
}

export function createAuth(env: AuthEnv, origin: string) {
  return betterAuth({
    database: env.DB,
    secret: env.BETTER_AUTH_SECRET,
    baseURL: origin,
    telemetry: { enabled: false },
    session: { expiresIn: 30 * DAY_SECONDS, freshAge: 0 },
    socialProviders: configuredProviders(env),
    account: { encryptOAuthTokens: true },
    user: {
      additionalFields: accountFields,
      deleteUser: { enabled: true, beforeDelete: ({ id }) => deleteCommentsByUser(env.DB, id) },
    },
    databaseHooks: {
      user: { create: { before: withShortName }, update: { before: withShortName } },
    },
    rateLimit: {
      enabled: true,
      storage: 'database',
      customRules: {
        [SEND_CODE_PATH]: { window: 600, max: 20 },
        [CHECK_CODE_PATH]: { window: 60, max: 20 },
      },
    },
    advanced: { ipAddress: { ipAddressHeaders: ['cf-connecting-ip'] } },
    plugins: [
      captcha({ provider: 'cloudflare-turnstile', secretKey: env.TURNSTILE_SECRET_KEY, endpoints: [SEND_CODE_PATH] }),
      emailOTP({
        otpLength: SIGN_IN_CODE_LENGTH,
        expiresIn: SIGN_IN_CODE_MINUTES * 60,
        storeOTP: 'hashed',
        async sendVerificationOTP({ email, otp, type }) {
          if (type !== 'sign-in') return;
          const sent = await sendEmail({ apiKey: env.RESEND_API_KEY, from: env.RSVP_FROM_EMAIL }, signInCodeEmail(email, otp));
          if (!sent) throw new APIError('BAD_GATEWAY', { message: 'We could not send the email. Please try again.' });
        },
      }),
    ],
  });
}
