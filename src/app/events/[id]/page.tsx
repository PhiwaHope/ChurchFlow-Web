import RequireAuth from "@/components/RequireAuth";
import { notFound } from "next/navigation";
import Link from "next/link";
import AttendeesTable from "./AttendeesTable";
import MemberSearch from "./MemberSearch";
import ExpensesCard from "./ExpensesCard";
import EventHero from "./EventHero";
import EventStats from "./EventStats";
import AddEventForm from "../AddEventForm";
import type { Event, Member, Transaction } from "@/types";
import { BASE_URL } from "@/lib/api";

async function getEvent(id: string): Promise<Event | null> {
  try {
    const response = await fetch(`${BASE_URL}/Events/${id}`, {
      cache: "no-store",
    });
    if (response.status === 404) {
      return null;
    }
    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Failed to fetch event:", error);
    throw new Error("Could not reach the server. Please try again later.");
  }
}

async function getEventExpenses(id: string): Promise<Transaction[]> {
  const response = await fetch(`${BASE_URL}/Transaction/event/${id}`, {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch expenses: ${response.status}`);
  }
  return response.json();
}

async function getMembers(): Promise<Member[]> {
  const response = await fetch(`${BASE_URL}/Members`, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Failed to fetch members: ${response.status}`);
  }
  return response.json();
}

export default async function EventDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) {
    notFound();
  }
  const members = await getMembers();
  const expenses = (await getEventExpenses(id)).filter(
    (t) => t.type === "Expense",
  );

  const totalContributed = event.contributions.reduce(
    (sum, c) => sum + c.amountPaid,
    0,
  );
  const totalCosts = expenses.reduce((sum, t) => sum + t.amount, 0);
  const net = totalContributed - totalCosts;
  const going = event.contributions.length;
  const expected = going * event.contributionAmount;

  return (
    <RequireAuth>
      <div className="min-h-screen bg-white px-8 py-6">
        {/* Top row: Back on the left, stats centered, Edit on the right */}
        <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-4 mb-6">
          <div>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 border border-navy/40 text-navy font-semibold px-6 py-2 rounded-full hover:bg-gray-50"
            >
              ← Back
            </Link>
          </div>

          <div className="flex justify-center">
            <EventStats
              contributed={totalContributed}
              expected={expected}
              costs={totalCosts}
            />
          </div>

          <div className="flex justify-end">
            <AddEventForm event={event} />
          </div>
        </div>

        <EventHero event={event} />

        {/* Two columns on wide screens, stacked on phones (Attendees first) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Attendees, takes 2 of 3 columns */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-navy mb-4">Attendees</h2>

            {/* Treasurer only: searching here is how you record a payment */}
            <div className="mb-4">
              <MemberSearch
                eventId={event.eventId}
                members={members}
                contributions={event.contributions}
              />
            </div>

            <AttendeesTable
              eventId={event.eventId}
              contributions={event.contributions}
            />
          </div>

          {/* Right: Expenses */}
          <div className="lg:col-span-1">
            <ExpensesCard
              eventId={event.eventId}
              eventName={event.name}
              expenses={expenses}
              contributed={totalContributed}
            />
          </div>
        </div>
      </div>
    </RequireAuth>
  );
}
