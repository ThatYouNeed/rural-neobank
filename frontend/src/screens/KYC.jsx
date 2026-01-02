import { useState } from "react";
import { t } from "../utils/translations";
import { theme, commonStyles } from "../utils/theme";

const API = "http://127.0.0.1:8000";

export default function KYC({ language, userId, onComplete }) {
  const [aadhaar, setAadhaar] = useState("");

  async function submitKyc() {
    if (aadhaar.length !== 4) return;

    await fetch(`${API}/kyc/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId, aadhaar_last4: aadhaar }),
    });

    onComplete();
  }

  return (
    <div style={commonStyles.container}>
      <div style={{ ...commonStyles.card, maxWidth: "400px", margin: "40px auto", textAlign: "center" }}>
        <h1 style={{ color: theme.colors.primary, marginBottom: theme.spacing.md }}>{t(language, "kyc_title")}</h1>

        <p style={{ color: theme.colors.textSecondary, marginBottom: theme.spacing.lg }}>{t(language, "kyc_instruction")}</p>

        <input
          value={aadhaar}
          onChange={(e) => setAadhaar(e.target.value)}
          maxLength={4}
          placeholder="XXXX"
          style={{ ...commonStyles.input, textAlign: "center", fontSize: "24px", letterSpacing: "4px", width: "60%", margin: "0 auto" }}
        />

        <div style={{ marginTop: theme.spacing.xl }}>
          <button onClick={submitKyc} style={{ ...commonStyles.buttonPrimary, width: "100%" }}>
            {t(language, "kyc_button")}
          </button>
        </div>
      </div>
    </div>
  );
}
