import {
  ButtonItem,
  DropdownItem,
  PanelSection,
  PanelSectionRow,
} from "@decky/ui";

import { chooseCustomIcon, updateSettings } from "../actions";
import { resolveIconUrl } from "../icons";
import {
  CORNER_OPTIONS,
  Corner,
  ICON_OPTIONS,
  IconChoice,
  SIZE_OPTIONS,
  Size,
} from "../settings";
import { state } from "../state";

function selectIcon(icon: IconChoice) {
  if (icon === "custom" && !state.customIconUrl) {
    chooseCustomIcon();
    return;
  }

  updateSettings({ icon });
}

function IconPreview() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "4px 0" }}>
      <img
        src={resolveIconUrl(state.settings)}
        style={{ height: "48px", maxWidth: "96px", objectFit: "contain" }}
      />
    </div>
  );
}

export function DisplaySettings() {
  const { settings, customIconUrl, iconError } = state;

  return (
    <PanelSection title="Display">
      <PanelSectionRow>
        <DropdownItem
          layout="below"
          label="Icon"
          rgOptions={ICON_OPTIONS}
          selectedOption={settings.icon}
          onChange={(opt) => selectIcon(opt.data as IconChoice)}
        />
      </PanelSectionRow>

      <PanelSectionRow>
        <IconPreview />
      </PanelSectionRow>

      {settings.icon === "custom" && (
        <PanelSectionRow>
          <ButtonItem layout="below" onClick={() => chooseCustomIcon()}>
            {customIconUrl ? "Change Custom Image" : "Choose Custom Image"}
          </ButtonItem>
        </PanelSectionRow>
      )}

      {iconError && (
        <PanelSectionRow>
          <div style={{ color: "tomato" }}>{iconError}</div>
        </PanelSectionRow>
      )}

      <PanelSectionRow>
        <DropdownItem
          layout="below"
          label="Position"
          rgOptions={CORNER_OPTIONS}
          selectedOption={settings.corner}
          onChange={(opt) => updateSettings({ corner: opt.data as Corner })}
        />
      </PanelSectionRow>

      <PanelSectionRow>
        <DropdownItem
          layout="below"
          label="Size"
          rgOptions={SIZE_OPTIONS}
          selectedOption={settings.size}
          onChange={(opt) => updateSettings({ size: opt.data as Size })}
        />
      </PanelSectionRow>
    </PanelSection>
  );
}
