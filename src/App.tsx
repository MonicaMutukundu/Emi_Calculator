import { useState, useEffect } from "react";
import "./styles.css";
import { tenureData } from "./utils/constants.js";

export default function App() {
  const [cost, setCost] = useState(0);
  const [interest, setInterest] = useState(10);
  const [fee, setFee] = useState(1);
  const [downPayment, setDownPayment] = useState(0);
  const [tenure, setTenure] = useState(12);
  const [emi, setEmi] = useState(0);
  useEffect(() => {
    if (!(cost > 0)) {
      setDownPayment(0);
      setEmi(0);
    }

    const emi = calculateEmi(downPayment);
    setEmi(emi);
  }, [tenure, cost]);
  const calculateDP = (emi) => {
    if (!cost) return;

    const downPaymentPercent = 100 - (emi / calculateEmi(0)) * 100;
    return Number((downPaymentPercent / 100) * cost).toFixed(0);
  };
  const calculateEmi = (downPayment) => {
    const loanAmt = cost - downPayment;
    const rateOfInterest = interest / 100;
    const numberOfYears = tenure / 12;

    const EMI =
      (loanAmt * rateOfInterest * (1 + rateOfInterest) ** numberOfYears) /
      ((1 + rateOfInterest) ** numberOfYears - 1);
    return Number(EMI / 12).toFixed(0);
  };
  const updateEmi = (e) => {
    if (!cost) return;
    const dp = Number(e.target.value);
    setDownPayment(dp.toFixed(0));

    const emi = calculateEmi(dp);
    setEmi(emi);
  };

  const updateDownPayment = (e) => {
    if (!cost) return;
    const emi = Number(e.target.value);
    setEmi(emi.toFixed(0));
    const dp = calculateDP(emi);
    setDownPayment(dp);
  };
  return (
    <div className="App">
      <span className="title" style={{ marginTop: 10, fontSize: 30 }}>
        Emi Calculator
      </span>
      <span className="title">Total Cost of Assets:</span>
      <input
        type="number"
        placeholder="total cost of assets"
        value={cost}
        onChange={(e) => setCost(e.target.value)}
      />
      <span className="title">Interest Rate(in %):</span>
      <input
        type="number"
        placeholder="Interest Rate"
        value={interest}
        onChange={(e) => setInterest(e.target.value)}
      />
      <span className="title">Processing Fee(in %):</span>
      <input
        type="number"
        placeholder="Processing fee"
        value={fee}
        onChange={(e) => setFee(e.target.value)}
      />
      <div>
        <span className="title">
          DownPayment
          <input
            type="range"
            min={0}
            max={cost}
            value={downPayment}
            className="slider"
            onChange={updateEmi}
          />
        </span>
        <div className="lables">
          <label>0</label>
          <b>{downPayment}</b>
          <label>100%</label>
        </div>
      </div>
      <div>
        <span className="title">
          Loan Per Month
          <input
            type="range"
            min={calculateEmi(cost)}
            max={calculateEmi(0)}
            value={emi}
            className="slider"
            onChange={updateDownPayment}
          />
        </span>
        <div className="lables">
          <label>{calculateEmi(cost)}</label>
          <b>{emi}</b>
          <label>{calculateEmi(0)}</label>
        </div>
      </div>
      <div>
        <span className="title">Tenure</span>
        <div className="tenureContainer">
          {tenureData.map((t) => {
            return (
              <button
                className={`tenure ${t === tenure ? "selected" : ""}`}
                onClick={() => setTenure(t)}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
