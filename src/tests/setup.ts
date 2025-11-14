import { vi } from "vitest";
import "@testing-library/jest-dom";

class MockResizeObserver {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

(globalThis as any).ResizeObserver = MockResizeObserver;
