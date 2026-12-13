"use client";

import { useAuth } from "@/context/AuthContext";
import type { Event } from "@/types";
import { fileUrl } from "@/lib/api";

// Same badge styling as the Events grid. If you want one source of truth,
// move this into a shared file like src/lib/status.ts later.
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

export default function EventHero({ event }: { event: Event }) {
  const { role } = useAuth();
  const isChairperson = role === "Chairperson";

  // timeZone: "UTC" keeps server and browser output identical, so there's
  // no hydration mismatch (dates are stored as UTC).
  const dateText = new Date(event.date).toLocaleDateString("en-ZA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row mb-6">
      {/* Poster */}
      <div className="md:w-72 h-72 md:h-auto shrink-0 bg-linear-to-br from-navy to-blue-400 flex items-center justify-center">
        {event.poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={fileUrl(event.poster)}
            alt={event.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-white/70 text-7xl font-bold">
            {event.name.charAt(0)}
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 p-4 sm:p-6 flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold text-navy">{event.name}</h1>
          <span
            className={`inline-block mt-2 text-xs font-semibold px-3 py-0.5 rounded-full border ${badgeClass(event.status)}`}
          >
            {event.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-400">Date</p>
            <p className="font-medium text-gray-900">{dateText}</p>
          </div>
          <div>
            <p className="text-gray-400">Location</p>
            <p className="font-medium text-gray-900">{event.location}</p>
          </div>
          <div>
            <p className="text-gray-400">Type</p>
            <p className="font-medium text-gray-900">{event.type}</p>
          </div>
          <div>
            <p className="text-gray-400">Contribution</p>
            <p className="font-medium text-gray-900">
              R{event.contributionAmount} per person
            </p>
          </div>
          <div>
            <p className="text-gray-400">Going</p>
            <p className="font-medium text-gray-900">
              {event.contributions.length} people
            </p>
          </div>
        </div>

        {/* Invitation letter: holds the full details, especially for
            external events. */}
        <div className="border-t border-gray-100 pt-4 flex flex-wrap items-center gap-3">
          <p className="text-sm text-gray-400">Invitation letter</p>

          {event.invitationLetter ? (
            // Works for both images and PDFs: the browser opens whichever it is.
            <a
              href={fileUrl(event.invitationLetter)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-navy underline"
            >
              View invitation letter
            </a>
          ) : (
            <span className="text-sm text-gray-500">None uploaded yet</span>
          )}
        </div>
      </div>
    </div>
  );
}
