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

export default function Contributions() {
  return <section className="pulls">
    <h2>Open source</h2>
    <h3>ARL Protocol</h3>
    <ul>{contributions.map(({url,description,status})=>
      <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">
        <b>#{url.split("/").pop()}</b> {description}</a><small>{status}</small>
      </li>)}</ul>
  </section>;
}
