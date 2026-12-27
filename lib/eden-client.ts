import { treaty } from '@elysia/eden';
import type { App } from '@/app/api/[[...slug]]/route';

const baseURL =
  typeof window === 'undefined'
    ? (process.env.NEXT_BETTER_AUTH_URL ?? 'http://localhost:3000')
    : window.location.origin;

const app = treaty<App>(baseURL);

// response type: 'Hi Elysia'
// const { data, error } = await app.api.get();
