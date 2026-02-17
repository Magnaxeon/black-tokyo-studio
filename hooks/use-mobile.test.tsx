import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useIsMobile } from "./use-mobile";

const MOBILE_BREAKPOINT = 768;

describe("useIsMobile", () => {
  let mqlMock: any;
  let changeHandler: ((e: any) => void) | null = null;

  beforeEach(() => {
    changeHandler = null;

    mqlMock = {
      matches: false,
      media: `(max-width: ${MOBILE_BREAKPOINT - 1}px)`,
      onchange: null,
      addListener: vi.fn(), // Deprecated
      removeListener: vi.fn(), // Deprecated
      addEventListener: vi.fn((event, handler) => {
        if (event === "change") {
          changeHandler = handler;
        }
      }),
      removeEventListener: vi.fn((event, handler) => {
        if (event === "change" && changeHandler === handler) {
          changeHandler = null;
        }
      }),
      dispatchEvent: vi.fn(),
    };

    vi.stubGlobal('matchMedia', vi.fn().mockImplementation((query) => {
        return mqlMock;
    }));

    vi.stubGlobal('innerWidth', 1024);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("should return false by default (desktop)", () => {
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);
  });

  it("should return true when width < 768px", () => {
    vi.stubGlobal('innerWidth', 500);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(true);
  });

  it("should handle resize events", () => {
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);

    // Simulate resize to mobile width
    act(() => {
      vi.stubGlobal('innerWidth', 500);

      // Trigger the change handler manually
      if (changeHandler) {
        changeHandler({ matches: true, media: `(max-width: ${MOBILE_BREAKPOINT - 1}px)` } as any);
      }
    });

    expect(result.current).toBe(true);

    // Simulate resize back to desktop
    act(() => {
      vi.stubGlobal('innerWidth', 1024);
      if (changeHandler) {
        changeHandler({ matches: false, media: `(max-width: ${MOBILE_BREAKPOINT - 1}px)` } as any);
      }
    });

    expect(result.current).toBe(false);
  });

  it("should clean up event listener on unmount", () => {
    const { unmount } = renderHook(() => useIsMobile());
    expect(mqlMock.addEventListener).toHaveBeenCalledWith("change", expect.any(Function));

    unmount();

    expect(mqlMock.removeEventListener).toHaveBeenCalledWith("change", expect.any(Function));
  });
});
