"use client";
import * as React from "react";

type NavigationItem = { label: string; href: string };

export default function SiteNavigation({ items }: { items: NavigationItem[] }) {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const firstLinkRef = React.useRef<HTMLAnchorElement>(null);
  const restoreTriggerFocus = React.useRef(false);

  React.useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 801px)");
    const onBreakpoint = () => { if (desktop.matches) setOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  React.useEffect(() => {
    if (!open && restoreTriggerFocus.current) {
      triggerRef.current?.focus();
      restoreTriggerFocus.current = false;
    }
  }, [open]);

  const navigateFromMenu = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const href = event.currentTarget.getAttribute("href");
    if (!href?.startsWith("#")) {
      setOpen(false);
      return;
    }
    event.preventDefault();
    setOpen(false);
    window.history.pushState(null, "", href);
    const target = document.getElementById(href.slice(1));
    target?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };
  return (
    <>
      <nav className="nav-links" aria-label="Primary navigation">
        <a href="#home">Home</a>
        {items.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
      <button
        ref={triggerRef}
        type="button"
        className="mobile-menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-site-menu"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="mobile-menu-icon" aria-hidden="true"><i /><i /><i /></span>
        <span>{open ? "Close" : "Menu"}</span>
      </button>
      <nav id="mobile-site-menu" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
        <a ref={firstLinkRef} href="#home" onClick={navigateFromMenu}>Home</a>
        {items.map((item) => <a key={item.href} href={item.href} onClick={navigateFromMenu}>{item.label}</a>)}
        <a className="mobile-nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s build something <span aria-hidden="true">↗</span></a>
      </nav>
    </>
  );
}
