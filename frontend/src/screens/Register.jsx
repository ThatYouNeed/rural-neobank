import { useState } from "react";
import { t } from "../utils/translations";
import { theme, commonStyles } from "../utils/theme";

const API = "http://127.0.0.1:8000";

export default function Register({ language, onRegistered, onBack }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  async function handleRegister() {
    if (!name || !phone) return;

    try {
      const res = await fetch(`${API}/users/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: name,
          phone_number: phone,
          language: language
        }),
      });

      if (!res.ok) {
        const error = await res.json();
        alert(error.detail || "Registration failed");
        return;
      }

      const data = await res.json();
      onRegistered(data.user_id);
    } catch (error) {
      alert("Registration failed. Please try again.");
    }
  }

  return (
    <div style={commonStyles.container}>
      <div style={{ ...commonStyles.card, maxWidth: "400px", margin: "40px auto" }}>
        <h1 style={{ color: theme.colors.primary, marginBottom: theme.spacing.lg }}>{t(language, "register_title")}</h1>

        <div style={{ marginBottom: theme.spacing.md }}>
          <label style={{ display: "block", marginBottom: theme.spacing.xs }}>{t(language, "register_name")}</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={commonStyles.input}
          />
        </div>

        <div style={{ marginBottom: theme.spacing.lg }}>
          <label style={{ display: "block", marginBottom: theme.spacing.xs }}>{t(language, "register_phone")}</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={commonStyles.input}
          />
        </div>

        <button onClick={handleRegister} style={{ ...commonStyles.buttonPrimary, width: "100%" }}>
          {t(language, "register_button")}
        </button>

        <p
          onClick={onBack}
          style={{
            marginTop: theme.spacing.lg,
            color: theme.colors.textSecondary,
            cursor: "pointer",
            textAlign: "center"
          }}
        >
          {t(language, "back_to_login")}
        </p>
      </div>
    </div>
  );
}
