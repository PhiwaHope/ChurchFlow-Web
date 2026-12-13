import RequireAuth from "@/components/RequireAuth";
import AddEventForm from "./AddEventForm";
import EventsGrid from "./EventsGrid";
import type { Event } from "@/types";
import { BASE_URL } from "@/lib/api";

export default async function EventsPage() {
  const response = await fetch(`${BASE_URL}/Events`, { cache: "no-store" });
  const events: Event[] = await response.json();

  // Stat bar numbers, calculated from the data.
  // Your status value is "Accepted" (the mockup calls it "Approved").
  const total = events.length;
  const accepted = events.filter((e) => e.status === "Accepted").length;
  const pending = events.filter((e) => e.status === "Pending").length;
  const declined = events.filter((e) => e.status === "Declined").length;

  const stats = [
    { label: "Total Events", value: total },
    { label: "Approved Events", value: accepted },
    { label: "Pending Events", value: pending },
    { label: "Declined Events", value: declined },
  ];

  return (
    <RequireAuth>
      <div className="min-h-screen bg-white px-4 sm:px-8 py-6">
        {/* Header row: title, stat bar, Add Event button */}
        {/* Three equal columns: left title, centered stats, right button.
    The middle column stays in the center even if the right column is empty. */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-6 mb-6">
          {/* Left: title */}
          <div>
            <h1 className="text-2xl font-bold text-navy">Event Management</h1>
            <p className="text-sm italic text-gray-600">
              View and manage all the events and invitations
            </p>
          </div>

          {/* Middle: stat bar */}
          <div className="flex justify-center">
            <div className="flex w-full lg:w-auto bg-navy text-white rounded-xl py-3">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  // flex-1 makes the four stats share the width equally on mobile.
                  className={`flex-1 lg:flex-none px-2 sm:px-4 lg:px-6 text-center ${
                    i > 0 ? "border-l border-white/30" : ""
                  }`}
                >
                  <p className="text-[11px] sm:text-xs leading-tight">
                    {s.label}
                  </p>
                  <p className="text-lg sm:text-xl font-bold">{s.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Add Event button, pushed to the right edge.
      When AddEventForm returns null, this column is simply empty,
      and the stat bar does not move. */}
          <div className="flex justify-center lg:justify-end">
            <AddEventForm />
          </div>
        </div>

        {/* Search, filter and cards live in a Client Component */}
        <EventsGrid events={events} />
      </div>
    </RequireAuth>
  );
}
