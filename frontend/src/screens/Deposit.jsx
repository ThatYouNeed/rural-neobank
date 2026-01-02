import { useState } from "react";
import { t } from "../utils/translations";

const API = "http://127.0.0.1:8000";

export default function Deposit({ language, userId, user, onSuccess, onBack }) {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const quickAmounts = [100, 500, 1000, 2000];

  async function handleDeposit(amt) {
    const depositAmount = amt || Number(amount);
    if (!depositAmount || depositAmount <= 0) {
      alert(t(language, "invalid_amount"));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API}/deposit/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId, amount: depositAmount }),
      });

      if (!res.ok) {
        const error = await res.json();
        alert(error.detail || t(language, "deposit_failed"));
        return;
      }

      alert(t(language, "deposit_success"));
      setAmount("");
      onSuccess();
      onBack();
    } catch (error) {
      alert(t(language, "deposit_failed"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.container}>
      <button onClick={onBack} style={styles.backButton}>
        {t(language, "back")}
      </button>

      <h1>{t(language, "deposit")}</h1>

      <div style={styles.balanceCard}>
        <p>{t(language, "current_balance")}</p>
        <h2>₹{user?.balance || 0}</h2>
      </div>

      <div style={styles.quickAmounts}>
        {quickAmounts.map((amt) => (
          <button
            key={amt}
            onClick={() => handleDeposit(amt)}
            disabled={loading}
            style={styles.quickButton}
          >
            ₹{amt}
          </button>
        ))}
      </div>

      <div style={styles.customAmount}>
        <h3>{t(language, "custom_amount")}</h3>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder={t(language, "enter_amount")}
          style={styles.input}
          disabled={loading}
        />
        <button
          onClick={() => handleDeposit()}
          disabled={loading}
          style={styles.submitButton}
        >
          {loading ? t(language, "processing") : t(language, "deposit")}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: 24,
    maxWidth: 500,
    margin: "0 auto",
  },
  backButton: {
    padding: "8px 16px",
    marginBottom: 20,
    border: "1px solid #ddd",
    borderRadius: 8,
    background: "white",
    cursor: "pointer",
  },
  balanceCard: {
    background: "#f4f6fb",
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
    textAlign: "center",
  },
  quickAmounts: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 12,
    marginBottom: 24,
  },
  quickButton: {
    padding: 16,
    border: "2px solid #22c55e",
    borderRadius: 12,
    background: "white",
    fontSize: 18,
    fontWeight: "bold",
    cursor: "pointer",
    color: "#22c55e",
  },
  customAmount: {
    marginTop: 24,
  },
  input: {
    width: "100%",
    padding: 14,
    marginTop: 10,
    marginBottom: 14,
    borderRadius: 10,
    border: "1px solid #ddd",
    fontSize: 16,
  },
  submitButton: {
    width: "100%",
    padding: 14,
    background: "#22c55e",
    borderRadius: 10,
    border: "none",
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    cursor: "pointer",
  },
};
