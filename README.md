# Rural NeoBank

A digital-only neo-bank designed for rural populations, featuring a lightweight mobile UI, voice assistance (English & Telugu), micro-savings, micro-loans, and gamified financial literacy.

## Features

-   **Voice-First UI**: Navigate and transact using voice commands in English and Telugu.
-   **Micro-Savings**: Save small amounts easily with a 6% interest rate.
-   **Micro-Loans**: Access small-ticket loans (up to ₹2000 initially) with a dynamic risk model.
-   **Financial Literacy Quiz**: Earn real money rewards by learning about finance.
-   **Simple KYC**: Low-friction onboarding with minimal documentation.
-   **Lightweight**: No heavy frameworks, optimized for low bandwidth.

## Prerequisites

-   **Node.js** (v14 or higher)
-   **Python** (v3.8 or higher)

## Setup Instructions

### 1. Backend Setup (FastAPI)

Open a terminal and run:

```bash
cd backend
# Create a virtual environment (optional but recommended)
python -m venv venv
# Activate virtual environment
# On Windows: venv\Scripts\activate
# On Mac/Linux: source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Initialize the database (Creates rural_neobank.db)
python init_db.py

# Run the server
uvicorn main:app --reload
```

The backend will start at `http://127.0.0.1:8000`.

### 2. Frontend Setup (React + Vite)

Open a **new** terminal window and run:

```bash
cd frontend
# Install dependencies
npm install

# Run the development server
npm run dev
```

The frontend will start at `http://localhost:5173`.

## Usage Guide

1.  **Register**: Create an account with a Name and Phone Number.
2.  **KYC**: Submit the simple KYC form (just enter any 4 digits for Aadhaar).
3.  **Deposit**: Add some money to your balance.
4.  **Micro-Savings**: Move money to savings to see the 6% interest tag.
5.  **Micro-Loans**: Apply for a loan. Note: You can borrow up to 3x your balance (min ₹2000).
6.  **Quiz**: Go to "Learn & Earn" -> "Start Quiz" to earn rewards.
7.  **Voice**: Click the microphone icon and try commands like:
    -   "Check Balance" / "బ్యాలెన్స్ ఎంత"
    -   "Open Savings" / "సేవింగ్స్"
    -   "Logout" / "లాగ్ అవుట్"

## Troubleshooting

-   **Voice not working?** Ensure you are using Google Chrome, as it has the best support for the Web Speech API.
-   **Backend error?** Make sure the `uvicorn` server is running in the background.
