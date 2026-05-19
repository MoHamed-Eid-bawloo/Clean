import { Link, NavLink } from "react-router-dom";
import { Phone, MessageCircle, Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";
import { SITE, navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-primary-dark">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="text-lg leading-tight">{SITE.nameShort}</span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-primary-soft hover:text-primary-dark",
                  isActive ? "bg-primary-soft text-primary-dark" : "text-foreground/80",
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <a href={SITE.whatsappUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-md bg-whatsapp px-3 py-2 text-sm font-semibold text-whatsapp-foreground hover:opacity-90">
            <MessageCircle className="h-4 w-4" /> واتساب
          </a>
          <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-dark">
            <Phone className="h-4 w-4" /> {SITE.phone}
          </a>
        </div>
        <button aria-label="القائمة" className="rounded-md p-2 lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col p-4">
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-base font-medium hover:bg-primary-soft hover:text-primary-dark">
                {l.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a href={SITE.whatsappUrl} className="inline-flex items-center justify-center gap-2 rounded-md bg-whatsapp px-3 py-2 text-sm font-semibold text-whatsapp-foreground">
                <MessageCircle className="h-4 w-4" /> واتساب
              </a>
              <a href={`tel:${SITE.phone}`} className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">
                <Phone className="h-4 w-4" /> اتصل
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
