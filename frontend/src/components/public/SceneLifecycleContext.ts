import { createContext, useContext } from "react";

type SceneLifecycle = {
  isVisible: boolean;
};

export const SceneLifecycleContext = createContext<SceneLifecycle>({
  isVisible: false,
});

/** Expose visibility state to a scene so inactive rendering can pause. */
export function useSceneLifecycle(): SceneLifecycle {
  return useContext(SceneLifecycleContext);
}
