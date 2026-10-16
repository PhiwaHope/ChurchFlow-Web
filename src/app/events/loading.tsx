export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <div className="w-14 h-14 border-4 border-gray-200 border-t-purple-600 rounded-full animate-spin" />

      <h2 className="mt-5 text-xl font-semibold text-navy">Loading Events</h2>

      <p className="mt-2 text-sm text-gray-500">
        Please wait while we fetch your events...
      </p>
    </div>
  );
}
