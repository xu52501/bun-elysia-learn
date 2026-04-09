import { Elysia } from 'elysia';
import { userApiRoutes } from './routes/api/users.js';
import { webRoutes } from './routes/web/index.js';

export const app = new Elysia()
  .use(webRoutes)
  .use(userApiRoutes);
