"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Dots, Mark } from "./Brand";
export default function Nav() {
  const path = usePathname(),
    [open, setOpen] = useState(false),
    trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function esc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    if (open) document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);
  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Work", "/work"],
    ["Expertise", "/expertise"],
    ["Contact", "/contact"],
  ];
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" href="/" onClick={() => setOpen(false)}>
          <Mark /> Vimal Sanjay <Dots className="nav-dots" />
        </Link>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
          ref={trigger}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="main-nav"
          aria-label="Primary"
          className={open ? "open menu-panel" : "menu-panel"}
        >
          {links.map(([name, href]) => {
            const active = href === "/" ? path === "/" : path.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
