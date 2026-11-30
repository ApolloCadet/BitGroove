export class ApiError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
  }
}

export async function readJsonObject(request: Request): Promise<Record<string, unknown>> {
  let value: unknown;

  try {
    value = await request.json();
  } catch {
    throw new ApiError("Request body must be valid JSON.", 400);
  }

  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new ApiError("Request body must be a JSON object.", 400);
  }

  return value as Record<string, unknown>;
}

export function apiErrorResponse(error: unknown): Response {
  if (error instanceof ApiError) {
    return Response.json({ error: error.message }, { status: error.status });
  }

  console.error("API request failed:", error);
  return Response.json({ error: "Internal server error." }, { status: 500 });
}

function fieldValue(
  body: Record<string, unknown>,
  key: string,
  fallback: unknown,
): unknown {
  return body[key] === undefined ? fallback : body[key];
}

export function stringField(
  body: Record<string, unknown>,
  key: string,
  fallback?: string,
  allowEmpty = false,
): string {
  const value = fieldValue(body, key, fallback);
  if (typeof value !== "string" || (!allowEmpty && value.trim() === "")) {
    throw new ApiError(`"${key}" must be a${allowEmpty ? "" : " non-empty"} string.`, 400);
  }
  return value;
}

export function numberField(
  body: Record<string, unknown>,
  key: string,
  fallback?: number,
): number {
  const value = fieldValue(body, key, fallback);
  const number = typeof value === "number" || (typeof value === "string" && value.trim() !== "")
    ? Number(value)
    : Number.NaN;

  if (!Number.isFinite(number)) {
    throw new ApiError(`"${key}" must be a finite number.`, 400);
  }
  return number;
}

export function enumField<const T extends readonly string[]>(
  body: Record<string, unknown>,
  key: string,
  values: T,
  fallback?: T[number],
): T[number] {
  const value = fieldValue(body, key, fallback);
  if (typeof value !== "string" || !values.includes(value)) {
    throw new ApiError(`"${key}" must be one of: ${values.join(", ")}.`, 400);
  }
  return value;
}

export function stringArrayField(
  body: Record<string, unknown>,
  key: string,
  fallback: string[] = [],
): string[] {
  const value = fieldValue(body, key, fallback);
  if (!Array.isArray(value) || !value.every((item) => typeof item === "string")) {
    throw new ApiError(`"${key}" must be an array of strings.`, 400);
  }
  return value;
}
