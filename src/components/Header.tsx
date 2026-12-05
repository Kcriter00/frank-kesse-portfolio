"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";

const links = [["About", "#about"], ["Projects", "#work"], ["Skills", "#skills"], ["Contact", "#contact"]];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="wrap relative z-10">
      <div className="flex h-20 items-center justify-between">
        <a href="#home" aria-label="Home" className="text-xl font-extrabold">FK<span className="text-accent">.</span></a>
        <nav className="hidden gap-8 text-sm text-muted md:flex">
          {links.map(([label, href]) => <a key={href} href={href} className="hover:text-white">{label}</a>)}
        </nav>
        <div className="hidden md:block"><a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary">GitHub</a></div>
        <button type="button" className="p-2 md:hidden" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="absolute inset-x-0 flex flex-col gap-5 border-y border-line bg-bg px-5 py-5 md:hidden">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
      )}
    </header>
  );
}
