type Props = { title: string; description: string };

export default function FeatureCard({ title, description }: Props) {
  return (
    <div className="card p-6">
      <div className="h-10 w-10 rounded-lg bg-primary-500/20 border border-primary-500/20 grid place-items-center mb-4">
        <span className="h-2 w-2 rounded-full bg-primary-400" />
      </div>
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <p className="text-muted text-sm">{description}</p>
    </div>
  );
}


