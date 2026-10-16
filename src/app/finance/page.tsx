import RequireAuth from "@/components/RequireAuth";
import AddTransactionForm from "./AddTransactionForm";
import TransactionList from "./TransactionList";
import type { Transaction } from "@/types";
import { BASE_URL } from "@/lib/api";

async function getTransactions(): Promise<Transaction[]> {
  const response = await fetch(`${BASE_URL}/Transaction`, {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch transactions: ${response.status}`);
  }
  return response.json();
}

export default async function FinancePage() {
  const transactions = await getTransactions();

  const totalIncome = transactions
    .filter((t) => t.type === "Income")
    .reduce((total, t) => total + t.amount, 0);
  const totalExpenses = transactions
    .filter((t) => t.type === "Expense")
    .reduce((total, t) => total + t.amount, 0);
  const balance = totalIncome - totalExpenses;

  return (
    <RequireAuth>
      <div className="min-h-screen bg-white px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-6 mb-8">
          {/* Left: title */}
          <div>
            <h1 className="text-2xl font-bold text-navy">
              Financial Management
            </h1>
            <p className="text-sm italic text-gray-600">
              Track all transactions and financial records
            </p>
          </div>

          {/* Middle: stat bar, always centered */}
          <div className="flex justify-center">
            <div className="flex bg-navy text-white rounded-xl px-2 py-3 shadow-lg">
              <div className="px-6 text-center">
                <p className="text-xs">Total Income</p>
                <p className="text-xl font-bold">
                  R {totalIncome} <span className="text-green-400">↗</span>
                </p>
              </div>
              <div className="px-6 text-center border-l border-white/30">
                <p className="text-xs">Total Expenses</p>
                <p className="text-xl font-bold">
                  R {totalExpenses} <span className="text-red-400">↘</span>
                </p>
              </div>
              <div className="px-6 text-center border-l border-white/30">
                <p className="text-xs">Current Balance</p>
                <p className="text-xl font-bold">R {balance}</p>
              </div>
            </div>
          </div>

          {/* Right: button (empty for non-Treasurers) */}
          <div className="flex justify-end">
            <AddTransactionForm />
          </div>
        </div>

        <TransactionList transactions={transactions} />
      </div>
    </RequireAuth>
  );
}
