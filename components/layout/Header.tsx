"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/layout/Logo";
import type { HeaderData, NavItem } from "@/data/types";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m5 8 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Header({ logoText, navigation, cta, labels }: HeaderData) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // any navigation (link, logo, back button) closes every menu
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenMenu(null);
      setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  };

  const isActive = (item: NavItem) =>
    item.href
      ? pathname === item.href || pathname.startsWith(item.href + "/")
      : item.children?.some((c) => pathname === c.href || pathname.startsWith(c.href + "/"));

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled || mobileOpen ? "bg-cream/95 shadow-sm backdrop-blur" : "bg-cream/70 backdrop-blur-sm"
      }`}
    >
      <div className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-rose to-gold" aria-hidden />
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <div onClick={close}>
          <Logo text={logoText} homeLabel={labels.logoHome} />
        </div>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={labels.mainNav}>
          {navigation.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onPointerEnter={(e) => e.pointerType === "mouse" && setOpenMenu(item.label)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setOpenMenu(null)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    // a mouse already opened it by hovering; touch and keyboard toggle
                    const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                    setOpenMenu((open) => (!mouse && open === item.label ? null : item.label));
                  }}
                  className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2 xl:px-4 py-2 text-sm font-medium transition hover:text-rose-deep focus-visible:text-rose-deep ${
                    isActive(item) ? "text-rose-deep" : "text-ink"
                  }`}
                  aria-haspopup="true"
                  aria-expanded={openMenu === item.label}
                >
                  {item.label}
                  <Chevron open={openMenu === item.label} />
                </button>
                <div className={`absolute left-0 top-full w-56 pt-2 transition-all ${openMenu === item.label ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"}`}>
                  <ul className="rounded-2xl border border-rose-soft bg-white p-2 shadow-xl shadow-rose/10">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          onClick={close}
                          className={`block rounded-xl px-4 py-2.5 text-sm transition hover:bg-rose-soft hover:text-rose-deep ${
                            pathname === c.href ? "bg-rose-soft text-rose-deep" : ""
                          }`}
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href!}
                onClick={close}
                className={`whitespace-nowrap rounded-full px-2 xl:px-4 py-2 text-sm font-medium transition hover:text-rose-deep ${
                  isActive(item) ? "text-rose-deep" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ),
          )}
          <Link href={cta.href} className="ml-1 xl:ml-3 whitespace-nowrap rounded-full shine bg-rose px-4 xl:px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-rose/30 transition hover:bg-rose-deep">
            {cta.label}
          </Link>
        </nav>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-full border border-rose/40 text-plum lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? labels.closeMenu : labels.openMenu}
          aria-expanded={mobileOpen}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {mobileOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain bg-cream px-5 pb-10 pt-2 lg:hidden">
          <ul className="divide-y divide-rose/20">
            {navigation.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <button
                      className="flex w-full items-center justify-between py-4 text-left font-serif text-xl text-plum"
                      onClick={() => setMobileSection(mobileSection === item.label ? null : item.label)}
                      aria-expanded={mobileSection === item.label}
                    >
                      {item.label}
                      <Chevron open={mobileSection === item.label} />
                    </button>
                    {mobileSection === item.label && (
                      <ul className="mb-3 space-y-1 rounded-2xl bg-white p-2">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} onClick={close} className="block rounded-xl px-4 py-3 text-ink hover:bg-rose-soft">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link href={item.href!} onClick={close} className="block py-4 font-serif text-xl text-plum">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <Link href={cta.href} onClick={close} className="mt-8 block rounded-full bg-rose py-4 text-center font-semibold text-white">
            {cta.label}
          </Link>
        </div>
      )}
    </header>
  );
}
