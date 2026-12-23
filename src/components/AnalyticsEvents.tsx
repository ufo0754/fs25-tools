"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type Fields = Record<string, string | number>;

// Keep automatic GA4 page views. Never pass form values, link queries or free text.
function send(event: string, path: string, fields: Fields = {}) {
  try {
    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", event, {
      ...fields,
      page_path: path,
      page_location: window.location.origin + path,
    });
  } catch {
    // Analytics is optional. A blocked tag must never affect the tool.
  }
}

export function trackGoal(event: "field_saved") {
  send(event, window.location.pathname);
}

function depth() {
  const height = Math.max(1, document.documentElement.scrollHeight);
  return Math.max(0, Math.min(100, Math.round(100 * (window.scrollY + window.innerHeight) / height)));
}

export function AnalyticsEvents() {
  const path = usePathname() || "/";
  useEffect(() => {
    // Each summary covers a disjoint visible interval, never an inferred site exit.
    let start: number | null = document.hidden ? null : performance.now();
    let maximum = depth();
    let actions = 0;
    let last = "none";
    let started = false;
    let segment = 1;

    function scroll() {
      if (start !== null) maximum = Math.max(maximum, depth());
    }
    function finish(reason: "route_change" | "hidden" | "pagehide") {
      if (start === null) return;
      const duration = Math.max(0, Math.round(performance.now() - start));
      start = null;
      // Ignore the development-only React effect probe.
      if (duration < 10 && !actions) return;
      send("page_activity_summary", path, {
        summary_reason: reason,
        segment_number: segment++,
        visible_ms: duration,
        max_scroll_pct: maximum,
        interactions_count: actions,
        last_action: last,
        transport_type: "beacon",
      });
    }
    function resume() {
      if (document.hidden || start !== null) return;
      start = performance.now();
      maximum = depth();
      actions = 0;
      last = "none";
    }
    function visibility() {
      if (document.hidden) finish("hidden");
      else resume();
    }
    function hide() { finish("pagehide"); }

    function interact(el: Element, kind: string) {
      if (start === null) return;
      if (!started && el.hasAttribute("data-track")) {
        started = true;
        send("tool_start", path);
      }
      actions++;
      const label = el.getAttribute("data-track") || kind;
      last = label;
      send("tool_interaction", path, { element_type: kind, element_label: label, section: "main" });
    }
    function click(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element) || start === null) return;
      const a = target.closest<HTMLAnchorElement>("a[href]");
      if (a) {
        const url = new URL(a.href, location.href);
        if (!["http:", "https:"].includes(url.protocol)) return;
        const section = a.closest("header") ? "header" : a.closest("footer") ? "footer" : a.closest("nav") ? "nav" : "main";
        if (url.origin !== location.origin) {
          actions++;
          last = "outbound";
          send("outbound_click", path, { link_domain: url.hostname, section });
        } else if (url.pathname !== path) {
          actions++;
          last = "internal_nav";
          send("internal_nav_click", path, { target_path: url.pathname, section });
        }
        return;
      }
      const button = target.closest("main button:not(:disabled)");
      if (button && !button.hasAttribute("data-skip-track")) interact(button, "button");
      else if (target.closest("main details > summary")) {
        actions++;
        last = "disclosure";
        send("panel_toggle", path);
      }
    }
    function change(event: Event) {
      const el = event.target;
      if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement) || !el.closest("main")) return;
      interact(el, el instanceof HTMLSelectElement ? "select" : el.type);
    }

    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pagehide", hide);
    window.addEventListener("pageshow", resume);
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("click", click, true);
    document.addEventListener("change", change, true);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pagehide", hide);
      window.removeEventListener("pageshow", resume);
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("click", click, true);
      document.removeEventListener("change", change, true);
      finish("route_change");
    };
  }, [path]);
  return null;
}
