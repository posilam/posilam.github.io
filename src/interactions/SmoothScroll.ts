import { useEffect } from "react";
import gsap from "gsap";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function useSmoothScroll() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ eventsTarget: document.getElementById("root")!, autoRaf: false, syncTouch: false, lerp: .16 });
      const update = (seconds: number) => lenis.raf(seconds * 1000);
      gsap.ticker.add(update);
      const navigate = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
        const target = link && document.getElementById(link.hash.slice(1));
        if (!link || !target) return;
        event.preventDefault();
        if (location.hash !== link.hash) history.pushState(null, "", link.hash);
        target.focus({ preventScroll: true });
        lenis.resize();
        lenis.scrollTo(target);
      };
      document.addEventListener("click", navigate);

      const dialogs = [...document.querySelectorAll<HTMLDialogElement>(".application-dialog, .mobile-navigation-dialog")];
      const syncDialog = () => dialogs.some(dialog => dialog.open) ? lenis.stop() : lenis.start();
      const observer = new MutationObserver(syncDialog);
      for (const dialog of dialogs) observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });
      syncDialog();

      return () => {
        observer.disconnect();
        document.removeEventListener("click", navigate);
        gsap.ticker.remove(update);
        lenis.destroy();
      };
    });
    return () => media.revert();
  }, []);
}
