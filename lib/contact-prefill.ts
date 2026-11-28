/**
 * "Get a quote" links pre-select the contact form's project type.
 * Same page → a window event; from another page → sessionStorage, read on mount.
 * No content imports here: this module ships to the browser.
 */
export const CONTACT_PREFILL_EVENT = "contact:prefill";
const STORAGE_KEY = "contact-prefill";

export function requestContactPrefill(projectType: string): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, projectType);
  } catch {
    // Storage blocked — same-page event below still works.
  }
  window.dispatchEvent(new CustomEvent<string>(CONTACT_PREFILL_EVENT, { detail: projectType }));
}

/** Reads (and clears) a prefill stored by a link on another page. */
export function takeStoredPrefill(): string | null {
  try {
    const value = sessionStorage.getItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    return value;
  } catch {
    return null;
  }
}
