# 💰 Loan EMI Calculator

A responsive and user-friendly Loan EMI Calculator built using **React.js, Vite, Python, and FastAPI**. This application calculates monthly EMI, total interest payable, and total repayment based on the loan amount, annual interest rate, and loan tenure.

## 🚀 Live Project Links

| Resource | Link |
|---|---|
| **Live Application** | [Open EMI Calculator](https://rahullmaurya.github.io/EMI-calculator/) |
| **GitHub Repository** | [View Source Code](https://github.com/rahullmaurya/EMI-calculator) |
| **Backend API** | [FastAPI Server](https://emi-calculator-o6bn.onrender.com) |
| **API Documentation** | [Swagger UI](https://emi-calculator-o6bn.onrender.com/docs) |

## ✨ Features

- Calculate monthly loan EMI.
- Calculate total interest payable.
- Calculate total repayment amount.
- Supports different loan amounts and interest rates.
- Loan tenure input in months.
- Handles zero-interest loans.
- Input validation for accurate calculations.
- Responsive design for desktop and mobile devices.
- REST API integration using FastAPI.
- Interactive API documentation with Swagger UI.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| Python | Backend logic |
| FastAPI | REST API development |
| Pydantic | Request validation |
| Decimal | Financial calculations |
| Git & GitHub | Version control |
| GitHub Pages | Frontend hosting |
| Render | Backend hosting |

## 📂 Project Structure

```text
EMI-calculator/
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── .gitignore
└── README.md
```

## ⚙️ Run Locally

### Prerequisites

- Python 3.10+
- Node.js 18+
- npm

### 1. Clone the Repository

```bash
git clone https://github.com/rahullmaurya/EMI-calculator.git
cd EMI-calculator
```

### 2. Setup Backend

```bash
cd backend
python -m venv .venv
```

**Windows:**

```bash
.venv\Scripts\activate
```

**macOS/Linux:**

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

Backend URL: `http://127.0.0.1:8000`

API Documentation: `http://127.0.0.1:8000/docs`

### 3. Setup Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the development URL:

`http://localhost:5173`

## 🔗 API Documentation

**Endpoint:** `POST /api/calculate-emi`

### Example Request

```json
{
  "amount": 500000,
  "annual_interest_rate": 10,
  "tenure_months": 60
}
```

### Example Response

```json
{
  "monthly_emi": 10623.52,
  "total_interest": 137411.34,
  "total_payment": 637411.34,
  "principal": 500000,
  "tenure_months": 60
}
```

## 📐 EMI Calculation Formula

The application uses the standard EMI formula:

\[
EMI = \frac{P \times r \times (1+r)^n}{(1+r)^n-1}
\]

Where:

- `P` = Principal loan amount
- `r` = Monthly interest rate
- `n` = Total number of monthly installments

For zero-interest loans:

\[
EMI = \frac{P}{n}
\]

## 🌐 Deployment Architecture

- **Frontend:** Deployed on GitHub Pages.
- **Backend:** Deployed on Render.
- **API Communication:** React frontend communicates with the FastAPI backend using HTTP POST requests.
- **CI/CD:** GitHub Actions automates frontend build and deployment.

## 👨‍💻 Author

**Rahul Kumar Mourya**

- GitHub: [@rahullmaurya](https://github.com/rahullmaurya)
- Portfolio: [rkmourya.live](https://rkmourya.live)

---

⭐ If you find this project useful, consider giving this repository a star!
