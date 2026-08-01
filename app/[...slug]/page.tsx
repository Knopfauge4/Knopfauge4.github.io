import WeddingSite from "../page";

export default function StaticPage() {
  return <WeddingSite />;
}

export function generateStaticParams() {
  return [
    { slug: ["about-me"] },
    { slug: ["our-services"] },
    { slug: ["contact-2"] },
    { slug: ["impressionen"] },
    { slug: ["hochzeitsplaner-blog"] },
  ];
}
