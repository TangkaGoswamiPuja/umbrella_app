import { useContext, useEffect } from "react";
import { SceneContext } from "./sceneContext";

export function useScene() {
  const ctx = useContext(SceneContext);
  if (!ctx) throw new Error("useScene must be used inside SceneProvider");
  return ctx;
}

// Page-e use kora hoy: page thakle oi scene, page chhere gele default.
export function usePageScene(scene) {
  const { setScene } = useScene();
  useEffect(() => {
    setScene(scene || "default");
    return () => setScene("default");
  }, [scene, setScene]);
}
