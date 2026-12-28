"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState, useRef } from "react";
import { Brand, email } from "./site";

const links = [
  ["/", "Overview"],
  ["/#features", "Features"],
  ["/#how-it-works", "How it works"],
  ["/support", "Support"],
];

export function Header() {
  const home = usePathname() === "/";
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className={home ? "over-photo" : ""} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap flex items-center justify-between">
        <div onClick={() => setOpen(false)} className="flex"><Brand/></div>
        <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="nav"
          aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
        <nav id="nav" aria-label="Main" className={open ? "open" : ""} onClick={() => setOpen(false)}>
          {links.map(([url, title]) => <Link key={url} href={url}>{title}</Link>)}
          <a className="btn contact" href={`mailto:${email}?subject=FleetFlow`}>Contact us <ArrowUpRight size={17}/></a>
        </nav>
      </div>
    </header>
  );
}
