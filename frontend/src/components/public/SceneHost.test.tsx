import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SceneHost } from "./SceneHost";

function mockMediaQuery(matches: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockReturnValue({
      addEventListener: vi.fn(),
      matches,
      removeEventListener: vi.fn(),
    }),
  );
}

describe("SceneHost", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("renders the fallback when the environment cannot support the scene", () => {
    mockMediaQuery(false);

    render(
      <SceneHost fallback={<p>Accessible fallback</p>} label="Test scene">
        <p>Interactive scene</p>
      </SceneHost>,
    );

    expect(screen.getByText("Accessible fallback")).toBeInTheDocument();
    expect(screen.queryByText("Interactive scene")).not.toBeInTheDocument();
  });

  it("renders the interactive scene with an accessible fallback when supported", async () => {
    mockMediaQuery(true);
    vi.spyOn(
      globalThis.HTMLCanvasElement.prototype,
      "getContext",
    ).mockReturnValue({} as globalThis.CanvasRenderingContext2D);

    render(
      <SceneHost fallback={<p>Accessible fallback</p>} label="Test scene">
        <p>Interactive scene</p>
      </SceneHost>,
    );

    await waitFor(() =>
      expect(screen.getByText("Interactive scene")).toBeInTheDocument(),
    );

    expect(screen.getByLabelText("Test scene")).toHaveAttribute(
      "data-scene-state",
      "active",
    );
    expect(screen.getByText("Accessible controls")).toBeInTheDocument();
    expect(screen.getByText("Accessible fallback")).toBeInTheDocument();
  });
});
