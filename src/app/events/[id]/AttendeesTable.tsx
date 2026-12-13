"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import RecordPaymentForm from "./RecordPaymentForm";
import type { Contribution } from "@/types";

function statusColor(status: string) {
  switch (status) {
    case "Accepted":
      return "bg-green-100 text-green-700";
    case "Pending":
      return "bg-yellow-100 text-yellow-700";
    case "Declined":
      return "bg-red-100 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

type Props = {
  eventId: number;
  contributions: Contribution[];
};

export default function AttendeesTable({ eventId, contributions }: Props) {
  const { role } = useAuth();
  const isTreasurer = role === "Treasurer";

  // Tracks which member's payment modal is currently open — null
  // means no modal is open. Storing the memberId (not just true/false)
  // lets one piece of state serve every row, instead of needing
  // separate isOpen state per row.
  const [selectedMemberId, setSelectedMemberId] = useState<number | null>(null);

  // Next.js Server Components can't easily be told "refetch yourself"
  // from a Client Component, so the simplest refresh approach here is
  // a full page reload — matches the "blunt but simple" approach you
  // already used in AddEventForm.
  function handleSuccess() {
    window.location.reload();
  }

  if (contributions.length === 0) {
    return <p className="text-gray-400 text-sm">No attendees yet.</p>;
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b border-gray-200">
              <th className="pb-2 pr-4">Name</th>
              <th className="pb-2 pr-4">Status</th>
              <th className="pb-2 pr-4">Amount Paid</th>
              <th className="pb-2 pr-4 whitespace-nowrap">Last Paid</th>
            </tr>
          </thead>
          <tbody>
            {contributions.map((contribution) => (
              <tr
                key={contribution.memberId}
                className={`border-b border-gray-100 ${
                  isTreasurer ? "cursor-pointer hover:bg-gray-50" : ""
                }`}
                // Only wire up the click handler at all if the user is a
                // Treasurer — everyone else's rows are just static text.
                onClick={
                  isTreasurer
                    ? () => setSelectedMemberId(contribution.memberId)
                    : undefined
                }
              >
                <td className="py-2 text-gray-900">
                  {contribution.memberName}
                </td>
                <td className="py-2">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${statusColor(
                      contribution.status,
                    )}`}
                  >
                    {contribution.status}
                  </span>
                </td>
                <td className="py-2 text-gray-700">
                  <div className="flex flex-col gap-1">
                    <span>
                      R{contribution.amountPaid} / R{contribution.totalAmount}
                    </span>
                    {/* Thin bar showing how much of the total is paid, capped at 100% */}
                    <div className="h-1.5 w-32 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500"
                        style={{
                          width: `${Math.min(100, (contribution.amountPaid / contribution.totalAmount) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                </td>
                <td className="py-2 text-gray-700">
                  {contribution.lastPaidDate
                    ? new Date(contribution.lastPaidDate).toLocaleString(
                        "en-ZA",
                      )
                    : "Not paid yet"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Only render the modal for whichever member was clicked —
          isOpen is true exactly when selectedMemberId matches this
          row's member. */}
      {selectedMemberId !== null && (
        <RecordPaymentForm
          eventId={eventId}
          memberId={selectedMemberId}
          isOpen={true}
          onClose={() => setSelectedMemberId(null)}
          onSuccess={handleSuccess}
        />
      )}
    </>
  );
}
