"use client";

import { useState } from "react";
import type { Transaction } from "@/types";

type Props = {
  transactions: Transaction[];
};

// Tabs for the category filter. `value` is what we compare against
// t.refType; null means "no filter" (show everything).
const categoryTabs = [
  { label: "All", value: null },
  { label: "Contributions", value: "Contribution" },
  { label: "Events", value: "Event" },
  { label: "Offering", value: "Offering" },
  { label: "Fundraising", value: "FundRaising" },
  { label: "General", value: "Other" },
] as const;

const typeTabs = ["All", "Income", "Expense"] as const;

export default function TransactionList({ transactions }: Props) {
  const [category, setCategory] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  // and extend the filter so search is applied too:
  const filtered = transactions.filter((t) => {
    const matchesCategory = category === null || t.refType === category;
    const matchesType = typeFilter === "All" || t.type === typeFilter;
    const matchesSearch = t.description
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesCategory && matchesType && matchesSearch;
  });

  return (
    <div>
      <h2 className="text-xl font-bold text-navy mb-3">Transactions</h2>

      {/* Income/Expense tabs on the left, search on the right */}
      {/* Income/Expense tabs on the left, search + filter icon on the right */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-5 text-sm">
          {typeTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setTypeFilter(tab)}
              className={
                typeFilter === tab
                  ? "bg-brand text-white font-semibold px-4 py-1 rounded-full"
                  : "text-gray-800 hover:text-navy"
              }
            >
              {tab === "Expense" ? "Expenses" : tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-full px-4 py-1.5 text-sm w-64 text-brand"
          />

          {/* Filter icon + dropdown. `relative` lets the dropdown position
        itself under the icon. */}
          <div className="relative">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              aria-label="Filter by category"
              className="relative w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
            >
              {/* Funnel icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 text-gray-900"
              >
                <path d="M3 4h18l-7 8.5V20l-4-2v-5.5L3 4z" />
              </svg>

              {/* Small dot when a category filter is active */}
              {category !== null && (
                <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-brand" />
              )}
            </button>

            {filterOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-20">
                <p className="px-4 py-1 text-xs font-semibold text-gray-400 uppercase">
                  Category
                </p>
                {categoryTabs.map((tab) => (
                  <button
                    key={tab.label}
                    onClick={() => {
                      setCategory(tab.value);
                      setFilterOpen(false); // close after choosing
                    }}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                      category === tab.value
                        ? "font-semibold text-brand"
                        : "text-gray-800"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* List of transactions */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        {filtered.length === 0 ? (
          <p className="text-gray-400 text-sm">No transactions found.</p>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-200">
                <th className="pb-3 font-semibold">Description</th>
                <th className="pb-3 font-semibold">Date</th>
                <th className="pb-3 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr
                  key={t.transId}
                  className="border-b border-gray-100 last:border-0"
                >
                  <td className="py-3 text-gray-900">{t.description}</td>
                  <td className="py-3 text-gray-700">
                    {new Date(t.date)
                      .toLocaleDateString("en-ZA", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                      .toUpperCase()}
                  </td>
                  <td
                    className={`py-3 text-right font-bold ${
                      t.type === "Income" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {t.type === "Income" ? "+ " : "- "}R {t.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
