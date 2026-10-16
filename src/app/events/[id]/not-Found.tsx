export default function NotFound() {
  return (
    <div className="p-8 text-center">
      <h1 className="text-xl font-semibold text-gray-900">Event not found</h1>
      <p className="text-gray-500 mt-2">
        This event may have been deleted or the link is incorrect.
      </p>
    </div>
  );
}