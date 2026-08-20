"use server";

import { apiFetch } from "@/lib/api";

export type StatusValue = "pending" | "accepted" | "blocked";

export type StatusSnapshot = {
  status: StatusValue;
  paused: boolean;
  nextTransitionAt: string;
  updatedAt: string;
};

type StatusResponse = {
  status?: StatusSnapshot;
  code?: string;
  message?: string;
};

export type StatusActionResult =
  | { success: true; status: StatusSnapshot }
  | { success: false; message: string };

function isStatusSnapshot(value: unknown): value is StatusSnapshot {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const status = value as Record<string, unknown>;
  return (
    (status.status === "pending" ||
      status.status === "accepted" ||
      status.status === "blocked") &&
    typeof status.paused === "boolean" &&
    typeof status.nextTransitionAt === "string" &&
    typeof status.updatedAt === "string"
  );
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

async function updateStatus(
  endpoint: "/status/pause" | "/status/resume",
): Promise<StatusActionResult> {
  try {
    const response = await apiFetch(endpoint, { method: "POST" });
    const body = (await readJson(response)) as StatusResponse | null;

    if (!response.ok) {
      if (response.status === 401) {
        return { success: false, message: "Your session has expired. Please log in again." };
      }

      return {
        success: false,
        message:
          typeof body?.message === "string"
            ? body.message
            : "We could not update the status service. Please try again.",
      };
    }

    if (!isStatusSnapshot(body?.status)) {
      return {
        success: false,
        message: "The status service returned an invalid response.",
      };
    }

    return { success: true, status: body.status };
  } catch {
    return {
      success: false,
      message: "The status service is unavailable. Please try again shortly.",
    };
  }
}

export async function pauseStatusAction(): Promise<StatusActionResult> {
  return updateStatus("/status/pause");
}

export async function resumeStatusAction(): Promise<StatusActionResult> {
  return updateStatus("/status/resume");
}
