"use client";
import * as React from "react";

type NavigationItem = { label: string; href: string };

export default function SiteNavigation({ items }: { items: NavigationItem[] }) {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const firstLinkRef = React.useRef<HTMLAnchorElement>(null);
  React.useLayoutEffect(() => {
    if (open) firstLinkRef.current?.focus();
  }, [open]);

  const closeMenu = React.useCallback(() => {
    setOpen(false);
  }, []);

  // Restore focus only when the menu transitions from open to closed.
  // Running this on the initial closed render steals the first Tab press
  // from the page's skip link.
  const wasOpenRef = React.useRef(false);
  React.useLayoutEffect(() => {
    if (wasOpenRef.current && !open) triggerRef.current?.focus();
    wasOpenRef.current = open;
  }, [open]);

  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    const desktop = window.matchMedia("(min-width: 1101px)");
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open, closeMenu]);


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
        <a ref={firstLinkRef} href="#home" onClick={closeMenu}>Home</a>
        {items.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
        <a className="mobile-nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s build something <span aria-hidden="true">↗</span></a>
      </nav>
    </>
  );
}
