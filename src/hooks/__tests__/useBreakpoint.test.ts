import { renderHook } from "@testing-library/react";
import { useBreakpoint } from "../useBreakpoint";

// Mock window.matchMedia
const mockMatchMedia = (matches: boolean) => ({
  matches,
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
});

beforeEach(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: jest.fn().mockImplementation(() => mockMatchMedia(false)),
  });
});

test("returns lg breakpoint by default", () => {
  const { result } = renderHook(() => useBreakpoint());
  expect(result.current).toBe("lg");
});

test("returns sm breakpoint for small screens", () => {
  (window.matchMedia as jest.Mock)
    .mockImplementationOnce(() => mockMatchMedia(true)) // small matches
    .mockImplementationOnce(() => mockMatchMedia(false)); // medium doesn't match

  const { result } = renderHook(() => useBreakpoint());
  expect(result.current).toBe("sm");
});

test("returns md breakpoint for medium screens", () => {
  (window.matchMedia as jest.Mock)
    .mockImplementationOnce(() => mockMatchMedia(false)) // small doesn't match
    .mockImplementationOnce(() => mockMatchMedia(true)); // medium matches

  const { result } = renderHook(() => useBreakpoint());
  expect(result.current).toBe("md");
});
