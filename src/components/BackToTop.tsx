import { useEffect, useState, type CSSProperties } from "react";
import { ChevronUp } from "lucide-react";

const SCROLL_THRESHOLD = 320;

function useScrolledPast(threshold: number) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const check = () => {
      const y = window.scrollY ?? window.pageYOffset ?? 0;
      setVisible(y > threshold);
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [threshold]);

  return visible;
}

export interface BackToTopProps {
  /** Replaces the default round look; position and show/hide behaviour stay. */
  className?: string;
  style?: CSSProperties;
  /** Short visible caption beside the arrow. */
  label?: string;
}

const DEFAULT_LOOK =
  "flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 ease-out hover:scale-110 hover:bg-primary/90 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 active:scale-95";

export function BackToTop({ className, style, label }: BackToTopProps = {}) {
  const visible = useScrolledPast(SCROLL_THRESHOLD);

  const handleClick = () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      style={style}
      className={`fixed bottom-5 right-5 z-[100] ${className ?? DEFAULT_LOOK} ${visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"}`}
    >
      <ChevronUp className="h-6 w-6" aria-hidden="true" />
      {label ? <span aria-hidden="true">{label}</span> : null}
    </button>
  );
}
