# Loan EMI Calculator

A responsive loan EMI calculator built with **React + Vite** on the frontend and **Python FastAPI** on the backend.

## Features
- Loan amount, annual interest rate and tenure inputs
- Input validation (amount > 0, rate 0–100%, tenure 1–50 years)
- Monthly EMI, total interest and total repayment
- Handles zero-interest loans
- Responsive layout for mobile and desktop
- FastAPI endpoint with automatically generated Swagger docs

## Requirements
- Python 3.10+
- Node.js 18+

## Run the project

### 1. Start the FastAPI backend
```bash
cd backend
python -m venv .venv
# Windows
.venv\\Scripts\\activate
# macOS/Linux
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```
Backend: http://127.0.0.1:8000  
API documentation: http://127.0.0.1:8000/docs

### 2. Start the React frontend (open a second terminal)
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally http://localhost:5173).

## API
`POST /api/calculate-emi`

Example request:
```json
{
  "amount": 500000,
  "annual_interest_rate": 10,
  "tenure_months": 60
}
```

## EMI formula
For monthly interest rate `r`, principal `P` and number of monthly instalments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

If the interest rate is zero, `EMI = P / n`.

## Note
The calculator provides an estimate only. Actual loan terms may differ by lender.
