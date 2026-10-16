"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import type { Member, Contribution } from "@/types";
import RecordPaymentForm from "./RecordPaymentForm";

type Props = {
  eventId: number;
  members: Member[];
  contributions: Contribution[];
};

export default function MemberSearch({
  eventId,
  members,
  contributions,
}: Props) {
  const { role } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedMemberId, setSelectedMemberId] = useState<number | null>(null);

  // Only Treasurers get this feature at all.
  if (role !== "Treasurer") {
    return null;
  }

  // For each Member, find their matching Contribution (if any) by
  // comparing ids. `.find()` returns the first match, or `undefined`
  // if nobody in `contributions` has that memberId — meaning they
  // haven't paid anything yet for this event.
  const merged = members.map((member) => {
    const contribution = contributions.find(
      (c) => c.memberId === member.memberId,
    );
    return {
      memberId: member.memberId,
      name: `${member.name} ${member.surname}`,
      amountPaid: contribution ? contribution.amountPaid : null,
      totalAmount: contribution ? contribution.totalAmount : null,
    };
  });

  // ??? — filter `merged` by `search`, case-insensitively, matching
  // against `.name`. Hint: Array.prototype.filter() + .toLowerCase()
  // on both the search text and each person's name.
  const filtered = merged.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search members to record a payment..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        className="border border-navy/40 rounded-full px-4 py-2 text-sm w-full text-black"
      />

      {isOpen && (
        <div className="absolute z-20 left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg max-h-64 overflow-y-auto">
          {filtered.map((person) => (
            <div
              key={person.memberId}
              onClick={() => {
                setSelectedMemberId(person.memberId);
                setIsOpen(false);
              }}
              className="flex justify-between px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 text-brand"
            >
              <span>{person.name}</span>
              <span className="text-gray-500">
                {person.amountPaid !== null
                  ? `R${person.amountPaid} / R${person.totalAmount}`
                  : "Not Paid"}
              </span>
            </div>
          ))}
        </div>
      )}

      {selectedMemberId !== null && (
        <RecordPaymentForm
          eventId={eventId}
          memberId={selectedMemberId}
          isOpen={true}
          onClose={() => setSelectedMemberId(null)}
          onSuccess={() => window.location.reload()}
        />
      )}
    </div>
  );
}
