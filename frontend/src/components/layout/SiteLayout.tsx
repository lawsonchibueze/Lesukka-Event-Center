import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, UsersRound } from "lucide-react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function SiteLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      {children}
      <SiteFooter />
      <Link className="floating-staff-link" href="/staff" aria-label="Open staff portal">
        <UsersRound size={16} aria-hidden="true" />
        <span>Staff Portal</span>
        <ArrowUpRight size={14} aria-hidden="true" />
      </Link>
    </>
  );
}
