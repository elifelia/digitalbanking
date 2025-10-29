type Tx = { id: string; merchant: string; amount: number; date: string; category: string };

const txs: Tx[] = [
  { id: '1', merchant: 'Coffee Roasters', amount: -4.5, date: 'Today', category: 'Food & Drink' },
  { id: '2', merchant: 'Uber', amount: -12.2, date: 'Yesterday', category: 'Transport' },
  { id: '3', merchant: 'Salary', amount: 3200, date: 'Oct 25', category: 'Income' }
];

export default function TransactionList() {
  return (
    <div className="divide-y divide-white/5 border border-white/5 rounded-xl overflow-hidden">
      {txs.map((tx) => (
        <div key={tx.id} className="flex items-center justify-between p-4 bg-surface/40">
          <div>
            <div className="font-medium">{tx.merchant}</div>
            <div className="text-xs text-muted">{tx.category} • {tx.date}</div>
          </div>
          <div className={`font-semibold ${tx.amount < 0 ? 'text-white' : 'text-accent'}`}>
            {tx.amount < 0 ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}
          </div>
        </div>
      ))}
    </div>
  );
}


