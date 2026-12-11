import { ButtonItem, PanelSection, PanelSectionRow } from "@decky/ui";

import { runScan } from "../scanner";
import { state } from "../state";

function pluralGames(count: number): string {
  return `${count} perfect game${count === 1 ? "" : "s"}`;
}

export function ScanSection() {
  const { scanning, progress, error, results } = state;

  return (
    <PanelSection title="Scan">
      <PanelSectionRow>
        <ButtonItem
          layout="below"
          onClick={() => runScan().catch(() => undefined)}
          disabled={scanning}
        >
          {scanning ? "Scanning..." : "Refresh"}
        </ButtonItem>
      </PanelSectionRow>

      {progress && (
        <PanelSectionRow>
          <div>
            {progress.scanned} / {progress.total} checked · {progress.found}{" "}
            perfect
          </div>
        </PanelSectionRow>
      )}

      {error && (
        <PanelSectionRow>
          <div style={{ color: "tomato" }}>Error: {error}</div>
        </PanelSectionRow>
      )}

      {!scanning && results.length > 0 && (
        <PanelSectionRow>
          <div>{pluralGames(results.length)} detected</div>
        </PanelSectionRow>
      )}
    </PanelSection>
  );
}
