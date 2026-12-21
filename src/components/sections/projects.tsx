const projects = [
  {
    name: "biz coach",
    live: "https://bizz-coach.vercel.app",
    code: "https://github.com/ShivamSoni20/Biz-Coach",
    description: "turns a founder's answers into a company brain — sop's, judgment rules, and a live api their team and ai agents can use. answer 5 questions, get knowledge.md, processes.md and judgment.md plus a read-only share link and a json endpoint."
  },
  {
    name: "preflight",
    live: "https://preflight-flax.vercel.app",
    code: "https://github.com/ShivamSoni20/PreFlight",
    description: "test your agent service before the marketplace does. paste an endpoint url and preflight probes its network, protocol, and x402 payment behavior, then hands you a readiness score with evidence for every check and a fix for every failure."
  },
  {
    name: "recover",
    code: "https://github.com/ShivamSoni20/Recover",
    description: "autonomous payment-recovery agent built on signed razorpay webhooks, postgresql state, and human approval. duplicate webhook events are handled with an atomic database claim so only one run can proceed, and payment authorisation stays separate from ai reasoning — the model never decides whether money moves."
  },
  {
    name: "ambiguity compiler",
    code: "https://github.com/ShivamSoni20/AmbiguityCompiler",
    description: "mcp server that turns vague requirements into validated behavioural contracts before implementation, with human approval."
  }
];

const external = {
  className: "font-medium text-black underline decoration-zinc-200 decoration-4 transition-colors hover:text-zinc-700 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300",
  target: "_blank",
  rel: "noopener noreferrer",
};

export default function Projects() {
  return (
    <section className="mt-12 sm:mt-16">
      <div className="mb-8 h-px w-full bg-zinc-300 dark:bg-zinc-800" />
      <h2 className="mb-8 text-xl font-bold lowercase text-zinc-900 dark:text-white sm:text-2xl">
        projects:
      </h2>
      <div className="space-y-10 sm:space-y-12">
        {projects.map(({ name, live, code, description }) => (
          <article key={code}>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold sm:text-lg">
                <a href={live ?? code} {...external}>{name}</a>
              </h3>
              <div className="flex gap-4 text-sm">
                {live && <a href={live} aria-label={name + ' live'} {...external}>live</a>}
                <a href={code} aria-label={name + ' code'} {...external}>code</a>
              </div>
            </div>
            <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
