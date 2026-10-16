import RecordExpenseButton from "./RecordExpenseButton";
import type { Transaction } from "@/types";

type Props = {
  eventId: number;
  eventName: string;
  expenses: Transaction[];
  contributed: number;
};

export default function ExpensesCard({
  eventId,
  eventName,
  expenses,
  contributed,
}: Props) {
  const totalCosts = expenses.reduce((sum, t) => sum + t.amount, 0);
  const net = contributed - totalCosts;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-navy">Expenses</h2>
        {/* Renders nothing unless the logged-in user is the Treasurer */}
        <RecordExpenseButton eventId={eventId} />
      </div>

      {expenses.length === 0 ? (
        <p className="text-gray-400 text-sm">No expenses recorded yet.</p>
      ) : (
        <ul className="text-sm">
          {expenses.map((t) => (
            <li
              key={t.transId}
              className="flex justify-between gap-4 py-2 border-b border-gray-100"
            >
              <div>
                {/* The description was saved as "Transport - Youth Camp".
                    On this page the event name is redundant, so strip it. */}
                <p className="text-gray-900">
                  {t.description.replace(` - ${eventName}`, "")}
                </p>
                <p className="text-xs text-gray-400">
                  {new Date(t.date).toLocaleDateString("en-ZA", {
                    timeZone: "UTC",
                  })}
                </p>
              </div>
              <span className="text-red-600 font-semibold whitespace-nowrap">
                - R {t.amount}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* Net result: green if the event is in profit, red if in deficit */}
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
        <span className="font-semibold text-gray-700">
          Net (contributed − costs)
        </span>
        <span
          className={`text-lg font-bold ${net >= 0 ? "text-green-600" : "text-red-600"}`}
        >
          R {net}
        </span>
      </div>
    </div>
  );
}
