"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";

export default function MobileNavigation({ links, icon }: { links: ReadonlyArray<readonly [string, string]>; icon: ReactNode }) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  return <details className="mobile-nav" ref={disclosure} onKeyDown={event => {
    if (event.key === "Escape" && disclosure.current?.open) {
      disclosure.current.open = false;
      trigger.current?.focus();
    }
  }}>
    <summary ref={trigger} aria-label="Menu">{icon}</summary>
    <nav aria-label="Mobile navigation">
      {links.map(([label, href]) => <Link key={href} href={href} onClick={() => {
        if (disclosure.current) disclosure.current.open = false;
        const destination = href.startsWith("/#") ? document.getElementById(href.slice(2)) : null;
        destination?.focus({ preventScroll: true });
      }}>{label}</Link>)}
    </nav>
  </details>;
}
