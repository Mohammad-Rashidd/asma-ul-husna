import api from "../lib/api";

import type { AllahName } from "../features/names/types/name";

import type { ApiResponse, PaginatedApiResponse } from "../types/api";

// GET ALL NAMES

export async function getAllNames(): Promise<AllahName[]> {
  const response = await api.get<PaginatedApiResponse<AllahName[]>>("/names", {
    params: {
      page: 1,
      limit: 99,
    },
  });

  return response.data.data;
}

// GET INDIVIDUAL NAME

export async function getNameById(id: number): Promise<AllahName> {
  const response = await api.get<ApiResponse<AllahName>>(`/names/${id}`);

  return response.data.data;
}

// SEARCH NAMES

export async function searchNames(query: string): Promise<AllahName[]> {
  const response = await api.get<
    ApiResponse<AllahName[]> & {
      count: number;
    }
  >("/names/search", {
    params: {
      q: query,
    },
  });

  return response.data.data;
}

// GET PREVIOUS AND NEXT NAMES

export async function getRelatedNames(id: number) {
  const response = await api.get<
    ApiResponse<{
      current: AllahName;
      previous: AllahName | null;
      next: AllahName | null;
    }>
  >(`/names/${id}/related`);

  return response.data.data;
}
