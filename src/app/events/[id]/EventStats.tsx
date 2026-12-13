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
    <div className="flex w-full lg:w-auto bg-navy text-white rounded-xl py-3 shadow-lg">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`flex-1 lg:flex-none px-2 sm:px-6 lg:px-8 text-center ${
            i > 0 ? "border-l border-white/30" : ""
          }`}
        >
          <p className="text-[11px] sm:text-xs">{s.label}</p>
          <p className="text-base sm:text-xl font-bold">{s.value}</p>
        </div>
      ))}
    </div>
  );
}
