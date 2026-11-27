"use client";

export function SkipLink() {
  return (
    <a className="skip-link" href="#main" onClick={event => {
      // Next retains inactive pages. Focus the visible landmark without adding
      // a fragment-only history entry that can restore an outdated route.
      const main = Array.from(document.querySelectorAll("main")).find(element => element.getClientRects().length);
      if (!main) return;
      event.preventDefault();
      main.focus({ preventScroll: true });
      main.scrollIntoView();
    }}>Skip to content</a>
  );
}
