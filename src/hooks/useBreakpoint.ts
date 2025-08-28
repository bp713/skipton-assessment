import { useState, useLayoutEffect } from "react";
import { Breakpoint } from "../types/BreakpointTypes";

export const useBreakpoint = (): Breakpoint => {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>(Breakpoint.Large);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const small = window.matchMedia("(max-width: 639px)");
    const medium = window.matchMedia(
      "(min-width: 640px) and (max-width: 767px)"
    );

    const update = () => {
      if (small.matches) setBreakpoint(Breakpoint.Small);
      else if (medium.matches) setBreakpoint(Breakpoint.Medium);
      else setBreakpoint(Breakpoint.Large);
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
