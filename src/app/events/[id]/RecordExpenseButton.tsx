"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import RecordExpenseForm from "./RecordExpenseForm";

export default function RecordExpenseButton({ eventId }: { eventId: number }) {
  const { role } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  // Everyone in the committee sees the expenses, but only the
  // Treasurer gets the button (the backend enforces this too).
  if (role !== "Treasurer") return null;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-2 rounded-lg"
      >
        + Record Expense
      </button>
      <RecordExpenseForm
        eventId={eventId}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSuccess={() => window.location.reload()}
      />
    </>
  );
}
