import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const email = "usailfasttech@gmail.com";
export const releases = "https://github.com/umutsoysal/FleetFlow/releases/latest";

// Next.js prefixes Link routes automatically, but public image paths need the prefix here.
export function asset(path: string) {
  return (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
}

export function Brand() {
  return (
    <Link className="brand inline-flex items-center gap-2" href="/" aria-label="FleetFlow home">
      <svg aria-hidden="true" width="42" height="42" viewBox="0 0 40 40">
        <path fill="var(--mint)" d="M1 29 25 1 14 27Z"/>
        <path fill="currentColor" d="M17 27 27 3 35 30Z M2 32Q13 27 25 31T39 32Q34 38 24 35T2 32"/>
      </svg>
      FleetFlow
    </Link>
  );
}

export function DocumentPage({ title, children }: {title: string; children: React.ReactNode}) {
  return (
    <main className="document" id="main">
      <Link href="/" className="text-link inline-flex items-center gap-2"><ArrowLeft size={17}/> FleetFlow</Link>
      <h1>{title}</h1>
      {children}
    </main>
  );
}

export function Contact({subject}: {subject: string}) {
  return <a href={`mailto:${email}?subject=${encodeURIComponent("FleetFlow " + subject)}`}>{email}</a>;
}
