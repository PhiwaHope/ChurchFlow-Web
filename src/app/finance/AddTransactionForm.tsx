"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { BASE_URL } from "@/lib/api";

export default function AddTransactionForm() {
  const { token, role } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [category, setCategory] = useState("Offering"); // Offering | FundRaising | Other
  const [direction, setDirection] = useState("Income"); // Income | Expense
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");

  // Offering and Fundraising can only ever be income, so we force it
  // here instead of trusting whatever the direction state says.
  const type = category === "Other" ? direction : "Income";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const response = await fetch(`${BASE_URL}/Transaction`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        description,
        type,
        amount: Number(amount),
        paymentMethod,
        refType: category,
        // refId is left out on purpose: none of these link to a row.
      }),
    });

    if (!response.ok) {
      console.error(
        "Transaction failed:",
        response.status,
        await response.text(),
      );
      alert(`Failed to record transaction: ${response.status}`);
      return;
    }

    setIsOpen(false);
    setDescription("");
    setAmount("");
    window.location.reload();
  }

  // Only the Treasurer records transactions.
  if (role !== "Treasurer") return null;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-2 rounded-lg"
      >
        + Add Transaction
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto flex flex-col gap-4"
          >
            <h2 className="text-lg font-semibold text-gray-900">
              Add Transaction
            </h2>

            {/* Category: decides RefType. Values must match the C# enum exactly. */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-black"
            >
              <option value="Offering">Offering</option>
              <option value="FundRaising">Fundraising</option>
              <option value="Other">General</option>
            </select>

            {/* Direction: only shown for General, because Offering and
          Fundraising are always income (forced by `type` above). */}
            {category === "Other" && (
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-black"
              >
                <option value="Income">Income</option>
                <option value="Expense">Expense</option>
              </select>
            )}

            <input
              type="text"
              placeholder="Description (e.g. Sunday service, Banner)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="border border-gray-300 rounded-lg px-3 py-2 text-black"
            />

            <input
              type="number"
              placeholder="Amount"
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
                onClick={() => setIsOpen(false)}
                className="bg-brand hover:opacity-90 text-white font-semibold px-10 py-2 rounded-full"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-2 rounded-lg"
              >
                Save Transaction
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
