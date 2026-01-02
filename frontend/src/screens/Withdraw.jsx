import { useState } from "react";
import { t } from "../utils/translations";

const API = "http://127.0.0.1:8000";

export default function Withdraw({ language, userId, user, onSuccess, onBack }) {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const quickAmounts = [100, 200, 500, 1000];

  async function handleWithdraw(amt) {
    const withdrawAmount = amt || Number(amount);
    if (!withdrawAmount || withdrawAmount <= 0) {
      alert(t(language, "invalid_amount"));
      return;
    }

    if (withdrawAmount > user.balance) {
      alert(t(language, "insufficient_balance"));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API}/withdraw/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId, amount: withdrawAmount }),
      });

      if (!res.ok) {
        const error = await res.json();
        alert(error.detail || t(language, "withdraw_failed"));
        return;
      }

      alert(t(language, "withdraw_success"));
      setAmount("");
      onSuccess();
      onBack();
    } catch (error) {
      alert(t(language, "withdraw_failed"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.container}>
      <button onClick={onBack} style={styles.backButton}>
        {t(language, "back")}
      </button>

      <h1>{t(language, "withdraw")}</h1>

      <div style={styles.balanceCard}>
        <p>{t(language, "current_balance")}</p>
        <h2>₹{user?.balance || 0}</h2>
      </div>

      <div style={styles.quickAmounts}>
        {quickAmounts.map((amt) => (
          <button
            key={amt}
            onClick={() => handleWithdraw(amt)}
            disabled={loading || amt > user.balance}
            style={{
              ...styles.quickButton,
              opacity: amt > user.balance ? 0.5 : 1,
            }}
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
          max={user.balance}
        />
        <button
          onClick={() => handleWithdraw()}
          disabled={loading}
          style={styles.submitButton}
        >
          {loading ? t(language, "processing") : t(language, "withdraw")}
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
    background: "#fef3c7",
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
    border: "2px solid #f59e0b",
    borderRadius: 12,
    background: "white",
    fontSize: 18,
    fontWeight: "bold",
    cursor: "pointer",
    color: "#f59e0b",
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
    background: "#f59e0b",
    borderRadius: 10,
    border: "none",
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    cursor: "pointer",
  },
};
