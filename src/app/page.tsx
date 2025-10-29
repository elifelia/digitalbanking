import Button from '@/components/Button';
import FeatureCard from '@/components/FeatureCard';
import AccountSummary from '@/components/AccountSummary';
import TransactionList from '@/components/TransactionList';

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="grid lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
            Bank smarter with <span className="text-primary-400">NovaBank</span>
          </h1>
          <p className="text-muted max-w-prose">
            Open an account in minutes, manage your money with powerful tools, and enjoy
            zero hidden fees. Your money, your control — anytime, anywhere.
          </p>
          <div className="flex gap-3">
            <Button>Get Started</Button>
            <Button variant="secondary">Learn More</Button>
          </div>
          <div className="flex gap-6 pt-4 text-sm text-muted">
            <div><span className="text-white font-semibold">4.9/5</span> App Store rating</div>
            <div><span className="text-white font-semibold">Zero</span> monthly fees</div>
            <div><span className="text-white font-semibold">24/7</span> support</div>
          </div>
        </div>
        <div className="bg-surface/50 rounded-2xl p-6 shadow-card border border-white/5">
          <AccountSummary />
          <div className="mt-6">
            <TransactionList />
          </div>
        </div>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard title="Instant transfers" description="Send and receive money in seconds, domestically or abroad." />
        <FeatureCard title="Smart budgeting" description="Track spending by category and set goals that stick." />
        <FeatureCard title="Metal card" description="A premium card with perks, security, and style built-in." />
      </section>

      <section className="bg-gradient-to-r from-primary-700 to-primary-500 rounded-2xl p-8 sm:p-10 text-center shadow-card">
        <h2 className="text-2xl sm:text-3xl font-semibold">Ready to join the future of banking?</h2>
        <p className="text-white/80 mt-2">Open your NovaBank account today — it only takes a few minutes.</p>
        <div className="mt-6"><Button size="lg" invert>Open your account</Button></div>
      </section>
    </div>
  );
}


