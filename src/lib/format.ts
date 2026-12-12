// Pure maths and formatting, shared by components and the Playwright tests.

/** Monthly EMI: P·r·(1+r)^n / ((1+r)^n − 1). Inputs: principal in ₹ lakh, annual %, years. */
export function emi(principalLakh: number, annualRatePct: number, years: number) {
  const principal = principalLakh * 100000;
  const n = Math.round(years * 12);
  const r = annualRatePct / 12 / 100;
  const monthly = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const total = monthly * n;
  return {
    monthly: Math.round(monthly),
    total: Math.round(total),
    interest: Math.round(total - principal),
    principal: Math.round(principal),
  };
}

/** Indian digit grouping: 4300000 → "₹43,00,000". */
export function formatINR(value: number): string {
  const neg = value < 0;
  const digits = Math.abs(Math.round(value)).toString();
  let out = digits.length > 3 ? digits.slice(-3) : digits;
  let rest = digits.slice(0, -3);
  while (rest.length > 2) {
    out = `${rest.slice(-2)},${out}`;
    rest = rest.slice(0, -2);
  }
  if (rest) out = `${rest},${out}`;
  return `${neg ? '-' : ''}₹${out}`;
}
