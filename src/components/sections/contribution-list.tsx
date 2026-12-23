"use client";

import { useEffect, useState } from "react";
import type { Contribution } from "@/lib/contributions";

export default function ContributionList({ initial }: { initial: Contribution[] }) {
  const [items, setItems] = useState(initial);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      if (document.hidden) return;
      try {
        const response = await fetch("/api/contributions/", { signal: controller.signal });
        if (response.ok) setItems(await response.json());
      } catch {
        // Keep the rendered entries during a network outage.
      }
    }
    refresh();
    const timer = window.setInterval(refresh, 300000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const visible = expanded ? items : items.slice(0, 6);
  return <>
    {Array.from(new Set(visible.map(item => item.repo))).map(repo =>
      <div key={repo}>
        <h3>{repo}</h3>
        <ul>{visible.filter(item => item.repo === repo).map(({ url, description, status }) =>
          <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">
            <b>#{url.split("/").pop()}</b> {description}</a><small>{status}</small>
          </li>)}</ul>
      </div>
    )}
    {items.length > 6 && <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
      {expanded ? "Show fewer" : `Show ${items.length - 6} more`}
    </button>}
  </>;
}
