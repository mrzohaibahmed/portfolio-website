import { projectTypes, type ProjectType } from "@/content/site";

/**
 * "Get a quote" links pre-select the contact form's project type.
 * Same page → a window event; from another page → sessionStorage, read on mount.
 */
export const CONTACT_PREFILL_EVENT = "contact:prefill";
const STORAGE_KEY = "contact-prefill";

export function isProjectType(value: unknown): value is ProjectType {
  return typeof value === "string" && (projectTypes as readonly string[]).includes(value);
}

export function requestContactPrefill(projectType: ProjectType): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, projectType);
  } catch {
    // Storage blocked — same-page event below still works.
  }
  window.dispatchEvent(new CustomEvent<ProjectType>(CONTACT_PREFILL_EVENT, { detail: projectType }));
}

/** Reads (and clears) a prefill stored by a link on another page. */
export function takeStoredPrefill(): ProjectType | null {
  try {
    const value = sessionStorage.getItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    return isProjectType(value) ? value : null;
  } catch {
    return null;
  }
}
