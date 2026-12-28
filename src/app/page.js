import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <section className="py-12 text-center">
      <h1 className="text-4xl font-bold">{siteConfig.name}</h1>
      <p className="mt-4 text-gray-600">{siteConfig.description}</p>
      <p className="mt-8 text-sm text-gray-500">
        Movie search and your watchlist are coming soon.
      </p>
    </section>
  );
}