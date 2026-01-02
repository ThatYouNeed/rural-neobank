import { useState } from "react";
import { t } from "../utils/translations";
import { theme, commonStyles } from "../utils/theme";

const API = "http://127.0.0.1:8000";

export default function Login({ language, onLoginSuccess, onRegister, onBack }) {
  const [phone, setPhone] = useState("");

  async function handleLogin() {
    if (!phone) return;

    try {
      const res = await fetch(`${API}/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone_number: phone }),
      });

      if (!res.ok) {
        const error = await res.json();
        alert(error.detail || "Login failed");
        return;
      }

      const data = await res.json();
      onLoginSuccess(data.user_id);
    } catch (error) {
      alert("Login failed. Please try again.");
    }
  }

  return (
    <div style={commonStyles.container}>
      <div style={{ ...commonStyles.card, maxWidth: "400px", margin: "40px auto" }}>
        <h1 style={{ color: theme.colors.primary, marginBottom: theme.spacing.lg }}>
          {t(language, "login_title")}
        </h1>

        <div style={{ marginBottom: theme.spacing.lg }}>
          <label style={{ display: "block", marginBottom: theme.spacing.xs, fontWeight: "500" }}>{t(language, "register_phone")}</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="9876543210"
            style={commonStyles.input}
          />
        </div>

        <button onClick={handleLogin} style={{ ...commonStyles.buttonPrimary, width: "100%" }}>
          {t(language, "login_button")}
        </button>

        <p
          onClick={onRegister}
          style={{
            marginTop: theme.spacing.lg,
            color: theme.colors.primary,
            cursor: "pointer",
            textAlign: "center",
            fontWeight: "500",
            marginBottom: theme.spacing.sm
          }}
        >
          {t(language, "new_user")}
        </p>

        <p
          onClick={onBack}
          style={{
            color: theme.colors.textSecondary,
            cursor: "pointer",
            textAlign: "center",
            fontSize: "14px"
          }}
        >
          {t(language, "back")}
        </p>
      </div>
    </div>
  );
}