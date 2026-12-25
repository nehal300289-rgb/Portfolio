"use client";

import { navItems } from "@/data/sketchbook";
import { useSection } from "@/components/sketchbook/store";

export default function NavLinks() {
  const section = useSection();
  return (
    <ul className="sb-nav-links">
      {navItems.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            aria-current={item.href === `#${section}` ? "true" : undefined}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
