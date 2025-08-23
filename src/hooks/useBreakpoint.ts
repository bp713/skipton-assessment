import { useState, useEffect } from "react";

export type Breakpoint = "sm" | "md" | "lg";

export const useBreakpoint = (): Breakpoint => {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>("lg");

  useEffect(() => {
    const small = window.matchMedia("(max-width: 639px)");
    const medium = window.matchMedia(
      "(min-width: 640px) and (max-width: 767px)"
    );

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
  }, []);

  return breakpoint;
};
