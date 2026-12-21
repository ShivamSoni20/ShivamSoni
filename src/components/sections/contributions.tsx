const contributions = [
  {
    description: "checkpointed langgraph verified-job example",
    status: "merged",
    url: "https://github.com/armanalabsai/arlcoin.io/pull/565"
  },
  {
    description: "openai agents sdk verified-job example",
    status: "merged",
    url: "https://github.com/armanalabsai/arlcoin.io/pull/580"
  },
  {
    description: "n8n verified-job workflow, from seller screening to buyer notification",
    status: "in review",
    url: "https://github.com/armanalabsai/arlcoin.io/pull/645"
  }
];

const external = {
  className: "font-medium text-black underline decoration-zinc-200 decoration-4 transition-colors hover:text-zinc-700 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300",
  target: "_blank",
  rel: "noopener noreferrer",
};

export default function Contributions() {
  return (
    <section className="mt-12 sm:mt-16">
      <div className="mb-8 h-px w-full bg-zinc-300 dark:bg-zinc-800" />
      <h2 className="mb-8 text-xl font-bold lowercase text-zinc-900 dark:text-white sm:text-2xl">
        open source contributions:
      </h2>
      <ul className="space-y-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
        {contributions.map(({ url, description, status }) => (
          <li key={url}>
            arl protocol — <a href={url} {...external}>{description}</a> — {status}
          </li>
        ))}
      </ul>
    </section>
  );
}
