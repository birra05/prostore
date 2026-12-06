import { Prisma } from '@prisma/client';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ZodError } from 'zod';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const convertToPlainObject = <T>(value: T): T => {
  return JSON.parse(JSON.stringify(value));
};

export const formatNumberWithDecimal = (number: number): string => {
  const [int, decimal = ''] = number.toString().split('.');

  return `${int}.${decimal.padEnd(2, '0')}`;
};

export const formatError = async (error: unknown) => {
  if (error instanceof ZodError) {
    return error.errors.map((field) => field.message).join('. ');
  } else if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2002'
  ) {
    const field = Array.isArray(error.meta?.target)
      ? String(error.meta.target[0])
      : 'Field';
    return `${field.charAt(0).toUpperCase()}${field.slice(1)} already exists`;
  }

  return error instanceof Error ? error.message : JSON.stringify(error);
};
