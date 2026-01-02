import { translations } from "../utils/translations";
import { theme, commonStyles } from "../utils/theme";

export default function Dashboard({
  language,
  user,
  onNavigate,
  onLogout,
}) {
  const t = translations[language];

  return (
    <div className="container">
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "2rem"
      }}>
        <div>
          <p style={{ color: theme.colors.primary, fontWeight: "bold", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px" }}>Rural NeoBank</p>
          <h1 style={{ marginTop: "4px", fontSize: "1.75rem" }}>{t.welcome}, {user.name}</h1>
          <p style={{
            color: user.kyc_completed ? theme.colors.secondary : theme.colors.accent,
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}>
            {user.kyc_completed ? (
              <>
                <span style={{ fontSize: "1.2em" }}>✓</span> Verified Account
              </>
            ) : (
              <>
                <span style={{ fontSize: "1.2em" }}>⏳</span> KYC Verification Pending
              </>
            )}
          </p>
        </div>
        <button
          onClick={onLogout}
          style={{ ...commonStyles.button, background: theme.colors.surface, color: theme.colors.danger, border: `1px solid ${theme.colors.danger}` }}
        >
          {t.logout}
        </button>
      </header>

      {/* Account Balance Card */}
      <section className="card" style={{ background: theme.gradients.primary, color: "white" }}>
        <h2 style={{ color: "white", opacity: 0.9, fontSize: "1rem" }}>{t.balance}</h2>
        <div style={{ fontSize: "2.5rem", fontWeight: "bold", margin: "10px 0" }}>
          ₹{user.balance.toLocaleString("en-IN")}
        </div>
        <div style={{ display: "flex", gap: "20px", marginTop: "1rem" }}>
          <div>
            <div style={{ opacity: 0.8, fontSize: "0.875rem" }}>{t.savings}</div>
            <div style={{ fontWeight: "600" }}>₹{user.savings.toLocaleString("en-IN")}</div>
          </div>
        </div>
      </section>

      {/* Quick Actions Grid */}
      <section>
        <h3 style={{ marginBottom: "1rem" }}>{t.quick_actions}</h3>
        <div className="grid-buttons">
          <button
            onClick={() => onNavigate("deposit")}
            style={commonStyles.buttonPrimary}
          >
            {t.deposit}
          </button>
          <button
            onClick={() => onNavigate("withdraw")}
            style={{ ...commonStyles.buttonPrimary, background: theme.colors.accent }}
          >
            {t.withdraw}
          </button>
          <button
            onClick={() => onNavigate("transactions")}
            style={{ ...commonStyles.buttonPrimary, background: theme.colors.textSecondary }}
          >
            {t.dashboard_view_txn}
          </button>
          <button
            onClick={() => onNavigate("loans")}
            style={{ ...commonStyles.buttonPrimary, background: theme.colors.royal }}
          >
            {t.loans_menu}
          </button>
          <button
            onClick={() => onNavigate("savings")}
            style={{ ...commonStyles.buttonPrimary, background: theme.colors.secondary }}
          >
            {t.savings}
          </button>
          <button
            onClick={() => onNavigate("quiz")}
            style={{ ...commonStyles.buttonPrimary, background: theme.colors.indigo }}
          >
            {t.learn_earn}
          </button>
        </div>
      </section>

      {/* Recent Transactions Preview (limit 3) */}
      <section style={{ marginTop: "2rem" }}>
        <h3>Recent Activity</h3>
        {user.recent_transactions && user.recent_transactions.length > 0 ? (
          <div className="card" style={{ padding: "0" }}>
            {user.recent_transactions.slice(0, 3).map((tx, idx) => (
              <div key={idx} style={{
                padding: "16px",
                borderBottom: idx < 2 ? `1px solid ${theme.colors.border}` : "none",
                display: "flex",
                justifyContent: "space-between"
              }}>
                <span style={{ textTransform: "capitalize" }}>
                  {t[`txn_${tx.type}`] || tx.type.replace("_", " ")}
                </span>
                <span style={{ fontWeight: "bold", color: tx.type === "deposit" ? theme.colors.secondary : theme.colors.text }}>
                  {tx.type === "withdraw" ? "-" : "+"}₹{tx.amount}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: theme.colors.textSecondary }}>No recent transactions</p>
        )}
      </section>

    </div>
  );
}


