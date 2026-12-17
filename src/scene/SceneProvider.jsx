import { useMemo, useState } from "react";
import { SceneContext } from "./sceneContext";

// scene = background animation-er naam (default, clear, rain, ...)
export const SceneProvider = ({ children }) => {
  const [scene, setScene] = useState("default");
  const value = useMemo(() => ({ scene, setScene }), [scene]);
  return <SceneContext.Provider value={value}>{children}</SceneContext.Provider>;
};
