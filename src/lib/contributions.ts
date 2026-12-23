import { unstable_cache } from "next/cache";
import { z } from "zod";

const author = "ShivamSoni20";
const query = `author:${author} is:pr is:public -user:${author}`;
export const searchUrl = "https://github.com/search?type=pullrequests&q=" + encodeURIComponent(query);

const result = z.object({
  incomplete_results: z.literal(false),
  items: z.array(z.object({
    html_url: z.string().regex(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/pull\/\d+$/),
    title: z.string(),
    user: z.object({ login: z.string() }),
    state: z.enum(["open", "closed"]),
    draft: z.boolean().optional(),
    pull_request: z.object({ merged_at: z.string().nullable() }),
  })),
});

export type Contribution = {
  url: string;
  repo: string;
  description: string;
  status: "merged" | "draft" | "in review" | "closed";
};

const arl = "armanalabsai/arlcoin.io";
const descriptions: Record<string, string> = {
  "645": "n8n verified-job workflow, from seller screening to buyer notification",
  "580": "openai agents sdk verified-job example",
  "565": "checkpointed langgraph verified-job example",
};

export const fallback: Contribution[] = Object.entries(descriptions).reverse().map(([number, description]) => ({
  repo: "ARL Protocol", description, status: "merged", url: `https://github.com/${arl}/pull/${number}`,
}));

export function parseContributions(data: unknown): Contribution[] {
  return result.parse(data).items.flatMap<Contribution>(pr => {
    const [, , , owner, repo, , number] = pr.html_url.split("/");
    if (owner.toLowerCase() === author.toLowerCase() || pr.user.login.toLowerCase() !== author.toLowerCase()) return [];
    const name = owner + "/" + repo;
    const isArl = name === arl;
    return [{
      repo: isArl ? "ARL Protocol" : name,
      url: pr.html_url,
      description: isArl ? descriptions[number] ?? pr.title : pr.title,
      status: pr.pull_request.merged_at ? "merged" : pr.state === "closed" ? "closed" : pr.draft ? "draft" : "in review",
    }];
  });
}

// Cache only successful, validated responses. GitHub failures must not replace the last good list.
export const getContributions = unstable_cache(async () => {
  const params = new URLSearchParams({ q: query, sort: "updated", order: "desc", per_page: "100" });
  const response = await fetch("https://api.github.com/search/issues?" + params, {
    cache: "no-store",
    headers: { Accept: "application/vnd.github+json", "User-Agent": "ShivamSoni20-portfolio" },
    signal: AbortSignal.timeout(7000),
  });
  if (!response.ok) throw new Error("GitHub search returned " + response.status);
  return parseContributions(await response.json());
}, ["external-prs-v1", query], { revalidate: 300 });
