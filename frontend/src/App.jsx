import { useMemo, useState } from "react";

const API_URL = "https://emi-calculator-o6bn.onrender.com/api/calculate-emi";
const money = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 2
}).format(value);

export default function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10");
  const [tenureMonths, setTenureMonths] = useState("60");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const localPreview = useMemo(() => {
    const p = Number(amount), r = Number(rate), m = Number(tenureMonths);
    if (!(p > 0) || !(r >= 0) || !(m > 0) || !Number.isFinite(p + r + m)) return null;
    const monthlyRate = r / 1200;
    const emi = monthlyRate === 0 ? p / m :
      p * monthlyRate * (1 + monthlyRate) ** m / ((1 + monthlyRate) ** m - 1);
    return { emi, interest: emi * m - p, total: emi * m };
  }, [amount, rate, tenureMonths]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResult(null);

    const p = Number(amount), r = Number(rate), m = Number(tenureMonths);
    if (!Number.isFinite(p) || p <= 0) return setError("Enter a loan amount greater than 0.");
    if (!Number.isFinite(r) || r < 0 || r > 100) return setError("Interest rate must be between 0 and 100%.");
    if (!Number.isInteger(m) || m < 1 || m > 600) return setError("Tenure must be a whole number between 1 and 600 months.");

    setLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: p, annual_interest_rate: r, tenure_months: m })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail?.[0]?.msg || "Could not calculate EMI. Check your inputs.");
      setResult(data);
    } catch (err) {
      setError(err.message || "Unable to connect to the API. Make sure FastAPI is running.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <section className="intro">
        <h1> EMI Calculator</h1>
      </section>

      <section className="calculator">
        <form className="form-panel" onSubmit={handleSubmit} noValidate>
          <h2>Loan details</h2>
          <label htmlFor="amount">Loan amount (₹)</label>
          <input id="amount" type="number" min="1" step="1000" value={amount}
            onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 500000" />
          <label htmlFor="rate">Annual interest rate (%)</label>
          <input id="rate" type="number" min="0" max="100" step="0.1" value={rate}
            onChange={(e) => setRate(e.target.value)} placeholder="e.g. 10" />
          <label htmlFor="tenureMonths">Loan tenure (months)</label>
          <input id="tenureMonths" type="number" min="1" max="600" step="1" value={tenureMonths}
            onChange={(e) => setTenureMonths(e.target.value)} placeholder="e.g. 60" />
          <button type="submit" disabled={loading}>{loading ? "Calculating..." : "Calculate EMI"}</button>
          {error && <p className="error" role="alert">{error}</p>}
          <p className="hint">Enter the loan tenure directly in months (1–600).</p>
        </form>

        <div className="result-panel">
          <div className="result-heading"><div><p className="eyebrow">YOUR ESTIMATE</p><h2>Repayment summary</h2></div><span className="coin">₹</span></div>
          {result ? (
            <>
              <div className="emi-card"><span>Monthly EMI</span><strong>{money(result.monthly_emi)}</strong><small>For {result.tenure_months} months</small></div>
              <div className="stats">
                <div><span>Loan amount</span><strong>{money(result.principal)}</strong></div>
                <div><span>Total interest</span><strong>{money(result.total_interest)}</strong></div>
                <div><span>Total repayment</span><strong>{money(result.total_payment)}</strong></div>
              </div>
              <div className="bar" aria-label="Principal and interest proportion">
                <span style={{ width: `${result.principal / result.total_payment * 100}%` }} />
              </div>
              <div className="legend"><span><i className="principal-dot" /> Principal</span><span><i className="interest-dot" /> Interest</span></div>
            </>
          ) : (
            <div className="empty">
              <div className="empty-icon">↗</div>
              <h3>Your result will appear here</h3>
              <p>Enter your loan details and select Calculate EMI to see your estimate.</p>
              {localPreview && <div className="preview"><span>Quick estimate</span><strong>{money(localPreview.emi)} / month</strong><small>Calculated locally as a preview</small></div>}
            </div>
          )}
          <p className="disclaimer">This is an estimate for planning purposes. Actual loan terms may vary by lender.</p>
        </div>
      </section>
      <footer>Built with React & FastAPI !</footer>
    </main>
  );
}