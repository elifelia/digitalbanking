export default function AccountSummary() {
  return (
    <div className="grid sm:grid-cols-3 gap-4">
      <div className="card p-4">
        <div className="text-sm text-muted">Current balance</div>
        <div className="text-2xl font-semibold mt-1">$12,480.25</div>
      </div>
      <div className="card p-4">
        <div className="text-sm text-muted">Savings</div>
        <div className="text-2xl font-semibold mt-1">$8,300.00</div>
      </div>
      <div className="card p-4">
        <div className="text-sm text-muted">Monthly spend</div>
        <div className="text-2xl font-semibold mt-1">$1,245.90</div>
      </div>
    </div>
  );
}


