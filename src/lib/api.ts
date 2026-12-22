export interface ApiSuccess<T> {
  success: true;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiErrorPayload {
  success: false;
  message: string;
  errors?: Record<string, string[] | undefined>;
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly errors?: Record<string, string[] | undefined>;

  constructor(
    message: string,
    status: number,
    errors?: Record<string, string[] | undefined>
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit
): Promise<ApiSuccess<T>> {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const res = await fetch(`/api${normalizedPath}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  const payload = (await res.json().catch(() => null)) as
    | ApiSuccess<T>
    | ApiErrorPayload
    | null;

  if (!res.ok || !payload || !payload.success) {
    const errPayload = payload as ApiErrorPayload | null;
    throw new ApiError(
      errPayload?.message || `Request failed with status ${res.status}`,
      res.status,
      errPayload?.errors
    );
  }

  return payload;
}
