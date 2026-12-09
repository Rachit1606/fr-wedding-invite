"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  buildGoogleCalendarUrl,
  downloadIcsFile,
  type CalendarEventInput,
} from "@/lib/utils/calendar";

export interface AddToCalendarButtonProps {
  event: CalendarEventInput;
  filenameSlug: string;
  label?: string;
  variant?: "gold" | "crimson" | "subtle";
  className?: string;
}

/**
 * Cross-platform Add to Calendar control supporting Apple Calendar (.ics for iPhone/Mac)
 * and Google Calendar (Android/Web) via an accessible popover menu.
 */
export function AddToCalendarButton({
  event,
  filenameSlug,
  label = "Add to Calendar",
  variant = "subtle",
  className = "",
}: AddToCalendarButtonProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (!open || !buttonRef.current) return;

    const updatePosition = () => {
      const rect = buttonRef.current?.getBoundingClientRect();
      if (!rect) return;

      const menuWidth = 208;
      const menuHeight = 88;
      const viewportPadding = 12;
      const left = Math.min(
        window.innerWidth - menuWidth - viewportPadding,
        Math.max(viewportPadding, rect.right - menuWidth),
      );
      const openBelow = rect.bottom + 8 + menuHeight <= window.innerHeight - viewportPadding;
      const top = openBelow
        ? rect.bottom + 8
        : Math.max(viewportPadding, rect.top - menuHeight - 8);

      setMenuPosition({ top, left });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node) &&
        !menuRef.current?.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const googleUrl = buildGoogleCalendarUrl(event);

  const buttonClasses =
    variant === "gold"
      ? "border-gold/70 bg-gradient-to-r from-[#D4A745] to-[#E8CF92] text-[#3A0A16] hover:brightness-105 shadow-md"
      : variant === "crimson"
        ? "border-crimson bg-crimson text-ivory hover:bg-crimson-deep shadow-sm"
        : "border-gold/60 bg-ivory text-crimson hover:border-crimson hover:bg-crimson hover:text-ivory shadow-xs";

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-wide transition cursor-pointer ${buttonClasses}`}
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <span>{label}</span>
        <span aria-hidden="true" className="text-[9px] opacity-80">
          ▾
        </span>
      </button>

      {open && createPortal(
        <div
          ref={menuRef}
          role="menu"
          style={{ position: "fixed", top: menuPosition.top, left: menuPosition.left }}
          className="z-[100] w-52 overflow-hidden rounded-2xl border border-gold/55 bg-ivory p-1.5 text-left shadow-2xl"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              downloadIcsFile(event, filenameSlug);
              setOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-ink transition hover:bg-parchment cursor-pointer"
          >
            <span aria-hidden="true">📅</span>
            <span>Apple / iPhone (.ics)</span>
          </button>
          <a
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-ink transition hover:bg-parchment"
          >
            <span aria-hidden="true">🗓️</span>
            <span>Google Calendar</span>
          </a>
        </div>,
        document.body,
      )}
    </div>
  );
}
