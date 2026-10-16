export default function Spinner({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-24">
      {/* A ring with one colored side, rotated by Tailwind's animate-spin */}
      <div className="h-12 w-12 rounded-full border-4 border-gray-200 border-t-brand animate-spin" />
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  );
}
