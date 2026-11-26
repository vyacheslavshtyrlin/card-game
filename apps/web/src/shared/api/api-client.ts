import { ApiError } from "./api-error";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function apiClient<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);

  if (options.body != null && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new ApiError(
      response.status,
      error?.message ?? response.statusText,
      error?.code,
    );
  }

  // DELETE возвращает 204 без тела ответа
  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}
