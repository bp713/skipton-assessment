import { useState, useEffect, useMemo } from "react";

export type Breakpoint = "sm" | "md" | "lg";

export const useBreakpoint = (): Breakpoint => {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>("lg");

  const mediaQueries = useMemo(() => {
    if (typeof window === 'undefined') return { small: null, medium: null };
    return {
      small: window.matchMedia("(max-width: 639px)"),
      medium: window.matchMedia("(min-width: 640px) and (max-width: 767px)")
    };
  }, []);

  useEffect(() => {
    const { small, medium } = mediaQueries;
    
    if (!small || !medium) return;

    const update = () => {
      if (small.matches) setBreakpoint("sm");
      else if (medium.matches) setBreakpoint("md");
      else setBreakpoint("lg");
    };

    update();
    small.addEventListener("change", update);
    medium.addEventListener("change", update);

    return () => {
      small.removeEventListener("change", update);
      medium.removeEventListener("change", update);
    };
  }, [mediaQueries]);

  return breakpoint;
};
