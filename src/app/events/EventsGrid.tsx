"use client";

import { fileUrl } from "@/lib/api";
import { useState } from "react";
import Link from "next/link";
import type { Event } from "@/types";

const months = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

// Badge styling per status, matching the mockup's pill badges.
function badgeClass(status: string) {
  switch (status) {
    case "Accepted":
      return "bg-green-100 text-green-700 border-green-400";
    case "Pending":
      return "bg-orange-100 text-orange-600 border-orange-400";
    case "Declined":
      return "bg-red-100 text-red-600 border-red-400";
    default:
      return "bg-gray-100 text-gray-700 border-gray-300";
  }
}

export default function EventsGrid({ events }: { events: Event[] }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  // An event must match both the search text and the status filter.
  const filtered = events.filter((e) => {
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status === "All" || e.status === status;
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      {/* Search + status filter */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Search event..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-0 border border-navy/40 rounded-lg px-4 py-2 text-sm"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="shrink-0 border border-navy/40 rounded-lg px-3 py-2 text-sm text-navy"
        >
          <option value="All">All Events</option>
          <option value="Accepted">Accepted</option>
          <option value="Pending">Pending</option>
          <option value="Declined">Declined</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-gray-400 text-sm">No events found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filtered.map((event) => {
            // getUTC* so the server and browser always agree (no
            // hydration mismatch), since dates are stored as UTC.
            const d = new Date(event.date);
            const day = d.getUTCDate();
            const month = months[d.getUTCMonth()];

            return (
              <Link
                key={event.eventId}
                href={`/events/${event.eventId}`}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col"
              >
                {/* Poster area: placeholder until uploads exist */}
                <div className="relative h-96 bg-linear-to-br from-navy to-blue-400 flex items-center justify-center">
                  {event.poster ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={fileUrl(event.poster)}
                      alt={event.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-white/70 text-5xl font-bold">
                      {event.name.charAt(0)}
                    </span>
                  )}

                  {/* Status badge, top-left corner of the poster */}
                  <span
                    className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full border shadow-md ${badgeClass(event.status)}`}
                  >
                    {event.status}
                  </span>
                </div>

                {/* Info area */}
                <div className="p-4 flex justify-between gap-2">
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="font-bold text-navy truncate">
                        {event.name}
                      </h2>
                    </div>
                    <p className="text-sm text-gray-600">
                      {event.contributions.length} going
                    </p>
                    <p className="text-sm text-gray-600">
                      R{event.contributionAmount} per person
                    </p>
                  </div>

                  {/* Date block */}
                  <div className="text-center leading-none shrink-0">
                    <p className="text-3xl font-extrabold text-brand">{day}</p>
                    <p className="text-sm font-bold text-navy mt-1">{month}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
