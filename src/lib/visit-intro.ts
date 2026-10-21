export const VISIT_INTRO_KEY = "cleavarance-line-intro-seen";
let seenWithoutStorage = false;

// Session storage defines a visit as one browser-tab session, not each route.
export function claimVisitIntro(storage: Pick<Storage, "getItem" | "setItem">): boolean {
  try {
    if (storage.getItem(VISIT_INTRO_KEY)) return false;
    storage.setItem(VISIT_INTRO_KEY, "1");
    return true;
  } catch {
    if (seenWithoutStorage) return false;
    seenWithoutStorage = true;
    return true;
  }
}

export function crosshairEligible(desktopFinePointer: boolean, touchPoints: number): boolean {
  return desktopFinePointer && touchPoints === 0;
}