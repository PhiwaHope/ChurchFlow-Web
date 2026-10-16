type Props = {
  contributed: number;
  expected: number;
  costs: number;
};

export default function EventStats({ contributed, expected, costs }: Props) {
  const stats = [
    { label: "Contributed", value: `R ${contributed}` },
    { label: "Expected", value: `R ${expected}` },
    { label: "Costs", value: `R ${costs}` },
  ];

  return (
    <div className="flex bg-navy text-white rounded-xl px-2 py-3 shadow-lg">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`px-8 text-center ${i > 0 ? "border-l border-white/30" : ""}`}
        >
          <p className="text-xs">{s.label}</p>
          <p className="text-xl font-bold">{s.value}</p>
        </div>
      ))}
    </div>
  );
}
