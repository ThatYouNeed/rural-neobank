import { useState, useEffect } from "react";
import { t } from "../utils/translations";
import { theme, commonStyles } from "../utils/theme";

const API = "http://127.0.0.1:8000";

export default function Loans({ language, userId, user, onSuccess, onBack }) {
  const [loan, setLoan] = useState(null);
  const [loanLimit, setLoanLimit] = useState(2000);
  const [amount, setAmount] = useState("");
  const [repayAmount, setRepayAmount] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLoan();
  }, []);

  async function fetchLoan() {
    try {
      const res = await fetch(`${API}/loans/${userId}`);
      const data = await res.json();
      setLoan(data.active ? data : null);
      if (data.limit) {
        setLoanLimit(data.limit);
      }
    } catch (error) {
      console.error("Error fetching loan:", error);
    }
  }

  async function handleApplyLoan() {
    const loanAmount = Number(amount);
    if (!loanAmount || loanAmount <= 0) {
      alert(t(language, "invalid_amount"));
      return;
    }

    if (loanAmount > loanLimit) {
      alert(t(language, "loan_limit_exceeded") + ` (Limit: ₹${loanLimit})`);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API}/loans/apply/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId, amount: loanAmount }),
      });

      if (!res.ok) {
        const error = await res.json();
        alert(error.detail || t(language, "loan_failed"));
        return;
      }

      alert(t(language, "loan_success"));
      setAmount("");
      await fetchLoan();
      onSuccess();
    } catch (error) {
      alert(t(language, "loan_failed"));
    } finally {
      setLoading(false);
    }
  }

  async function handleRepay() {
    const amountToRepay = Number(repayAmount);
    if (!amountToRepay || amountToRepay <= 0) {
      alert(t(language, "invalid_amount"));
      return;
    }

    if (amountToRepay > user.balance) {
      alert(t(language, "insufficient_balance"));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API}/loans/repay/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId, amount: amountToRepay }),
      });

      if (!res.ok) {
        const error = await res.json();
        alert(error.detail || t(language, "repay_failed"));
        return;
      }

      alert(t(language, "repay_success"));
      setRepayAmount("");
      await fetchLoan();
      onSuccess();
    } catch (error) {
      alert(t(language, "repay_failed"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <button onClick={onBack} style={{ ...commonStyles.button, marginBottom: "20px" }}>
        {t(language, "back")}
      </button>

      <h1>{t(language, "loans_menu")}</h1>

      {loan ? (
        <div className="card" style={{ background: "#fef3c7", border: "1px solid #f59e0b" }}>
          <h2>{t(language, "active_loan")}</h2>
          <p>{t(language, "loan_amount")}: <strong>₹{loan.amount}</strong></p>
          <p>{t(language, "remaining_balance")}: <strong>₹{loan.remaining_balance}</strong></p>

          <div style={{ marginTop: "20px", paddingTop: "20px", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
            <h3>{t(language, "repay_loan")}</h3>
            <input
              type="number"
              value={repayAmount}
              onChange={(e) => setRepayAmount(e.target.value)}
              placeholder={t(language, "enter_amount")}
              style={{ ...commonStyles.input, marginBottom: "10px" }}
              max={loan.remaining_balance}
              disabled={loading}
            />
            <button
              onClick={handleRepay}
              disabled={loading}
              style={{ ...commonStyles.buttonPrimary, background: theme.colors.secondary, width: "100%" }}
            >
              {loading ? t(language, "processing") : t(language, "repay")}
            </button>
          </div>
        </div>
      ) : (
        <div className="card">
          <h2>{t(language, "apply_loan")}</h2>
          <p style={{ color: theme.colors.textSecondary, marginBottom: "0.5rem" }}>
            {t(language, "loan_limit")}: <strong style={{ color: theme.colors.primary }}>₹{loanLimit}</strong>
          </p>
          <p style={{ color: theme.colors.textSecondary, marginBottom: "1rem", fontSize: "0.9rem" }}>
            Interest Rate: <strong style={{ color: "red" }}>12% p.a.</strong> (Simple Interest)
          </p>

          <div style={{ background: theme.colors.background, padding: "16px", borderRadius: "12px", marginBottom: "20px" }}>
            <p style={{ fontSize: "0.875rem" }}>{t(language, "current_balance")}</p>
            <h2 style={{ marginBottom: 0 }}>₹{user?.balance || 0}</h2>
          </div>

          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder={t(language, "enter_amount")}
            style={{ ...commonStyles.input, marginBottom: "16px" }}
            max={loanLimit}
            disabled={loading}
          />
          <button
            onClick={handleApplyLoan}
            disabled={loading}
            style={{ ...commonStyles.buttonPrimary, width: "100%" }}
          >
            {loading ? t(language, "processing") : t(language, "apply_loan")}
          </button>
        </div>
      )}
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
  loanCard: {
    background: "#fef3c7",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  balanceCard: {
    background: "#f4f6fb",
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
    textAlign: "center",
  },
  applySection: {
    marginTop: 20,
  },
  repaySection: {
    marginTop: 20,
    paddingTop: 20,
    borderTop: "1px solid #ddd",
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
  applyButton: {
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
  repayButton: {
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
