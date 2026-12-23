import { fallback, getContributions, searchUrl } from "@/lib/contributions";
import ContributionList from "./contribution-list";

export default async function Contributions() {
  const initial = await getContributions().catch(() => fallback);
  return <section className="pulls">
    <h2>Open source</h2>
    <ContributionList initial={initial} />
    <a href={searchUrl} target="_blank" rel="noopener noreferrer">All merged external PRs on GitHub ↗</a>
  </section>;
}
