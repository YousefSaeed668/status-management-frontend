import "server-only";

import { cookies } from "next/headers";

export const AUTH_COOKIE_NAME = "access_token";

function getBackendUrl() {
  const backendUrl = process.env.BACKEND_URL;

  if (!backendUrl) {
    throw new Error("BACKEND_URL is not configured");
  }

  return backendUrl.replace(/\/$/, "");
}


export async function apiFetch(path: `/${string}`, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  const token = (await cookies()).get(AUTH_COOKIE_NAME)?.value;

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return fetch(`${getBackendUrl()}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
}

export async function saveSession(accessToken: string) {
  (await cookies()).set(AUTH_COOKIE_NAME, accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
}

export async function clearSession() {
  (await cookies()).delete(AUTH_COOKIE_NAME);
}
