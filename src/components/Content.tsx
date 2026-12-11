import { useEffect, useReducer } from "react";

import { subscribe } from "../state";
import { DisplaySettings } from "./DisplaySettings";
import { ScanSection } from "./ScanSection";

export function Content() {
  const [, rerender] = useReducer((x: number) => x + 1, 0);

  useEffect(() => subscribe(rerender), []);

  return (
    <>
      <DisplaySettings />
      <ScanSection />
    </>
  );
}
