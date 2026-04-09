import 'dotenv/config';
import { Elysia, t } from 'elysia';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client.js';

type UserBody = {
  name: string;
  email: string;
};

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not set');
}

const adapter = new PrismaMariaDb(connectionString);
const prisma = new PrismaClient({ adapter });

const app = new Elysia()
  .get('/', () => 'Hello Elysia')
  .get('/users', async () => await prisma.user.findMany())
  .get('/users/:id', async ({ params }) => {
    const id = Number(params.id);
    return await prisma.user.findUnique({
      where: { id },
    });
  })
  .post(
    '/users',
    async ({ body }) => {
      const data = body as UserBody;
      return await prisma.user.create({
        data,
      });
    },
    {
      body: t.Object({
        name: t.String(),
        email: t.String({ format: 'email' }),
      }),
    },
  )
  .put(
    '/users/:id',
    async ({ params, body }) => {
      const id = Number(params.id);
      const data = body as UserBody;
      return await prisma.user.update({
        where: { id },
        data,
      });
    },
    {
      body: t.Object({
        name: t.String(),
        email: t.String({ format: 'email' }),
      }),
    },
  )
  .delete('/users/:id', async ({ params }) => {
    const id = Number(params.id);
    await prisma.user.delete({
      where: { id },
    });
    return { success: true };
  })
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
