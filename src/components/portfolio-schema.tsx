import { archive, archiveDescription, bio, expertise, home, name, projectUrl } from "@/lib/portfolio";
import { projects, type Project } from "@/app/proof-of-work/projects";

const person = {
  "@type": "Person", "@id": home + "#shivam-soni", name, alternateName: "ShivamSoni20",
  url: home, jobTitle: "AI Engineer", description: bio, knowsAbout: expertise,
  image: "https://github.com/ShivamSoni20.png?size=192",
  homeLocation: { "@type": "Place", name: "Indore, Madhya Pradesh, India" },
  sameAs: ["https://github.com/ShivamSoni20", "https://www.linkedin.com/in/shivamsoni28/", "https://x.com/shivam_soni18"],
};
const author = { "@id": person["@id"] };
const site = { "@type": "WebSite", "@id": home + "#website", name, url: home, publisher: author };
const isPartOf = { "@id": site["@id"] };

export default function PortfolioSchema({ project, collection = false }: { project?: Project; collection?: boolean }) {
  const url = project ? projectUrl(project) : collection ? archive : home;
  const page = project ? {
    "@type": "WebPage", name: project.title, description: project.summary, author,
    mainEntity: {
      "@type": "SoftwareSourceCode", name: project.title, description: project.description,
      url, codeRepository: project.github, keywords: project.tech,
      contributor: author, sameAs: project.live && project.live !== "#" ? project.live : undefined,
    },
  } : collection ? {
    "@type": "CollectionPage", name: "Shivam Soni’s projects", description: archiveDescription, author,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((item, index) => ({
        "@type": "ListItem", position: index + 1, name: item.title, url: projectUrl(item),
      })),
    },
  } : { "@type": "ProfilePage", name, description: bio, mainEntity: author };

  const crumbs = [
    { name, url: home }, { name: "Projects", url: archive },
    ...(project ? [{ name: project.title, url }] : []),
  ];
  const breadcrumb = url === home ? undefined : {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem", position: i + 1, name: crumb.name, item: crumb.url,
    })),
  };
  const graph = { "@context": "https://schema.org", "@graph": [
    person, site, { ...page, "@id": url + "#page", url, isPartOf, breadcrumb },
  ] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
  }} />;
}
