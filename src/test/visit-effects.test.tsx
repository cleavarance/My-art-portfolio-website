import { cleanup, render, act } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { VisitIntro } from "@/components/VisitIntro";
import { claimVisitIntro, crosshairEligible, VISIT_INTRO_KEY } from "@/lib/visit-intro";

beforeEach(() => { sessionStorage.clear(); });
afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });

describe("Visit introduction", () => {
  it("runs only once within a visit, including navigation and reloads", () => {
    expect(claimVisitIntro(sessionStorage)).toBe(true);
    expect(sessionStorage.getItem(VISIT_INTRO_KEY)).toBe("1");
    expect(claimVisitIntro(sessionStorage)).toBe(false);
    sessionStorage.clear();
    expect(claimVisitIntro(sessionStorage)).toBe(true);
  });
  it("finishes without waiting for an animation event", () => {
    vi.useFakeTimers();
    const { container } = render(<VisitIntro />);
    expect(container.childElementCount).toBe(1);
    act(() => { vi.advanceTimersByTime(1500); });
    expect(container.childElementCount).toBe(0);
  });
  it("never holds a reduced-motion visitor behind an animated screen", () => {
    const original = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation(query => ({ ...original(query), matches: query.includes("prefers-reduced-motion") }));
    const { container } = render(<VisitIntro />);
    expect(container.childElementCount).toBe(0);
    expect(sessionStorage.getItem(VISIT_INTRO_KEY)).toBe("1");
  });
});

describe("Desktop crosshair", () => {
  it("is disabled on touch devices even with a connected mouse", () => {
    expect(crosshairEligible(true, 1)).toBe(false);
    expect(crosshairEligible(true, 5)).toBe(false);
  });
  it("requires a desktop fine pointer", () => {
    expect(crosshairEligible(false, 0)).toBe(false);
    expect(crosshairEligible(true, 0)).toBe(true);
  });
});