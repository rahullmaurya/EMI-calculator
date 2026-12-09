from decimal import Decimal, InvalidOperation
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Loan EMI Calculator API",)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://rahullmaurya.github.io"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class LoanInput(BaseModel):
    amount: Decimal = Field(gt=0, le=Decimal("1000000000"))
    annual_interest_rate: Decimal = Field(ge=0, le=Decimal("100"))
    tenure_months: int = Field(gt=0, le=600)

@app.get("/")
def root():
    return {"message": "Loan EMI Calculator API is running"}

@app.post("/api/calculate-emi")
def calculate_emi(data: LoanInput):
    principal = data.amount
    monthly_rate = data.annual_interest_rate / Decimal("1200")
    months = data.tenure_months

    if monthly_rate == 0:
        emi = principal / months
    else:
        factor = (Decimal("1") + monthly_rate) ** months
        emi = principal * monthly_rate * factor / (factor - Decimal("1"))

    total_payment = emi * months
    total_interest = total_payment - principal

    return {
        "monthly_emi": round(emi, 2),
        "total_interest": round(total_interest, 2),
        "total_payment": round(total_payment, 2),
        "principal": round(principal, 2),
        "tenure_months": months,
    }
