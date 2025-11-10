import { TRPCError } from "@trpc/server";

export class AppError extends Error {
  constructor(
    public code: string,
    public statusCode: number,
    message: string,
    public cause?: unknown
  ) {
    super(message);
    this.name = "AppError";
  }
}

export const createError = {
  notFound: (resource: string, id?: string) =>
    new TRPCError({
      code: "NOT_FOUND",
      message: `${resource}${id ? ` with id ${id}` : ""} not found`,
    }),

  unauthorized: (message = "Unauthorized") =>
    new TRPCError({
      code: "UNAUTHORIZED",
      message,
    }),

  forbidden: (message = "Forbidden") =>
    new TRPCError({
      code: "FORBIDDEN",
      message,
    }),

  badRequest: (message: string) =>
    new TRPCError({
      code: "BAD_REQUEST",
      message,
    }),

  internal: (message = "Internal server error", cause?: unknown) =>
    new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message,
      cause,
    }),

  conflict: (message: string) =>
    new TRPCError({
      code: "CONFLICT",
      message,
    }),
};
