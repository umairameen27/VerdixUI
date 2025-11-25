interface Stat {
  number: string;
  label: string;
}

const stats: Stat[] = [
  { number: "10,000+", label: "Families Helped" },
  { number: "95%", label: "Court Acceptance Rate" },
  { number: "$4,800", label: "Average Savings vs. Attorney" },
  { number: "30 min", label: "Average Completion Time" }
];

export default function StatsSection() {
  return (
    <section className="bg-primary py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center" data-testid={`stat-${index}`}>
              <div className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-primary-foreground/90">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
