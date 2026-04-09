import { Elysia, t } from 'elysia';
import {
  createUser,
  deleteUser,
  getUserById,
  isPrismaNotFoundError,
  listUsers,
  updateUser,
} from '../../services/users.js';

const userBodySchema = t.Object({
  name: t.String({ minLength: 1 }),
  email: t.String({ format: 'email' }),
});

const parseId = (value: string) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

export const userApiRoutes = new Elysia({ prefix: '/api/users' })
  .get('/', async () => {
    const users = await listUsers();
    return { data: users };
  })
  .get('/:id', async ({ params, set }) => {
    const id = parseId(params.id);

    if (!id) {
      set.status = 400;
      return { message: 'Invalid user id' };
    }

    const user = await getUserById(id);

    if (!user) {
      set.status = 404;
      return { message: 'User not found' };
    }

    return { data: user };
  })
  .post(
    '/',
    async ({ body, set }) => {
      const user = await createUser(body);
      set.status = 201;
      return { data: user, message: 'User created' };
    },
    {
      body: userBodySchema,
    },
  )
  .put(
    '/:id',
    async ({ params, body, set }) => {
      const id = parseId(params.id);

      if (!id) {
        set.status = 400;
        return { message: 'Invalid user id' };
      }

      try {
        const user = await updateUser(id, body);
        return { data: user, message: 'User updated' };
      } catch (error) {
        if (isPrismaNotFoundError(error)) {
          set.status = 404;
          return { message: 'User not found' };
        }

        throw error;
      }
    },
    {
      body: userBodySchema,
    },
  )
  .delete('/:id', async ({ params, set }) => {
    const id = parseId(params.id);

    if (!id) {
      set.status = 400;
      return { message: 'Invalid user id' };
    }

    try {
      await deleteUser(id);
      return { message: 'User deleted' };
    } catch (error) {
      if (isPrismaNotFoundError(error)) {
        set.status = 404;
        return { message: 'User not found' };
      }

      throw error;
    }
  });
