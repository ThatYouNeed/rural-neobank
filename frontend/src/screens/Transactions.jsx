import { useState, useEffect } from "react";
import { t } from "../utils/translations";
import { theme, commonStyles } from "../utils/theme";

const API = "http://127.0.0.1:8000";

const transactionLabels = {
  en: {
    deposit: "Deposit",
    withdraw: "Withdrawal",
    savings_add: "Added to Savings",
    savings_withdraw: "Withdrawn from Savings",
    loan_credit: "Loan Disbursed",
    loan_repayment: "Loan Repayment",
    quiz_reward: "Quiz Reward",
  },
  te: {
    deposit: "డిపాజిట్",
    withdraw: "విత్‌డ్రా",
    savings_add: "సేవింగ్స్‌లో జమ",
    savings_withdraw: "సేవింగ్స్ నుండి తీసుకున్నారు",
    loan_credit: "ఋణం జమైంది",
    loan_repayment: "ఋణం చెల్లింపు",
    quiz_reward: "క్విజ్ బహుమతి",
  },
};

export default function Transactions({ language, userId, onBack }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState("all");

  useEffect(() => {
    fetchTransactions();
  }, [filterType]);

  async function fetchTransactions() {
    try {
      setLoading(true);
      let url = `${API}/transactions/${userId}`;
      const params = new URLSearchParams();
      if (filterType !== "all") params.append("type", filterType);

      // If we had start/end date inputs we would append them here
      // if (startDate) params.append("start_date", startDate);

      if ([...params].length > 0) url += `?${params.toString()}`;

      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setTransactions(data);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
    } finally {
      setLoading(false);
    }
  }

  function getTransactionLabel(type) {
    return t(language, `txn_${type}`) || type.replace("_", " ");
  }

  function getTransactionColor(type) {
    if (type === "deposit" || type === "savings_add" || type === "loan_credit" || type === "quiz_reward") {
      return "#22c55e";
    }
    return "#ef4444";
  }

  return (
    <div className="container">
      <button onClick={onBack} style={{ ...commonStyles.button, marginBottom: "20px" }}>
        {t(language, "back")}
      </button>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h1>{t(language, "recent_txn")}</h1>
      </div>

      {/* Filter Section */}
      <div className="card" style={{ padding: "16px", marginBottom: "20px" }}>
        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>{t(language, "filter_by_type")}</label>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          style={commonStyles.input}
        >
          <option value="all">{t(language, "filter_all")}</option>
          <option value="deposit">{t(language, "filter_deposit")}</option>
          <option value="withdraw">{t(language, "filter_withdraw")}</option>
          <option value="savings_add">{t(language, "filter_savings_add")}</option>
          <option value="savings_withdraw">{t(language, "filter_savings_withdraw")}</option>
          <option value="loan_credit">{t(language, "filter_loan_credit")}</option>
          <option value="loan_repayment">{t(language, "filter_loan_repayment")}</option>
          <option value="quiz_reward">{t(language, "filter_quiz_reward")}</option>
        </select>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px" }}>{t(language, "loading")}</div>
      ) : transactions.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px", color: theme.colors.textSecondary }}>
          <p>{t(language, "no_transactions")}</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {transactions.map((txn, index) => (
            <div key={index} className="card" style={{ marginBottom: 0, padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <p style={{ fontWeight: "600", marginBottom: "4px" }}>
                  {getTransactionLabel(txn.type)}
                </p>
                <p style={{ fontSize: "0.875rem", color: theme.colors.textSecondary }}>
                  {/* Date would go here if available */}
                  Transaction ID: #{index + 1000}
                </p>
              </div>
              <div
                style={{
                  fontSize: "1.125rem",
                  fontWeight: "bold",
                  color: getTransactionColor(txn.type),
                }}
              >
                {txn.type === "deposit" ||
                  txn.type === "savings_add" ||
                  txn.type === "loan_credit" ||
                  txn.type === "quiz_reward"
                  ? "+"
                  : "-"}
                ₹{txn.amount}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: 24,
    maxWidth: 600,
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
  loading: {
    textAlign: "center",
    padding: 40,
  },
  empty: {
    textAlign: "center",
    padding: 40,
    color: "#666",
  },
  transactionsList: {
    marginTop: 20,
  },
  transactionItem: {
    background: "white",
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
    border: "1px solid #e5e7eb",
  },
  transactionInfo: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  transactionType: {
    margin: 0,
    fontSize: 16,
    fontWeight: "500",
  },
  transactionAmount: {
    margin: 0,
    fontSize: 18,
    fontWeight: "bold",
  },
};
