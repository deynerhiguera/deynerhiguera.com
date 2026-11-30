import { education } from "@/content/education";
import { profile } from "@/content/profile";
import { site } from "@/lib/site";

/** schema.org description of the person, for search engines. No email. */
export function StructuredData({ jobTitle }: { jobTitle: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle,
    url: site.url,
    worksFor: { "@type": "Organization", name: "Optimal Technology S.A.S." },
    alumniOf: education.map((item) => ({
      "@type": "EducationalOrganization",
      name: item.school,
    })),
    sameAs: [profile.github, profile.linkedin],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
