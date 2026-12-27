import { createAuthClient } from 'better-auth/react';
import type { auth } from './auth';
import {
  inferAdditionalFields,
  usernameClient,
  lastLoginMethodClient,
  adminClient,
  customSessionClient,
  emailOTPClient,
} from 'better-auth/client/plugins';
import { env } from './env';

export const authClient = createAuthClient({
  plugins: [
    usernameClient(),
    adminClient(),
    emailOTPClient(),
    customSessionClient<typeof auth>(),
    lastLoginMethodClient(),
    inferAdditionalFields<typeof auth>(),
  ],
  basePath:"/auth", 
  baseURL: typeof window !== 'undefined' ? window.location.origin : env.BETTER_AUTH_URL,
  fetchOptions: {
    credentials: 'include',
  },
});

export type UserSession = typeof authClient.$Infer.Session;
export type User = typeof authClient.$Infer.Session.user;
export type Session = typeof authClient.$Infer.Session.session;
