import { betterAuth, BetterAuthOptions } from 'better-auth/minimal';
import { drizzleAdapter } from '@better-auth/drizzle-adapter/relations-v2';
import * as authSchema from '@/database/schema/auth-schema';
import * as appSchema from '@/database/schema/app-schema';
import { db } from '@/database/drizzle';
import { nextCookies } from 'better-auth/next-js';
import { env } from '@/lib/env';
import {
  admin as adminPlugin,
  customSession,
  emailOTP,
  lastLoginMethod,
  openAPI,
  username,
} from 'better-auth/plugins';
import { sendOTPEmail } from '@/emails/actions/send-otp-email';

const schema = {
  ...appSchema,
  ...authSchema,
};

const options = {
  appName: 'Project Elysia',

  database: drizzleAdapter(db, {
    provider: 'pg',
    schema,
    usePlural: true,
  }),
  baseURL: env.BETTER_AUTH_URL,
  basePath: "/auth", 

  trustedOrigins: [
    env.BETTER_AUTH_URL,
    'http://localhost:3000',
    'https://ganeshsingh.me',
    'https://www.ganeshsingh.me',
    'https://obstacle-onward-pretzel.ngrok-free.dev',
  ],

  user: {
    additionalFields: {
      isPremiumUser: {
        type: 'boolean',
        required: true,
        defaultValue: false,
        returned: true,
        input: false,
      },
    },
  },

  advanced: {
    database: {
      generateId: 'uuid',
      joins: true,
    },
  },

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    autoSignIn: true,
  },

  emailVerification: {
    autoSignInAfterVerification: true,
    sendOnSignUp: true,
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          if (user.emailVerified) {
            const username = user.email.split('@')[0];
            return {
              data: {
                ...user,
                username,
              },
            };
          }
          return {
            data: {
              ...user,
            },
          };
        },
      },
    },
  },

  socialProviders: {
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      redirectURI: env.GOOGLE_REDIRECT_URI,
    },
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
      redirectURI: env.GITHUB_REDIRECT_URI,
    },
  },

  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },

  plugins: [
    adminPlugin({
      defaultRole: 'user',
      allowImpersonatingAdmins: false,
    }),
    openAPI({ theme: 'kepler' }),
    lastLoginMethod({
      storeInDatabase: true,
    }),
    username({
      minUsernameLength: 8,
      maxUsernameLength: 20,
      usernameValidator: (username) => {
        if (username === 'admin') return false;
        return true;
      },
    }),
    emailOTP({
      otpLength: 6,
      expiresIn: 300,
      sendVerificationOnSignUp: true,
      overrideDefaultEmailVerification: true,
      sendVerificationOTP: async ({ email, otp, type }) => {
        if (type === 'email-verification') {
          await sendOTPEmail({ email, otp, type: 'email-verification' });
        } else if (type === 'forget-password') {
          await sendOTPEmail({ email, otp, type: 'forget-password' });
        }
      },
    }),
    nextCookies(),
  ],
} satisfies BetterAuthOptions;

export const auth = betterAuth({
  ...options,
  plugins: [
    customSession(async ({ user, session }) => {
      return {
        user: {
          id: user.id,
          name: user.name,
          image: user.image,
          email: user.email,
          emailVerified: user.emailVerified,
          username: user.username,
          lastLoginMethod: user.lastLoginMethod,
          role: user.role,
          isPremiumUser: user.isPremiumUser,
          banned: user.banned,
        },
        session: {
          ipAddress: session.ipAddress,
          expiresAt: session.expiresAt,
          token: session.token,
          impersonatedBy: session.impersonatedBy,
        },
      };
    }, options),
    ...(options.plugins ?? []),
  ],
});


let _schema: ReturnType<typeof auth.api.generateOpenAPISchema>
const getSchema = async () => (_schema ??= auth.api.generateOpenAPISchema())
export const OpenAPI = {
    getPaths: (prefix = '/api/auth') =>
        getSchema().then(({ paths }) => {
            const reference: typeof paths = Object.create(null)
            for (const path of Object.keys(paths)) {
                const key = prefix + path
                reference[key] = paths[path]
                for (const method of Object.keys(paths[path])) {
                    const operation = (reference[key] as any)[method]
                    operation.tags = ['Better Auth']
                }
            }
            return reference
        }) as Promise<any>,
    components: getSchema().then(({ components }) => components) as Promise<any>
} as const

export type UserSession = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.Session.user;
export type Session = typeof auth.$Infer.Session.session;
export type ErrorCode = keyof typeof auth.$ERROR_CODES | 'UNKNOWN';
