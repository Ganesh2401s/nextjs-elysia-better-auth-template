import * as z from 'zod';

const serverEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),

  DATABASE_URL: z
    .string({ error: 'DATABASE_URL is required' })
    .min(1, 'DATABASE_URL must not be empty'),

  BETTER_AUTH_SECRET: z
    .string({ error: 'BETTER_AUTH_SECRET is required' })
    .min(1, 'BETTER_AUTH_SECRET must not be empty'),

  BETTER_AUTH_URL: z.url({ error: 'BETTER_AUTH_URL must be a valid URL' }),

  GITHUB_CLIENT_ID: z
    .string({ error: 'GITHUB_CLIENT_ID is required' })
    .min(1, 'GITHUB_CLIENT_ID must not be empty'),

  GITHUB_CLIENT_SECRET: z
    .string({ error: 'GITHUB_CLIENT_SECRET is required' })
    .min(1, 'GITHUB_CLIENT_SECRET must not be empty'),

  GITHUB_REDIRECT_URI: z.url({
    error: 'GITHUB_REDIRECT_URI must be a valid URL',
  }),

  GOOGLE_CLIENT_ID: z
    .string({ error: 'GOOGLE_CLIENT_ID is required' })
    .min(1, 'GOOGLE_CLIENT_ID must not be empty'),

  GOOGLE_CLIENT_SECRET: z
    .string({ error: 'GOOGLE_CLIENT_SECRET is required' })
    .min(1, 'GOOGLE_CLIENT_SECRET must not be empty'),

  GOOGLE_REDIRECT_URI: z.url({
    error: 'GOOGLE_REDIRECT_URI must be a valid URL',
  }),

  RESEND_API_KEY: z
    .string({ error: 'RESEND_API_KEY is required' })
    .min(1, 'RESEND_API_KEY must not be empty'),

  RESEND_EMAIL: z.email({
    error: 'RESEND_EMAIL must be a valid email address',
  }),

  ALLOWED_ORIGINS: z.string().default('http://localhost:3000'),
});

export type Env = z.infer<typeof serverEnvSchema>;

function validateServerEnv(): Env {
  if (typeof window !== 'undefined') {
    return process.env as unknown as Env;
  }

  const result = serverEnvSchema.safeParse(process.env);

  if (!result.success) {
    const issues = result.error.issues.map((issue) => {
      const key = issue.path.join('.') || '(unknown)';
      return `  ❌  ${key.padEnd(32)} ${issue.message}`;
    });

    console.error(
      [
        '',
        '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
        '  🔴  ENVIRONMENT VALIDATION FAILED',
        '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
        `  ${issues.length} variable(s) are missing or invalid:\n`,
        ...issues,
        '',
        '  💡  Check your .env.local (development) or',
        '      .env.production (production) file and ensure',
        '      every variable listed above is present.',
        '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
        '',
      ].join('\n')
    );

    throw new Error(
      `Environment validation failed — ${issues.length} variable(s) missing or invalid.`
    );
  }

  return result.data;
}

export const env = validateServerEnv();
