"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import navbarContent from "@/data/navbar.json";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <nav ref={navRef} className="site-nav" aria-label="Main navigation">
        <Link
          className="site-nav__brand"
          href={navbarContent.logo.href}
          aria-label={navbarContent.logo.alt}
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src={navbarContent.logo.src}
            alt={navbarContent.logo.alt}
            width={180}
            height={38}
            priority
          />
        </Link>

        <button
          ref={toggleRef}
          className="site-nav__toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="site-nav-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div
          className={`site-nav__content${menuOpen ? " is-open" : ""}`}
          id="site-nav-links"
        >
          <div className="site-nav__links">
            {navbarContent.links.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname === item.href;

              return (
                <Link
                  className={`site-nav__link${isActive ? " is-active" : ""}`}
                  href={item.href}
                  key={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="site-nav__actions">
            <a
              className="site-nav__login"
              href={navbarContent.actions.login.href}
              onClick={() => setMenuOpen(false)}
            >
              {navbarContent.actions.login.label}
            </a>
            <Link
              className="button button--primary button--sm"
              href={navbarContent.actions.getStarted.href}
              onClick={() => setMenuOpen(false)}
            >
              {navbarContent.actions.getStarted.label}
              <ArrowUpRight aria-hidden="true" className="button__icon" />
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
