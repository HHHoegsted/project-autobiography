import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { SceneLifecycleContext } from "./SceneLifecycleContext";

type SceneHostProps = {
  children: ReactNode;
  fallback: ReactNode;
  label: string;
};

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

function useSceneCapability(): boolean {
  const [capable, setCapable] = useState(false);

  useEffect(() => {
    if (!globalThis.matchMedia) {
      return;
    }
    const mediaQuery = globalThis.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );
    const updateCapability = () => {
      setCapable(mediaQuery.matches && supportsWebGL());
    };

    updateCapability();
    mediaQuery.addEventListener("change", updateCapability);
    return () => mediaQuery.removeEventListener("change", updateCapability);
  }, []);

  return capable;
}

/** Render an interactive scene only when its environment can support it. */
export function SceneHost({ children, fallback, label }: SceneHostProps) {
  const hostRef = useRef<globalThis.HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const canRenderScene = useSceneCapability();

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !canRenderScene || !("IntersectionObserver" in globalThis)) {
      return;
    }

    const observer = new globalThis.IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "200px" },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, [canRenderScene]);

  if (!canRenderScene) {
    return <div ref={hostRef}>{fallback}</div>;
  }

  return (
    <SceneLifecycleContext.Provider value={{ isVisible }}>
      <div
        aria-label={label}
        className="scene-host"
        data-scene-state={isVisible ? "active" : "paused"}
        ref={hostRef}
      >
        <div className="scene-canvas">
          <Suspense fallback={null}>{children}</Suspense>
        </div>
        <details className="scene-accessible-controls">
          <summary>Accessible controls</summary>
          {fallback}
        </details>
      </div>
    </SceneLifecycleContext.Provider>
  );
}
