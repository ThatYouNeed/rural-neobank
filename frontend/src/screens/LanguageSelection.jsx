import { t } from "../utils/translations";
import { theme, commonStyles } from "../utils/theme";

export default function LanguageSelection({ onSelect }) {
  return (
    <div style={commonStyles.container}>
      <div style={{ ...commonStyles.card, textAlign: "center", maxWidth: 400, margin: "20px auto" }}>
        <h1 style={{ marginBottom: theme.spacing.lg, color: theme.colors.primary }}>{t("en", "welcome")}</h1>

        <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
          <button
            onClick={() => onSelect("en")}
            style={{ ...commonStyles.buttonPrimary, width: "100%" }}
          >
            English
          </button>

          <button
            onClick={() => onSelect("te")}
            style={{ ...commonStyles.buttonPrimary, background: theme.colors.secondary, width: "100%" }} // Reuse primary for consistency or logic
          >
            తెలుగు
          </button>
        </div>
      </div>
    </div>
  );
}