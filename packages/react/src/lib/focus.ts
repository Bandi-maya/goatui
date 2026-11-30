export const FOCUSABLE_SELECTOR = 'a[href], area[href], button, input:not([type="hidden"]), select, textarea, summary, iframe, audio[controls], video[controls], [contenteditable=""], [contenteditable="true"], [tabindex]';

function usable(el: HTMLElement): boolean {
  if ((el as HTMLButtonElement).disabled) return false;
  if (el.closest("[hidden], [inert]")) return false;
  const ti = el.getAttribute("tabindex");
  if (ti !== null && Number(ti) < 0) return false;
  if (el.tagName === "INPUT" && (el as HTMLInputElement).type === "radio") {
    const r = el as HTMLInputElement;
    if (r.name && !r.checked) {
      const group = Array.from(r.ownerDocument.querySelectorAll<HTMLInputElement>(`input[type="radio"][name="${CSS.escape(r.name)}"]`)).filter((g) => g.form === r.form);
      if (group.some((g) => g.checked)) return false;
    }
  }
  return true;
}

/** Elements that Tab can reach inside root, in the browser's order: positive tabindex first (ascending), then DOM order. */
export function getTabbable(root: ParentNode): HTMLElement[] {
  const all = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(usable);
  const pos = all.filter((e) => Number(e.getAttribute("tabindex")) > 0).sort((a, b) => Number(a.getAttribute("tabindex")) - Number(b.getAttribute("tabindex")));
  const zero = all.filter((e) => !(Number(e.getAttribute("tabindex")) > 0));
  return [...pos, ...zero];
}
