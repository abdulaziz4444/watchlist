import { getGreeting } from "@/lib/greeting";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const hour = Number(
    new Date().toLocaleString("en-US", {
      timeZone: "Asia/Karachi",
      hour: "numeric",
      hourCycle: "h23",
    }),
  );

  return (
    <section className="py-12 text-center">
      <p className="text-sm text-gray-500">{getGreeting(hour)}</p>
      <h1 className="text-4xl font-bold">{siteConfig.name}</h1>
      <p className="mt-4 text-gray-600">{siteConfig.description}</p>
      <p className="mt-8 text-sm text-gray-500">
        Movie search and your watchlist are coming soon.
      </p>
    </section>
  );
}
