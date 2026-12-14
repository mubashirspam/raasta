"use client";

// Property calculators (PLAN 5.9). Fee constants are the commonly quoted
// Dubai figures: re-check them when DLD changes its fee schedule.

import React, { useState } from "react";

export const FEES = {
  dldRate: 0.04, // DLD transfer / Oqood fee
  titleDeed: 580, // title deed issuance (approx.)
  trusteeHigh: 4000, // trustee office fee, property >= AED 500k (+VAT)
  trusteeLow: 2000, // trustee office fee, property < AED 500k (+VAT)
  vat: 0.05,
  mortgageRegRate: 0.0025, // of loan amount
  mortgageRegFixed: 290,
  agencyRate: 0.02, // typical resale agency fee (+VAT)
};

const aed = (n: number) =>
  `AED ${Math.round(Number.isFinite(n) ? n : 0).toLocaleString("en-US")}`;

function Field({
  label,
  value,
  onChange,
  step = 1000,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  step?: number;
  suffix?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-slate-700">{label}</span>
      <div className="mt-1 flex items-center rounded-xl border border-slate-300 bg-white focus-within:border-emerald-500">
        <input
          type="number"
          inputMode="decimal"
          min={0}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full rounded-xl bg-transparent px-4 py-3 text-slate-900 outline-none"
        />
        {suffix && <span className="pr-4 text-sm text-slate-500">{suffix}</span>}
      </div>
    </label>
  );
}

function Results({ rows, highlight }: { rows: [string, string][]; highlight: [string, string] }) {
  return (
    <div className="rounded-3xl bg-slate-900 p-6 text-white" aria-live="polite">
      <div className="text-sm text-slate-300">{highlight[0]}</div>
      <div className="mt-1 text-4xl font-black">{highlight[1]}</div>
      <dl className="mt-6 space-y-2 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-t border-white/10 pt-2">
            <dt className="text-slate-300">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function MortgageCalculator() {
  const [price, setPrice] = useState(1_500_000);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(4.5);
  const [years, setYears] = useState(25);

  const loan = Math.max(0, price * (1 - downPct / 100));
  const r = rate / 100 / 12;
  const n = years * 12;
  const monthly = n > 0 ? (r > 0 ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n) : 0;
  const totalInterest = monthly * n - loan;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-4">
        <Field label="Property price" value={price} onChange={setPrice} suffix="AED" />
        <Field label="Down payment" value={downPct} onChange={setDownPct} step={5} suffix="%" />
        <Field label="Interest rate (example)" value={rate} onChange={setRate} step={0.1} suffix="% / year" />
        <Field label="Loan term" value={years} onChange={setYears} step={1} suffix="years" />
      </div>
      <Results
        highlight={["Monthly payment", aed(monthly)]}
        rows={[
          ["Loan amount", aed(loan)],
          ["Down payment", aed(price - loan)],
          ["Total interest", aed(totalInterest)],
          ["Mortgage registration (approx.)", aed(loan * FEES.mortgageRegRate + FEES.mortgageRegFixed)],
        ]}
      />
    </div>
  );
}

export function DldFeeCalculator() {
  const [price, setPrice] = useState(1_500_000);
  const [loan, setLoan] = useState(0);
  const [agency, setAgency] = useState(false);

  const dld = price * FEES.dldRate;
  const trustee = (price >= 500_000 ? FEES.trusteeHigh : FEES.trusteeLow) * (1 + FEES.vat);
  const mortgage = loan > 0 ? loan * FEES.mortgageRegRate + FEES.mortgageRegFixed : 0;
  const agencyFee = agency ? price * FEES.agencyRate * (1 + FEES.vat) : 0;
  const total = dld + FEES.titleDeed + trustee + mortgage + agencyFee;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-4">
        <Field label="Property price" value={price} onChange={setPrice} suffix="AED" />
        <Field label="Mortgage amount (0 if cash)" value={loan} onChange={setLoan} suffix="AED" />
        <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
          <input type="checkbox" checked={agency} onChange={(e) => setAgency(e.target.checked)} className="h-5 w-5" />
          Resale purchase with 2% agency fee
        </label>
      </div>
      <Results
        highlight={["Total buying costs (approx.)", aed(total)]}
        rows={[
          ["DLD transfer fee (4%)", aed(dld)],
          ["Title deed fee", aed(FEES.titleDeed)],
          ["Trustee office fee + VAT", aed(trustee)],
          ...(mortgage ? ([["Mortgage registration", aed(mortgage)]] as [string, string][]) : []),
          ...(agencyFee ? ([["Agency fee (2%) + VAT", aed(agencyFee)]] as [string, string][]) : []),
          ["Total incl. price", aed(total + price)],
        ]}
      />
    </div>
  );
}

export function RentalYieldCalculator() {
  const [price, setPrice] = useState(1_000_000);
  const [rent, setRent] = useState(75_000);
  const [service, setService] = useState(12_000);
  const [other, setOther] = useState(5_000);

  const buyCosts = price * FEES.dldRate + FEES.titleDeed + FEES.trusteeHigh * (1 + FEES.vat);
  const gross = price > 0 ? (rent / price) * 100 : 0;
  const netIncome = rent - service - other;
  const net = price > 0 ? (netIncome / (price + buyCosts)) * 100 : 0;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-4">
        <Field label="Property price" value={price} onChange={setPrice} suffix="AED" />
        <Field label="Annual rent" value={rent} onChange={setRent} suffix="AED / year" />
        <Field label="Service charges" value={service} onChange={setService} suffix="AED / year" />
        <Field label="Other costs (maintenance, management, vacancy)" value={other} onChange={setOther} suffix="AED / year" />
      </div>
      <Results
        highlight={["Net rental yield", `${(Number.isFinite(net) ? net : 0).toFixed(2)}%`]}
        rows={[
          ["Gross yield", `${(Number.isFinite(gross) ? gross : 0).toFixed(2)}%`],
          ["Net annual income", aed(netIncome)],
          ["Buying costs included", aed(buyCosts)],
        ]}
      />
    </div>
  );
}
