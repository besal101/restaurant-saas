import { db } from "@pos/db";

/**
 * Helper to safely execute database queries with error handling
 */
export async function executeQuery<T>(
  queryFn: () => Promise<T>,
  errorMessage = "Database operation failed"
): Promise<T> {
  try {
    return await queryFn();
  } catch (error) {
    console.error(errorMessage, error);
    throw error;
  }
}

/**
 * Pagination helper
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export function getPaginationParams(input: PaginationParams) {
  const page = Math.max(1, input.page ?? 1);
  const limit = Math.min(100, Math.max(1, input.limit ?? 10));
  const offset = (page - 1) * limit;

  return { page, limit, offset };
}

export { db };
