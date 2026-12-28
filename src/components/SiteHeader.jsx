import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <Link href="/" className="text-lg font-bold">
          🎬 {siteConfig.name}
        </Link>
        <nav className="flex gap-4 text-sm">
          {siteConfig.links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
