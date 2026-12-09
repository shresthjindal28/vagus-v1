"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { primaryNav } from "@/lib/content/navigation";
import { routes } from "@/lib/routes";
import { site } from "@/lib/content/site";
import { track } from "@/lib/analytics";
import { ThemeToggle } from "@/components/theme-toggle";
import { MegaMenu } from "./mega-menu";
import { MobileNav } from "./mobile-nav";

const FROST_AT = 80;
const HIDE_AFTER = 600;
const HOVER_INTENT = 150;

export function SiteHeader() {
  const pathname = usePathname();
  const panelId = useId();
  const sheetId = useId();

  const [frosted, setFrosted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollY = useRef(0);

  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setPanelOpen(false);
    setSheetOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setFrosted(y > FROST_AT);

      const scrollingDown = y > lastScrollY.current;
      setHidden(scrollingDown && y > HIDE_AFTER);
      lastScrollY.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closePanel = useCallback(
    (returnFocus = false) => {
      setPanelOpen(false);
      if (returnFocus) triggerRef.current?.focus();
    },
    [],
  );

  const clearHoverTimer = () => {
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };

  useEffect(() => clearHoverTimer, []);

  const closeSheet = useCallback(() => setSheetOpen(false), []);
  const closePanelWithFocus = useCallback(() => closePanel(true), [closePanel]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header
        data-surface="base"
        onPointerOver={(event) => {
          if (event.pointerType === "mouse" && (event.target as Element).closest("nav a, [data-header-home], .header-quote, a[href='/shop']")) {
            clearHoverTimer();
            closePanel();
          }
        }}
        onClick={(event) => {
          if ((event.target as Element).closest("a")) {
            clearHoverTimer();
            closePanel();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            clearHoverTimer();
            closePanel();
          }
        }}
        onMouseLeave={() => {
          clearHoverTimer();
          closePanel();
        }}
        className="fixed inset-x-0 top-0 z-[100] border-b border-hairline [--header-row-height:var(--nav-height)] data-[compact=true]:[--header-row-height:var(--nav-height-scrolled)]"
        data-compact={frosted}
        style={{
          transform: hidden && !panelOpen && !sheetOpen ? "translateY(-100%)" : "none",
          transition: "transform var(--duration-base) var(--ease)",
        }}
      >
        <div
          className="container-grid flex items-center justify-between gap-3 xl:gap-6"
          style={{
            height: "var(--header-row-height)",
            transition: "height var(--duration-base) var(--ease)",
          }}
        >
          <Link
            href={routes.home}
            data-header-home
            className="flex shrink-0 items-center"
            onClick={() => track("nav_click", { surface: "header", label: "wordmark" })}
          >
            <Image
              src="/logo-text-transparent.png"
              alt={site.name}
              width={153}
              height={47}
              loading="eager"
              unoptimized
              className="header-logo h-auto w-[clamp(104px,34vw,153px)]"
            />
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex h-14 items-center gap-7 2xl:gap-9">
              {primaryNav.map((item) =>
                item.hasPanel ? (
                  <li key={item.href}>
                    <button
                      ref={triggerRef}
                      type="button"
                      aria-expanded={panelOpen}
                      aria-controls={panelId}
                      onClick={() => {
                        clearHoverTimer();
                        setPanelOpen((value) => !value);
                      }}
                      onPointerEnter={(event) => {
                        if (event.pointerType !== "mouse") return;
                        clearHoverTimer();
                        hoverTimer.current = setTimeout(
                          () => setPanelOpen(true),
                          HOVER_INTENT,
                        );
                      }}
                      onPointerLeave={clearHoverTimer}
                      onKeyDown={(event) => {
                        if (event.key === "Escape" && panelOpen) {
                          event.preventDefault();
                          closePanel(true);
                        }
                      }}
                      className="flex min-h-11 items-center gap-1.5 text-[0.95rem] font-medium text-ink transition-colors hover:text-accent"
                    >
                      {item.label}
                      <svg
                        viewBox="0 0 16 16"
                        className="size-3"
                        aria-hidden="true"
                        style={{
                          transform: panelOpen ? "rotate(180deg)" : "none",
                          transition: "transform var(--duration-micro) var(--ease)",
                        }}
                      >
                        <path
                          d="M3 6l5 5 5-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </button>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() =>
                        track("nav_click", { surface: "header", label: item.label })
                      }
                      className="flex min-h-11 items-center text-[0.95rem] font-medium text-ink transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2 md:gap-4">
            <Link
              href={routes.shop}
              className="hidden min-h-11 items-center text-body-sm text-muted transition-colors hover:text-ink xl:flex"
            >
              Shop ↗
            </Link>
            <ThemeToggle />
            <Link
              href={routes.contact}
              onClick={() =>
                track("cta_click", {
                  page: pathname,
                  section: "header",
                  label: "Request a quote",
                })
              }
              onPointerEnter={(event) => {
                const button = event.currentTarget;
                const bounds = button.getBoundingClientRect();
                button.style.setProperty("--cursor-x", `${event.clientX - bounds.left}px`);
                button.style.setProperty("--cursor-y", `${event.clientY - bounds.top}px`);
              }}
              className="header-quote group relative isolate hidden min-h-12 items-center gap-2 overflow-hidden rounded-full border px-4 text-sm font-medium sm:inline-flex md:gap-4 md:px-7"
            >
              Request a quote
              <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">
                →
              </span>
            </Link>

            <button
              type="button"
              aria-expanded={sheetOpen}
              aria-controls={sheetId}
              onClick={() => setSheetOpen((value) => !value)}
              className="grid size-11 place-items-center rounded-md border border-hairline text-ink xl:hidden"
            >
              <span className="sr-only">{sheetOpen ? "Close menu" : "Open menu"}</span>
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                {sheetOpen ? (
                  <path
                    d="M5 5l14 14M19 5L5 19"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                ) : (
                  <path
                    d="M3 7h18M3 17h18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        <MegaMenu open={panelOpen} onClose={closePanelWithFocus} panelId={panelId} />
      </header>

      <MobileNav
        open={sheetOpen}
        onClose={closeSheet}
        sheetId={sheetId}
      />
    </>
  );
}
