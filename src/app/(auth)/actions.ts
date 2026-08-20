"use server";

import { z } from "zod";
import {
  apiFetch,
  clearSession,
  saveSession,
} from "@/lib/api";
import {
  loginSchema,
  registerSchema,
  type LoginInputType,
  type RegisterInputType,
} from "@/schemas/auth";

type FieldErrors = Partial<
  Record<"email" | "password" | "confirmPassword", string[]>
>;

export type AuthUser = {
  id: string;
  email: string;
  createdAt: string;
};

export type AuthActionState = {
  success: boolean;
  message?: string;
  errors?: FieldErrors;
  user?: AuthUser;
};



type BackendError = {
  error?: unknown;
  details?: unknown;
};

type AuthResponse = {
  user?: AuthUser;
  accessToken?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function validationErrorState(error: z.ZodError): AuthActionState {
  return {
    success: false,
    message: "Please correct the highlighted fields.",
    errors: z.flattenError(error).fieldErrors as FieldErrors,
  };
}

function backendErrorState(status: number, responseBody: unknown): AuthActionState {
  const body: BackendError = isRecord(responseBody) ? responseBody : {};

  if (
    status === 400 &&
    body.error === "ValidationError" &&
    isRecord(body.details)
  ) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: body.details as FieldErrors,
    };
  }

  if (typeof body.error === "string" && (status === 401 || status === 409)) {
    return { success: false, message: body.error };
  }

  return {
    success: false,
    message:
      "We could not complete your request right now. Please try again shortly.",
  };
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

async function authenticate(
  endpoint: "/auth/register" | "/auth/login",
  input: Pick<LoginInputType, "email" | "password">,
): Promise<AuthActionState> {
  let response: Response;

  try {
    response = await apiFetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
  } catch {
    return {
      success: false,
      message:
        "The authentication service is unavailable. Please try again shortly.",
    };
  }

  const responseBody = await readJson(response);

  if (!response.ok) {
    return backendErrorState(response.status, responseBody);
  }

  const body: AuthResponse = isRecord(responseBody) ? responseBody : {};

  if (!body.user || typeof body.accessToken !== "string") {
    return {
      success: false,
      message: "The authentication service returned an invalid response.",
    };
  }

  await saveSession(body.accessToken);
  return { success: true, user: body.user };
}

export async function registerAction(
  data: RegisterInputType,
): Promise<AuthActionState> {
  const parsed = registerSchema.safeParse(data);

  if (!parsed.success) {
    return validationErrorState(parsed.error);
  }

  const { email, password } = parsed.data;
  return authenticate("/auth/register", { email, password });
}

export async function loginAction(
  data: LoginInputType,
): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse(data);

  if (!parsed.success) {
    return validationErrorState(parsed.error);
  }

  return authenticate("/auth/login", parsed.data);
}

export async function logoutAction(): Promise<void> {
  try {
    await apiFetch("/auth/logout", { method: "POST" });
  } finally {
    await clearSession();
  }
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const response = await apiFetch("/auth/me");

    if (!response.ok) {
      return null;
    }

    const body = (await readJson(response)) as AuthResponse;
    return body.user ?? null;
  } catch {
    return null;
  }
}
