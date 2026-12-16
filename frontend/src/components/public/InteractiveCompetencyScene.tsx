import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Vector3 } from "three";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import type { CompetencyRecord } from "../../api/resume";
import { useSceneLifecycle } from "./SceneLifecycleContext";

export type CompetencyCategory = {
  name: string;
  competencies: CompetencyRecord[];
};

type InteractiveCompetencySceneProps = {
  categories: CompetencyCategory[];
  selectedCategory: string | null;
  visibleCompetencies: CompetencyRecord[];
  onSelectCategory: (category: CompetencyCategory) => void;
  onSelectCompetency: (competency: CompetencyRecord) => void;
  onResetToCategories: () => void;
};

function getSceneNodePosition(index: number, total: number) {
  const angle = (index / Math.max(total, 1)) * Math.PI * 2;
  return [Math.cos(angle) * 2.8, 0, Math.sin(angle) * 2.8] as [
    number,
    number,
    number,
  ];
}

function getSceneNodeKey(node: CompetencyCategory | CompetencyRecord): string {
  return "id" in node ? node.id : node.name;
}

function SceneOrbitControls() {
  const { camera, gl } = useThree();
  const controls = useMemo(
    () => new OrbitControls(camera, gl.domElement),
    [camera, gl],
  );

  useEffect(() => {
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI / 3;
    controls.maxPolarAngle = (Math.PI * 2) / 3;

    return () => controls.dispose();
  }, [controls]);

  useFrame(() => controls.update());
  return null;
}

type SceneProjectionTrackerProps = {
  nodes: (CompetencyCategory | CompetencyRecord)[];
  buttonRefs: MutableRefObject<Map<string, globalThis.HTMLButtonElement>>;
};

function SceneProjectionTracker({
  nodes,
  buttonRefs,
}: SceneProjectionTrackerProps) {
  const { camera } = useThree();
  const projectedPosition = useMemo(() => new Vector3(), []);

  useFrame(() => {
    nodes.forEach((node, index) => {
      projectedPosition
        .set(...getSceneNodePosition(index, nodes.length))
        .project(camera);
      const button = buttonRefs.current.get(getSceneNodeKey(node));
      if (!button) {
        return;
      }

      button.style.left = `${(projectedPosition.x * 0.5 + 0.5) * 100}%`;
      button.style.top = `${(-projectedPosition.y * 0.5 + 0.5) * 100}%`;
      button.style.visibility = projectedPosition.z < 1 ? "visible" : "hidden";
    });
  });

  return null;
}

/** Render the competency constellation as a progressive 3D enhancement. */
export function InteractiveCompetencyScene(
  props: InteractiveCompetencySceneProps,
) {
  const { isVisible } = useSceneLifecycle();
  const nodes = props.selectedCategory
    ? props.visibleCompetencies
    : props.categories;
  const buttonRefs = useRef(new Map<string, globalThis.HTMLButtonElement>());

  return (
    <div className="interactive-scene">
      <Canvas
        aria-hidden="true"
        camera={{ fov: 42, position: [0, 0, 7.5] }}
        dpr={[1, 1.5]}
        frameloop={isVisible ? "always" : "never"}
        gl={{ antialias: true, alpha: true }}
      >
        <SceneOrbitControls />
        <SceneProjectionTracker nodes={nodes} buttonRefs={buttonRefs} />
      </Canvas>
      {props.selectedCategory ? (
        <button
          aria-label="Return to all categories"
          className="interactive-scene-core focus-ring"
          onClick={props.onResetToCategories}
          type="button"
        >
          {props.selectedCategory}
        </button>
      ) : (
        <div aria-hidden="true" className="interactive-scene-core">
          HH
        </div>
      )}
      <div className="interactive-scene-controls">
        {nodes.map((node) => {
          const isCategory = "name" in node;
          const label = isCategory ? node.name : node.name_en;
          return (
            <button
              aria-label={`Select ${isCategory ? `${node.name} category` : `${node.name_en} competency`}`}
              className={`interactive-scene-node ${
                isCategory ? "interactive-scene-category" : ""
              }`}
              key={getSceneNodeKey(node)}
              onClick={() =>
                isCategory
                  ? props.onSelectCategory(node)
                  : props.onSelectCompetency(node)
              }
              ref={(button) => {
                if (button) {
                  buttonRefs.current.set(getSceneNodeKey(node), button);
                } else {
                  buttonRefs.current.delete(getSceneNodeKey(node));
                }
              }}
              type="button"
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
