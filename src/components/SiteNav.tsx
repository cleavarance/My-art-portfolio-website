import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { MechanicalDivider } from "./MechanicalDivider";

const items = [
  { to: "/gallery", label: "Gallery" },
  { to: "/process", label: "Process" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2.5 px-6 py-3.5">
      <Link to="/" className="brand-name w-full text-center text-foreground">Cleavarance Maxwell</Link>
      <nav className="hidden gap-8 sm:flex">
        {items.map((i) => (
          <Link key={i.to} to={i.to} className="dimlink navlabel text-muted-foreground hover:text-foreground data-[status=active]:text-foreground">
            {i.label}
          </Link>
        ))}
      </nav>
      <button className="label sm:hidden" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <nav className="absolute left-0 right-0 top-full z-40 flex flex-col gap-4 border-b border-border bg-background px-6 py-6 sm:hidden">
          {items.map((i) => (
            <Link key={i.to} to={i.to} onClick={() => setOpen(false)} className="dimlink navlabel self-start">
              {i.label}
            </Link>
          ))}
        </nav>
      )}
      <MechanicalDivider />
    </header>
  );
}
