import { getContributions } from "@/lib/contributions";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return Response.json(await getContributions(), { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("GitHub contributions unavailable", error);
    return Response.json({ error: "Temporarily unavailable" }, { status: 503 });
  }
}
