import type { Prisma } from '../../generated/prisma/client.js';
import { prisma } from '../lib/prisma.js';

export type UserPayload = {
  name: string;
  email: string;
};

export const listUsers = () => {
  return prisma.user.findMany({
    orderBy: { id: 'desc' },
  });
};

export const getUserById = (id: number) => {
  return prisma.user.findUnique({
    where: { id },
  });
};

export const createUser = (data: UserPayload) => {
  return prisma.user.create({
    data,
  });
};

export const updateUser = (id: number, data: UserPayload) => {
  return prisma.user.update({
    where: { id },
    data,
  });
};

export const deleteUser = (id: number) => {
  return prisma.user.delete({
    where: { id },
  });
};

export const isPrismaNotFoundError = (error: unknown) => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as Prisma.PrismaClientKnownRequestError).code === 'P2025'
  );
};
