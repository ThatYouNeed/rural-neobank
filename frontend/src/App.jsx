import { useState, useEffect, useCallback } from "react";
import LanguageSelection from "./screens/LanguageSelection";
import Login from "./screens/Login";
import Register from "./screens/Register";
import KYC from "./screens/KYC";
import Dashboard from "./screens/Dashboard";
import Deposit from "./screens/Deposit";
import Withdraw from "./screens/Withdraw";
import Savings from "./screens/Savings";
import Loans from "./screens/Loans";
import Quiz from "./screens/Quiz";
import Transactions from "./screens/Transactions";
import VoiceAssistant from "./components/VoiceAssistant";

const API = "http://127.0.0.1:8000";

export default function App() {
  const [screen, setScreen] = useState("language");
  const [language, setLanguage] = useState("en");
  const [userId, setUserId] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load user session on mount
  useEffect(() => {
    const savedUserId = localStorage.getItem("userId");
    const savedLanguage = localStorage.getItem("language");
    if (savedUserId) {
      setUserId(parseInt(savedUserId));
      setLanguage(savedLanguage || "en");
      setScreen("dashboard");
      fetchUserData(parseInt(savedUserId));
    }
  }, []);

  // Fetch user data
  async function fetchUserData(id) {
    try {
      setLoading(true);
      const res = await fetch(`${API}/dashboard/${id}`);
      if (res.ok) {
        const data = await res.json();
        setUser({
          id: data.user.id,
          name: data.user.name || data.user.full_name,
          language: data.user.language,
          kyc_completed: data.user.kyc_completed,
          balance: data.account.balance,
          savings: data.account.savings_total || 0,
          recent_transactions: data.recent_transactions || [],
        });
      } else {
        if (res.status === 404) {
          setUserId(null);
          setUser(null);
          localStorage.removeItem("userId");
          setScreen("language");
        }
      }
    } catch (error) {
      console.error("Error fetching user:", error);
    } finally {
      setLoading(false);
    }
  }

  // Language selection handler
  function handleLanguageSelect(lang) {
    setLanguage(lang);
    localStorage.setItem("language", lang);
    setScreen("login");
  }

  // Login success handler
  async function handleLoginSuccess(id) {
    setUserId(id);
    localStorage.setItem("userId", id.toString());
    await fetchUserData(id);
    setScreen("dashboard");
  }

  // Registration handler
  async function handleRegistered(id) {
    setUserId(id);
    localStorage.setItem("userId", id.toString());
    await fetchUserData(id);
    setScreen("kyc");
  }

  // KYC completion handler
  async function handleKYCComplete() {
    await fetchUserData(userId);
    setScreen("dashboard");
  }

  // Navigation handler
  async function handleNavigate(screenName) {
    if (userId) {
      await fetchUserData(userId);
    }
    setScreen(screenName);
  }

  // Logout handler
  function handleLogout() {
    setUserId(null);
    setUser(null);
    localStorage.removeItem("userId");
    setScreen("language");
  }

  // Update user after API operations
  async function refreshUser() {
    if (userId) {
      await fetchUserData(userId);
    }
  }

  // Voice command handler
  const handleVoiceCommand = useCallback((command) => {
    const cmd = command.toLowerCase();

    // English Checks
    if (cmd.includes("dashboard") || cmd.includes("home")) {
      handleNavigate("dashboard");
    } else if (cmd.includes("deposit")) {
      handleNavigate("deposit");
    } else if (cmd.includes("withdraw")) {
      handleNavigate("withdraw");
    } else if (cmd.includes("savings")) {
      handleNavigate("savings");
    } else if (cmd.includes("loan")) {
      handleNavigate("loans");
    } else if (cmd.includes("quiz") || cmd.includes("learn")) {
      handleNavigate("quiz");
    } else if (cmd.includes("transaction")) {
      handleNavigate("transactions");
    } else if (cmd.includes("back") || cmd.includes("go back")) {
      handleNavigate("dashboard"); // Default to dashboard for 'back'
    } else if (cmd.includes("logout") || cmd.includes("sign out")) {
      handleLogout();
    }

    // Telugu Checks
    else if (language === "te") {
      if (cmd.includes("డిపాజిట్") || cmd.includes("జమ")) { // Deposit / Jama
        handleNavigate("deposit");
      } else if (cmd.includes("విత్‌డ్రా") || cmd.includes("విత్ డ్రా") || cmd.includes("డబ్బులు కావాలి")) { // Withdraw
        handleNavigate("withdraw");
      } else if (cmd.includes("సేవింగ్స్") || cmd.includes("పొదుపు") || cmd.includes("దాచు")) { // Savings / Podupu / Dachu
        handleNavigate("savings");
      } else if (cmd.includes("ఋణాలు") || cmd.includes("అప్పు") || cmd.includes("లోన్")) { // Loans / Appu / Loan
        handleNavigate("loans");
      } else if (cmd.includes("క్విజ్") || cmd.includes("నేర్చుకోండి") || cmd.includes("ప్రశ్న")) { // Quiz / Learn / Question
        handleNavigate("quiz");
      } else if (cmd.includes("లావాదేవీలు") || cmd.includes("స్టేట్‌మెంట్") || cmd.includes("హిస్టరీ")) { // Transactions / Statement / History
        handleNavigate("transactions");
      } else if (cmd.includes("హోమ్") || cmd.includes("నీయొ బ్యాంక్") || cmd.includes("మొదటి పేజీ")) { // Home
        handleNavigate("dashboard");
      } else if (cmd.includes("వెనక్కి") || cmd.includes("బ్యాక్") || cmd.includes("వెనుకకు")) { // Back
        handleNavigate("dashboard");
      } else if (cmd.includes("లాగ్ అవుట్") || cmd.includes("బయటకు")) { // Logout
        handleLogout();
      }
    } else {
      // English additional checks if needed, but handled above? 
      // Wait, English block was lines 124-139. I should add logout there too.
    }
  }, [language, userId]); // userId needed for fetchUserData inside handleNavigate? handleNavigate uses state userId?
  // Wait, handleNavigate uses `userId` state variable which is in closure.
  // So we need `userId` dependency.
  // And `fetchUserData`... which is also in-component function.
  // Ideally `handleNavigate` should be useCallback too, but simpler to just include deps here.


  // Screen routing
  if (screen === "language") {
    return <LanguageSelection onSelect={handleLanguageSelect} />;
  }

  if (screen === "login") {
    return (
      <>
        <VoiceAssistant language={language} onCommand={handleVoiceCommand} />
        <Login
          language={language}
          onLoginSuccess={handleLoginSuccess}
          onRegister={() => setScreen("register")}
          onBack={() => setScreen("language")}
        />
      </>
    );
  }

  if (screen === "register") {
    return (
      <>
        <VoiceAssistant language={language} onCommand={handleVoiceCommand} />
        <Register
          language={language}
          onRegistered={handleRegistered}
          onBack={() => setScreen("login")}
        />
      </>
    );
  }

  if (screen === "kyc") {
    return (
      <>
        <VoiceAssistant language={language} onCommand={handleVoiceCommand} />
        <KYC language={language} userId={userId} onComplete={handleKYCComplete} />
      </>
    );
  }

  if (!user || loading) {
    return <div style={{ padding: 30, textAlign: "center" }}>Loading...</div>;
  }

  return (
    <>
      <VoiceAssistant language={language} onCommand={handleVoiceCommand} />

      {screen === "dashboard" && (
        <Dashboard
          language={language}
          user={user}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
      )}

      {screen === "deposit" && (
        <Deposit
          language={language}
          userId={userId}
          user={user}
          onSuccess={refreshUser}
          onBack={() => handleNavigate("dashboard")}
        />
      )}

      {screen === "withdraw" && (
        <Withdraw
          language={language}
          userId={userId}
          user={user}
          onSuccess={refreshUser}
          onBack={() => handleNavigate("dashboard")}
        />
      )}

      {screen === "savings" && (
        <Savings
          language={language}
          userId={userId}
          user={user}
          onSuccess={refreshUser}
          onBack={() => handleNavigate("dashboard")}
        />
      )}

      {screen === "loans" && (
        <Loans
          language={language}
          userId={userId}
          user={user}
          onSuccess={refreshUser}
          onBack={() => handleNavigate("dashboard")}
        />
      )}

      {screen === "quiz" && (
        <Quiz
          language={language}
          userId={userId}
          user={user}
          onSuccess={refreshUser}
          onBack={() => handleNavigate("dashboard")}
        />
      )}

      {screen === "transactions" && (
        <Transactions
          language={language}
          userId={userId}
          onBack={() => handleNavigate("dashboard")}
        />
      )}
    </>
  );
}