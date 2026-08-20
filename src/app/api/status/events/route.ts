import { apiFetch } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const backendResponse = await apiFetch("/status/events", {
      headers: { Accept: "text/event-stream" },
    });

    if (!backendResponse.ok || !backendResponse.body) {
      return new Response(null, { status: backendResponse.status });
    }

    return new Response(backendResponse.body, {
      status: backendResponse.status,
      headers: {
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "Content-Type": "text/event-stream",
      },
    });
  } catch {
    return new Response(null, { status: 503 });
  }
}
