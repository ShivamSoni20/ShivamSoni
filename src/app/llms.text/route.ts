import { LLMS_TEXT_CONTENT } from "@/lib/llms-content";

export const dynamic = "force-static";

export async function GET() {
  return new Response(LLMS_TEXT_CONTENT, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
