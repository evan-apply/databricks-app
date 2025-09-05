"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/embed/js", label: "JavaScript Embed" },
  { href: "/embed/iframe", label: "iFrame Embed" },
  { href: "/embed/app", label: "Databricks App Embed" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Embed navigation">
      <ul className="flex items-center gap-2">
        {tabs.map((tab) => {
          const isActive = pathname.startsWith(tab.href);
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                className={
                  "inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand-primary)]/30 " +
                  (isActive
                    ? "bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-600)]"
                    : "bg-white/70 text-black hover:bg-white elevation-card")
                }
                aria-current={isActive ? "page" : undefined}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}


