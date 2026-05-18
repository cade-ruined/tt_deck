import { createContext, useContext, ReactNode, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type SlideNavigation = {
  nextSlide: () => void;
  prevSlide: () => void;
};

export const SlideNavigationContext = createContext<SlideNavigation | null>(null);

export function useSlideNavigation() {
  const ctx = useContext(SlideNavigationContext);
  if (!ctx) {
    throw new Error("useSlideNavigation must be used within SlideNavigationContext");
  }
  return ctx;
}

/** Full-bleed embed slides: capture arrows before YouTube/iframes consume them. */
export function SlideMediaFrame({ children }: { children: ReactNode }) {
  const { nextSlide, prevSlide } = useSlideNavigation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Space") {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        prevSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () => window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [nextSlide, prevSlide]);

  return (
    <div className="relative w-full h-full min-h-0 bg-black overflow-hidden">
      <div className="absolute inset-0 z-0">{children}</div>

      <button
        type="button"
        onClick={prevSlide}
        className="absolute left-0 top-0 bottom-0 w-20 md:w-28 z-20 cursor-w-resize group/nav"
        aria-label="Previous slide"
      >
        <span className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover/nav:opacity-100 transition-opacity bg-black/60 p-3 rounded-full border border-sand/20 text-sand pointer-events-none">
          <ChevronLeft size={24} strokeWidth={1.5} />
        </span>
      </button>

      <button
        type="button"
        onClick={nextSlide}
        className="absolute right-0 top-0 bottom-0 w-20 md:w-28 z-20 cursor-e-resize group/nav"
        aria-label="Next slide"
      >
        <span className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover/nav:opacity-100 transition-opacity bg-black/60 p-3 rounded-full border border-sand/20 text-sand pointer-events-none">
          <ChevronRight size={24} strokeWidth={1.5} />
        </span>
      </button>

      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none font-sans text-[0.65rem] tracking-[0.2em] uppercase text-sand/40">
        ← → to navigate
      </p>
    </div>
  );
}
