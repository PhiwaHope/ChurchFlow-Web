"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { BASE_URL } from "@/lib/api";

type Props = {
  eventId: number;
  memberId: number;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void; // so the parent can refresh the attendee list
};

export default function RecordPaymentForm({
  eventId,
  memberId,
  isOpen,
  onClose,
  onSuccess,
}: Props) {
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const { token, role } = useAuth();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const response = await fetch(`${BASE_URL}/Contribution`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        eventId,
        memberId,
        amount: Number(amount),
        paymentMethod,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(
        "Payment failed Make sure you loged in:",
        response.status,
        errorText,
      );
      alert(`Payment failed: ${response.status}`);
      return; // don't close/reload on failure
    }

    setAmount("");
    setPaymentMethod("Cash");
    onClose();
    onSuccess();
  }

  if (!isOpen || role !== "Treasurer") return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto flex flex-col gap-4"
      >
        <h2 className="text-lg font-semibold text-gray-900">Record Payment</h2>
        <input
          type="number"
          placeholder="Amount paid"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          className="border border-gray-300 rounded-lg px-3 py-2 text-black"
        />
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-black"
        >
          <option value="Cash">Cash</option>
          <option value="EFT">EFT</option>
          <option value="Card">Card</option>
        </select>

        <div className="flex justify-end gap-2 mt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-gray-600"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-2 rounded-lg"
          >
            Save Payment
          </button>
        </div>
      </form>
    </div>
  );
}
