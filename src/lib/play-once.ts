// Plays an element's little hover animation all the way through, even if the
// pointer leaves early, by adding data-playing until its animations are done.
// Tapping works too. Skipped for anyone who prefers reduced motion.
export const playOnHover = (
  selector: string,
  shouldPlay: (element: HTMLElement) => boolean = () => true,
) => {
  for (const element of document.querySelectorAll<HTMLElement>(selector)) {
    element.addEventListener("pointerenter", async () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (element.hasAttribute("data-playing") || !shouldPlay(element)) return;
      element.toggleAttribute("data-playing", true);
      await Promise.allSettled(
        element.getAnimations({ subtree: true }).map(({ finished }) => finished),
      );
      element.removeAttribute("data-playing");
    });
  }
};
