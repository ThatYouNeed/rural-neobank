import { useState } from "react";
import { t } from "../utils/translations";
import { theme } from "../utils/theme";

const API = "http://127.0.0.1:8000";

export default function Savings({ language, userId, user, onSuccess, onBack }) {
  const [amount, setAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const quickAmounts = [50, 100, 200, 500];

  async function handleAddToSavings(amt) {
    const savingsAmount = amt || Number(amount);
    if (!savingsAmount || savingsAmount <= 0) {
      alert(t(language, "invalid_amount"));
      return;
    }

    if (savingsAmount > user.balance) {
      alert(t(language, "insufficient_balance"));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API}/savings/add/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId, amount: savingsAmount }),
      });

      if (!res.ok) {
        const error = await res.json();
        alert(error.detail || t(language, "savings_failed"));
        return;
      }

      alert(t(language, "savings_added"));
      setAmount("");
      onSuccess();
    } catch (error) {
      alert(t(language, "savings_failed"));
    } finally {
      setLoading(false);
    }
  }

  async function handleWithdrawFromSavings(amt) {
    const withdrawAmt = amt || Number(withdrawAmount);
    if (!withdrawAmt || withdrawAmt <= 0) {
      alert(t(language, "invalid_amount"));
      return;
    }

    if (withdrawAmt > user.savings) {
      alert(t(language, "insufficient_savings"));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API}/savings/withdraw/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId, amount: withdrawAmt }),
      });

      if (!res.ok) {
        const error = await res.json();
        alert(error.detail || t(language, "withdraw_failed"));
        return;
      }

      alert(t(language, "savings_withdrawn"));
      setWithdrawAmount("");
      onSuccess();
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

      <h1>{t(language, "savings_menu")}</h1>

      <div style={styles.savingsCard}>
        <p>{t(language, "savings_balance")}</p>
        <h2>₹{user?.savings || 0}</h2>
        <p style={{ fontSize: "0.8rem", marginTop: "5px", color: theme.colors.primary }}>
          Currently earning 6% Interest p.a.
        </p>
      </div>

      <div style={styles.balanceCard}>
        <p>{t(language, "current_balance")}</p>
        <h3>₹{user?.balance || 0}</h3>
      </div>

      <div style={styles.section}>
        <h3>{t(language, "add_to_savings")}</h3>
        <div style={styles.quickAmounts}>
          {quickAmounts.map((amt) => (
            <button
              key={amt}
              onClick={() => handleAddToSavings(amt)}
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
          onClick={() => handleAddToSavings()}
          disabled={loading}
          style={styles.addButton}
        >
          {loading ? t(language, "processing") : t(language, "add_savings")}
        </button>
      </div>

      <div style={styles.section}>
        <h3>{t(language, "withdraw_from_savings")}</h3>
        <div style={styles.quickAmounts}>
          {[50, 100, 200].map((amt) => (
            <button
              key={amt}
              onClick={() => handleWithdrawFromSavings(amt)}
              disabled={loading || amt > user.savings}
              style={{
                ...styles.quickButton,
                opacity: amt > user.savings ? 0.5 : 1,
              }}
            >
              ₹{amt}
            </button>
          ))}
        </div>
        <input
          type="number"
          value={withdrawAmount}
          onChange={(e) => setWithdrawAmount(e.target.value)}
          placeholder={t(language, "enter_amount")}
          style={styles.input}
          disabled={loading}
          max={user.savings}
        />
        <button
          onClick={() => handleWithdrawFromSavings()}
          disabled={loading}
          style={styles.withdrawButton}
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
  savingsCard: {
    background: "#dbeafe",
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    textAlign: "center",
  },
  balanceCard: {
    background: "#f4f6fb",
    padding: 16,
    borderRadius: 10,
    marginBottom: 24,
    textAlign: "center",
  },
  section: {
    marginTop: 24,
    paddingTop: 24,
    borderTop: "1px solid #e5e7eb",
  },
  quickAmounts: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 10,
    marginBottom: 16,
  },
  quickButton: {
    padding: 12,
    border: "2px solid #3b82f6",
    borderRadius: 10,
    background: "white",
    fontSize: 16,
    cursor: "pointer",
    color: "#3b82f6",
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
  addButton: {
    width: "100%",
    padding: 14,
    background: "#3b82f6",
    borderRadius: 10,
    border: "none",
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    cursor: "pointer",
  },
  withdrawButton: {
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