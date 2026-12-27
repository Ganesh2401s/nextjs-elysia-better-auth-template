import { auth, OpenAPI } from '@/lib/auth';
import { Elysia } from 'elysia';
import { cors } from '@elysia/cors';
import { openapi } from '@elysia/openapi';

const betterAuth = new Elysia({ name: 'better-auth' }).mount(auth.handler).macro({
  auth: {
    async derive({ status, request: { headers } }) {
      const session = await auth.api.getSession({
        headers,
      });
      if (!session) return status(401, 'Unauthorized');
      return {
        user: session.user,
        session: session.session,
      };
    },
  },
});

export const app = new Elysia({ prefix: '/api' })
  .use(betterAuth)
  .get('/', 'Welcome to Elysia 2 API.')
  .get(
    '/user',
    {
      auth: true,
    },
    ({ user }) => user
  )
  .use(
    cors({
      origin: process.env.BETTER_AUTH_URL,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
      credentials: true,
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  )
  .use(
    openapi({
      documentation: {
        components: await OpenAPI.components,
        paths: await OpenAPI.getPaths(),
      },
    })
  );

export type App = typeof app;

export const GET = app.fetch;
export const POST = app.fetch;
export const DELETE = app.fetch;
export const PUT = app.fetch;
export const PATCH = app.fetch;
export const OPTIONS = app.fetch;
