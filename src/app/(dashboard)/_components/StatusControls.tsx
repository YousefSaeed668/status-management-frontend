"use client";

import { Loader2, Pause, Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";

import {
  pauseStatusAction,
  resumeStatusAction,
  type StatusSnapshot,
} from "@/app/(dashboard)/actions";

type StatusControlsProps = {
  paused: boolean;
  statusAvailable: boolean;
  onStatusChange: (status: StatusSnapshot) => void;
};

export default function StatusControls({
  paused,
  statusAvailable,
  onStatusChange,
}: StatusControlsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handlePause() {
    if (!statusAvailable || paused || isPending) {
      return;
    }

    startTransition(async () => {
      try {
        const result = await pauseStatusAction();

        if (!result.success) {
          if (result.message.includes("session has expired")) {
            router.push("/login");
            return;
          }
          toast.error(result.message);
          return;
        }

        onStatusChange(result.status);
        toast.success("Automatic status changes paused.");
      } catch {
        router.push("/login");
      }
    });
  }

  function handleResume() {
    if (!statusAvailable || !paused || isPending) {
      return;
    }

    startTransition(async () => {
      try {
        const result = await resumeStatusAction();

        if (!result.success) {
          if (result.message.includes("session has expired")) {
            router.push("/login");
            return;
          }
          toast.error(result.message);
          return;
        }

        onStatusChange(result.status);
        toast.success("Automatic status changes resumed.");
      } catch {
        router.push("/login");
      }
    });
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button
        type="button"
        disabled={!statusAvailable || paused || isPending}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-medium text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2 disabled:cursor-not-allowed"
        onClick={handlePause}
      >
        {isPending ? (
          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
        ) : (
          <Pause aria-hidden="true" className="h-4 w-4" />
        )}
        {isPending ? "Updating…" : "Pause"}
      </button>

      <button
        type="button"
        disabled={!statusAvailable || !paused || isPending}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-medium transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2 disabled:cursor-not-allowed disabled:text-slate-400"
        onClick={handleResume}
      >
        {isPending ? (
          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
        ) : (
          <Play aria-hidden="true" className="h-4 w-4" />
        )}
        {isPending ? "Updating…" : "Resume"}
      </button>
    </div>
  );
}
