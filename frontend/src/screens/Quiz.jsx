import { useState, useEffect } from "react";
import { t } from "../utils/translations";

const API = "http://127.0.0.1:8000";

const questionsData = {
  en: [
    {
      question: "What is the benefit of saving money regularly?",
      options: ["Emergency fund", "No benefit", "Waste of time", "Lose money"],
      correct: 0,
      reward: 10,
      explanation: "Saving regularly builds an emergency fund to help you during unexpected needs."
    },
    {
      question: "What is a micro-loan?",
      options: ["Large loan", "Small loan for urgent needs", "Free money", "Bank gift"],
      correct: 1,
      reward: 15,
      explanation: "Micro-loans are small amounts meant for short-term, urgent financial needs."
    },
    {
      question: "Why should you repay loans on time?",
      options: ["No reason", "Build credit score", "Avoid penalties", "Both B and C"],
      correct: 3,
      reward: 20,
      explanation: "Timely repayment helps avoid penalties and builds a good credit score for future loans."
    },
    {
      question: "What is compound interest?",
      options: ["Interest on interest", "Simple interest", "No interest", "Bank fee"],
      correct: 0,
      reward: 25,
      explanation: "Compound interest means you earn interest on both your principal and the interest accumulated."
    },
    {
      question: "What should you do before taking a loan?",
      options: ["Take immediately", "Check if you can repay", "Ignore terms", "Borrow more"],
      correct: 1,
      reward: 15,
      explanation: "Always check your repayment capacity before borrowing to avoid debt traps."
    },
  ],
  te: [
    {
      question: "నిరంతరం డబ్బు ఆదా చేయడం యొక్క ప్రయోజనం ఏమిటి?",
      options: ["అత్యవసర నిధి", "ప్రయోజనం లేదు", "సమయం వృథా", "డబ్బు కోల్పోవడం"],
      correct: 0,
      reward: 10,
      explanation: "నిరంతరం ఆదా చేయడం వలన అత్యవసర సమయాల్లో మీకు ఉపయోగపడే నిధి సమకూరుతుంది."
    },
    {
      question: "మైక్రో-లోన్ అంటే ఏమిటి?",
      options: ["పెద్ద రుణం", "అత్యవసర అవసరాలకు చిన్న రుణం", "ఉచిత డబ్బు", "బ్యాంక్ బహుమతి"],
      correct: 1,
      reward: 15,
      explanation: "మైక్రో-లోన్లు అనేవి అత్యవసర చిన్న ఆర్థిక అవసరాల కోసం ఇచ్చే చిన్న మొత్తాలు."
    },
    {
      question: "మీరు రుణాలను సమయానికి తిరిగి చెల్లించాలి ఎందుకు?",
      options: ["కారణం లేదు", "క్రెడిట్ స్కోర్ నిర్మించడం", "పెనాల్టీలను నివారించడం", "B మరియు C రెండూ"],
      correct: 3,
      reward: 20,
      explanation: "సమయానికి చెల్లించడం వల్ల పెనాల్టీలు ఉండవు మరియు మీ క్రెడిట్ స్కోర్ పెరుగుతుంది."
    },
    {
      question: "చక్రవడ్డీ అంటే ఏమిటి?",
      options: ["వడ్డీ మీద వడ్డీ", "సాధారణ వడ్డీ", "వడ్డీ లేదు", "బ్యాంక్ ఫీజు"],
      correct: 0,
      reward: 25,
      explanation: "చక్రవడ్డీ అంటే మీ అసలు మరియు జమ అయిన వడ్డీ రెండింటిపై వడ్డీ లభించడం."
    },
    {
      question: "రుణం తీసుకునే ముందు మీరు ఏం చేయాలి?",
      options: ["వెంటనే తీసుకోండి", "తిరిగి చెల్లించగలరో లేదో చూసుకోండి", "నిబంధనలను విస్మరించండి", "ఎక్కువ అప్పు చేయండి"],
      correct: 1,
      reward: 15,
      explanation: "అప్పుల ఊబిలో ఇరుక్కుపోకుండా ఉండటానికి, రుణం తీసుకునే ముందు మీ చెల్లింపు సామర్థ్యాన్ని తనిఖీ చేసుకోండి."
    },
  ],
};

const articles = {
  en: [
    {
      title: "Micro-loans: When and how to use them",
      body: "Micro-loans are small-ticket loans for urgent needs. Borrow only what you can repay, and prioritize essentials like seeds, repairs, or medical needs.",
    },
    {
      title: "Building a safety net with micro-savings",
      body: "Start with small, regular deposits. An emergency fund helps avoid debt for minor shocks and improves your creditworthiness.",
    },
    {
      title: "Repayment discipline builds your credit score",
      body: "Pay on time to avoid penalties. Timely repayment boosts your credit score and unlocks higher loan limits in the future.",
    },
  ],
  te: [
    {
      title: "మైక్రో-లోన్లు: ఎప్పుడు ఎలా వాడాలి",
      body: "మైక్రో-లోన్లు అత్యవసర అవసరాల కోసం చిన్న రుణాలు. మీరు తిరిగి చెల్లించగలిగేంత మాత్రమే తీసుకోండి; విత్తనాలు, మరమ్మత్తులు, ఆరోగ్య ఖర్చులు వంటి అవసరాలకు ప్రాధాన్యం ఇవ్వండి.",
    },
    {
      title: "మైక్రో-సేవింగ్స్ తో భద్రతా నెట్",
      body: "చిన్న మొత్తాలను క్రమం తప్పకుండా దాచండి. అత్యవసర నిధి చిన్న షాక్‌లకు ఋణం తీసుకోకుండా సహాయం చేస్తుంది మరియు మీ క్రెడిట్ మెరుగుపడుతుంది.",
    },
    {
      title: "సమయానికి చెల్లింపు = మంచి క్రెడిట్ స్కోర్",
      body: "పెనాల్టీలను నివారించడానికి సమయానికి చెల్లించండి. నియమిత చెల్లింపులు మీ క్రెడిట్ స్కోర్‌ను పెంచి భవిష్యత్తులో ఎక్కువ పరిమితి రుణాలను పొందడంలో సహాయపడతాయి.",
    },
  ],
};

export default function Quiz({ language, userId, user, onSuccess, onBack }) {
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [totalReward, setTotalReward] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState("learn"); // "learn" | "quiz"

  const langArticles = articles[language] || articles.en;

  // Shuffle questions when switching to quiz view
  useEffect(() => {
    if (view === "quiz" && !completed && activeQuestions.length === 0) {
      const allQs = questionsData[language] || questionsData.en;
      // Simple shuffle
      const shuffled = [...allQs].sort(() => 0.5 - Math.random());
      setActiveQuestions(shuffled);
      setCurrentQuestionIndex(0);
      setTotalReward(0);
      setScore(0);
    }
  }, [view, language, completed]);

  const currentQuestion = activeQuestions[currentQuestionIndex];

  async function handleAnswer(optionIndex) {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(optionIndex);
    const isCorrect = optionIndex === currentQuestion.correct;
    setShowExplanation(true); // Always show explanation after answer

    if (isCorrect) {
      setScore((prev) => prev + currentQuestion.reward);
      setTotalReward((prev) => prev + currentQuestion.reward);
    }
  }

  function handleNext() {
    setShowExplanation(false);
    setSelectedAnswer(null);

    if (currentQuestionIndex < activeQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
      if (totalReward > 0) {
        claimReward(totalReward);
      }
    }
  }

  async function claimReward(amount) {
    if (!amount || amount <= 0) return;
    setLoading(true);
    try {
      const res = await fetch(`${API}/rewards/quiz/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId, amount: amount }),
      });

      if (res.ok) {
        // Just log success, UI handles the "Success" screen
        console.log("Reward claimed");
      }
    } catch (error) {
      console.error("Error claiming reward:", error);
    } finally {
      setLoading(false);
    }
  }

  function resetQuiz() {
    setActiveQuestions([]); // Will trigger effect to reshuffle
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setTotalReward(0);
    setCompleted(false);
    setView("quiz");
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={onBack} style={styles.backButton}>
          {t(language, "back")}
        </button>
        <div style={styles.tabs}>
          <button
            style={{ ...styles.tab, ...(view === "learn" ? styles.tabActive : {}) }}
            onClick={() => setView("learn")}
          >
            {t(language, "learn_tab")}
          </button>
          <button
            style={{ ...styles.tab, ...(view === "quiz" ? styles.tabActive : {}) }}
            onClick={() => setView("quiz")}
          >
            {t(language, "quiz_tab")}
          </button>
        </div>
      </div>

      {view === "learn" && (
        <div>
          <h1>{t(language, "articles_about_loans")}</h1>
          <div style={styles.articlesGrid}>
            {langArticles.map((article, idx) => (
              <div key={idx} style={styles.articleCard}>
                <h3>{article.title}</h3>
                <p>{article.body}</p>
              </div>
            ))}
          </div>
          <button style={styles.startQuiz} onClick={() => setView("quiz")}>
            {t(language, "start_quiz")}
          </button>
        </div>
      )}

      {view === "quiz" && !completed && currentQuestion && (
        <div>
          <h1>{t(language, "quiz_title")}</h1>

          <div style={styles.progressRow}>
            <div style={styles.progress}>
              {t(language, "question")} {currentQuestionIndex + 1} / {activeQuestions.length}
            </div>
            <div style={styles.scoreCard}>
              <p>{t(language, "earned_total")}: ₹{totalReward}</p>
            </div>
          </div>

          <div style={styles.questionCard}>
            <h2>{currentQuestion.question}</h2>
            <div style={styles.options}>
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  style={{
                    ...styles.optionButton,
                    background:
                      selectedAnswer === index
                        ? index === currentQuestion.correct
                          ? "#22c55e"
                          : "#ef4444"
                        : selectedAnswer !== null && index === currentQuestion.correct
                          ? "#22c55e"
                          : "white",
                    color:
                      selectedAnswer === index || (selectedAnswer !== null && index === currentQuestion.correct)
                        ? "white"
                        : "#000",
                  }}
                >
                  {option}
                </button>
              ))}
            </div>

            {/* Explanation Section */}
            {showExplanation && (
              <div style={styles.explanationBox}>
                <p style={{ fontWeight: "bold", color: selectedAnswer === currentQuestion.correct ? "green" : "red" }}>
                  {selectedAnswer === currentQuestion.correct ? "Correct!" : t(language, "explanation_wrong")}
                </p>
                <p>{currentQuestion.explanation}</p>
                <button onClick={handleNext} style={styles.nextButton}>
                  {currentQuestionIndex < activeQuestions.length - 1 ? "Next Question →" : t(language, "finish_quiz")}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {view === "quiz" && completed && (
        <div style={styles.completedCard}>
          {totalReward > 0 ? (
            <>
              <h1 style={{ color: "#22c55e" }}>{t(language, "quiz_congrats")} ₹{totalReward}!</h1>
              <p style={{ fontSize: "1.1rem", margin: "10px 0" }}>{t(language, "reward_added")}</p>
              <div style={{ fontSize: "3rem", margin: "20px 0" }}>🎉</div>
            </>
          ) : (
            <>
              <h1 style={{ color: "#f59e0b" }}>{t(language, "quiz_completed")}</h1>
              <p style={{ fontSize: "1.1rem", margin: "10px 0" }}>{t(language, "quiz_better_luck")}</p>
              <div style={{ fontSize: "3rem", margin: "20px 0" }}>📚</div>
            </>
          )}

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button onClick={resetQuiz} style={styles.restartButton}>
              {t(language, "try_again")}
            </button>
            <button onClick={onBack} style={styles.finishButton}>
              {t(language, "back")}
            </button>
          </div>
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
    background: "linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)",
    borderRadius: 18,
    boxShadow: "0 12px 32px rgba(0,0,0,0.05)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backButton: {
    padding: "8px 16px",
    marginBottom: 20,
    border: "1px solid #ddd",
    borderRadius: 8,
    background: "white",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
  },
  tabs: {
    display: "flex",
    gap: 8,
  },
  tab: {
    padding: "10px 16px",
    borderRadius: 12,
    border: "1px solid #e2e8f0",
    background: "white",
    cursor: "pointer",
    fontWeight: 600,
    color: "#64748b",
  },
  tabActive: {
    background: "#312e81",
    color: "white",
    borderColor: "#312e81",
  },
  progress: {
    textAlign: "center",
    marginBottom: 16,
    color: "#666",
  },
  progressRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginTop: 12,
  },
  scoreCard: {
    background: "#fef3c7",
    padding: "10px 14px",
    borderRadius: 10,
    textAlign: "center",
    minWidth: 140,
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },
  questionCard: {
    background: "white",
    padding: 24,
    borderRadius: 12,
    marginTop: 18,
    boxShadow: "0 10px 24px rgba(0,0,0,0.06)",
  },
  options: {
    marginTop: 20,
  },
  optionButton: {
    width: "100%",
    padding: 16,
    marginBottom: 12,
    border: "2px solid #ddd",
    borderRadius: 10,
    fontSize: 16,
    cursor: "pointer",
    textAlign: "left",
    transition: "all 0.2s ease",
  },
  explanationBox: {
    marginTop: 20,
    padding: 16,
    background: "#f1f5f9",
    borderRadius: 10,
    borderLeft: "4px solid #3b82f6",
  },
  nextButton: {
    marginTop: 12,
    padding: "10px 20px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: "bold",
    float: "right",
  },
  articlesGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: 12,
    marginTop: 16,
  },
  articleCard: {
    background: "white",
    padding: 16,
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    boxShadow: "0 6px 16px rgba(0,0,0,0.05)",
  },
  startQuiz: {
    marginTop: 16,
    padding: 14,
    width: "100%",
    background: "#312e81",
    color: "white",
    borderRadius: 12,
    border: "none",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 10px 24px rgba(49,46,129,0.25)",
  },
  completedCard: {
    background: "white",
    padding: 32,
    borderRadius: 16,
    textAlign: "center",
    marginTop: 28,
    boxShadow: "0 12px 28px rgba(0,0,0,0.08)",
  },
  restartButton: {
    padding: "14px 24px",
    marginTop: 10,
    background: "#22c55e",
    borderRadius: 10,
    border: "none",
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    cursor: "pointer",
  },
  finishButton: {
    padding: "14px 24px",
    marginTop: 10,
    background: "#64748b",
    borderRadius: 10,
    border: "none",
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    cursor: "pointer",
  },
};
