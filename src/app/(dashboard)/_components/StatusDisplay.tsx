"use client";

import {
  Activity,
  CheckCircle2,
  CircleDashed,
  Loader2,
  OctagonAlert,
} from "lucide-react";
import { useEffect, useState } from "react";

import type {
  StatusSnapshot,
  StatusValue,
} from "@/app/(dashboard)/actions";
import StatusControls from "@/app/(dashboard)/_components/StatusControls";

const statusStyles = {
  pending: {
    label: "Pending",
    icon: CircleDashed,
    badge: "border-amber-200 bg-amber-50 text-amber-700",
    iconWrap: "bg-amber-100 text-amber-700",
  },
  accepted: {
    label: "Accepted",
    icon: CheckCircle2,
    badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
    iconWrap: "bg-emerald-100 text-emerald-700",
  },
  blocked: {
    label: "Blocked",
    icon: OctagonAlert,
    badge: "border-red-200 bg-red-50 text-red-700",
    iconWrap: "bg-red-100 text-red-700",
  },
} satisfies Record<
  StatusValue,
  {
    label: string;
    icon: typeof CircleDashed;
    badge: string;
    iconWrap: string;
  }
>;

export default function StatusDisplay() {
  const [snapshot, setSnapshot] = useState<StatusSnapshot | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const eventSource = new EventSource("/api/status/events");

    function handleStatus(event: Event) {
      try {
        const nextSnapshot = JSON.parse((event as MessageEvent<string>).data);

        if (
          typeof nextSnapshot === "object" &&
          nextSnapshot !== null &&
          (nextSnapshot.status === "pending" ||
            nextSnapshot.status === "accepted" ||
            nextSnapshot.status === "blocked") &&
          typeof nextSnapshot.paused === "boolean"
        ) {
          setSnapshot(nextSnapshot as StatusSnapshot);
          setIsConnected(true);
        }
      } catch {
      }
    }

    eventSource.addEventListener("status", handleStatus);
    eventSource.onerror = () => setIsConnected(false);

    return () => eventSource.close();
  }, []);

  const status = snapshot ? statusStyles[snapshot.status] : null;
  const StatusIcon = status?.icon;

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
            Current status
          </p>
          <h2 className="text-2xl font-semibold tracking-normal text-slate-950">
            Service state
          </h2>
          <p className="max-w-xl text-sm leading-6 text-slate-600">
            The status service cycles through pending, accepted, and blocked.
          </p>
        </div>

        <span
          className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${
            snapshot?.paused
              ? "border-slate-200 bg-slate-100 text-slate-700"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          <Activity aria-hidden="true" className="h-4 w-4" />
          {!snapshot
            ? "Connecting"
            : snapshot.paused
              ? "Paused"
              : isConnected
                ? "Running"
                : "Reconnecting"}
        </span>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_20rem]">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                status?.iconWrap ?? "bg-slate-200 text-slate-600"
              }`}
            >
              {StatusIcon ? (
                <StatusIcon aria-hidden="true" className="h-6 w-6" />
              ) : (
                <Loader2 aria-hidden="true" className="h-6 w-6 animate-spin" />
              )}
            </div>

            <div>
              <p className="text-sm text-slate-600">Status value</p>
              <p className="mt-1 text-3xl font-semibold tracking-normal text-slate-950">
                {status?.label ?? "Loading…"}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${
                status?.badge ?? "border-slate-200 bg-white text-slate-600"
              }`}
            >
              {status?.label ?? "Waiting for service"}
            </span>
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-medium text-slate-600">
              Updates every minute
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="mb-4 space-y-1">
            <h3 className="text-base font-semibold tracking-normal text-slate-950">
              Controls
            </h3>
            <p className="text-sm leading-6 text-slate-600">
              Pause or resume the automatic cycle.
            </p>
          </div>

          <StatusControls
            paused={snapshot?.paused ?? false}
            statusAvailable={snapshot !== null}
            onStatusChange={setSnapshot}
          />
        </div>
      </div>
    </section>
  );
}
