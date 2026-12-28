import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "About",
  description: "",
};

export default function AboutPage() {
  return (
    <section className="py-12">
      <h1 className="text-3xl font-bold">About Watchlist</h1>
      <p className="mt-4 text-gray-600">{siteConfig.description}</p>
    </section>
  );
}
