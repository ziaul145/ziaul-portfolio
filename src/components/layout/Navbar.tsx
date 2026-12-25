"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { navItems, sectionIds, siteConfig } from "@/data/portfolio";
import { EASE_SOFT } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const DESKTOP_QUERY = "(min-width: 901px)";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      toggleRef.current?.focus();
    }
  }, []);

  // Header elevates after a few pixels; active link follows the section in view.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 14);

      const probe = window.scrollY + 150;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= probe) {
          current = id;
        }
      }

      // At the very bottom the contact section wins, even if it is shorter
      // than the viewport.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActive(current);
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // While the mobile menu is open: lock scroll, close on Escape / outside
  // click, keep keyboard focus inside the header, and close on resize to desktop.
  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const container = headerRef.current;
      if (!container) {
        return;
      }

      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (current === first || !current || !container.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    };

    const onResize = () => {
      if (window.matchMedia(DESKTOP_QUERY).matches) {
        closeMenu();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open, closeMenu]);

  return (
    <header ref={headerRef} className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <a
        href="#home"
        className="brand"
        aria-label={`${siteConfig.brand} — back to top`}
        onClick={() => closeMenu()}
      >
        <BrandMark />
        <span className="brand-name">{siteConfig.brand}</span>
      </a>

      <nav className="nav-links" aria-label="Primary">
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link${isActive ? " is-active" : ""}`}
              aria-current={isActive ? "location" : undefined}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      <div className="nav-actions">
        <ThemeToggle />
        <a href="#contact" className="btn btn-primary btn-sm nav-cta">
          Let&rsquo;s talk
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="nav-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mnav"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease: EASE_SOFT }}
          >
            <nav aria-label="Mobile">
              <div className="mnav-list">
                {navItems.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`mnav-link${isActive ? " is-active" : ""}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => closeMenu()}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="mnav-arrow" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </nav>
            <div className="mnav-footer">
              <a href="#contact" className="btn btn-primary mnav-cta" onClick={() => closeMenu()}>
                <span>Start a project</span>
                <ArrowRight className="btn-arrow" aria-hidden="true" />
              </a>
              <p className="mnav-hint">Frontend Developer · Based in Nepal</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
