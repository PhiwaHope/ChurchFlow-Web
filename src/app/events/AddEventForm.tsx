"use client";

import { useState } from "react";
import { BASE_URL } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import type { Event } from "@/types";

// If `event` is passed, the form edits that event. If not, it creates one.
export default function AddEventForm({ event }: { event?: Event }) {
  const { role, token } = useAuth();
  const isEdit = event !== undefined;
  const [isSaving, setIsSaving] = useState(false); // for loading screen
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [contributionAmount, setContributionAmount] = useState("");
  const [status, setStatus] = useState("Pending");
  const [posterFile, setPosterFile] = useState<File | null>(null);
  const [letterFile, setLetterFile] = useState<File | null>(null);

  // Fill the fields each time the form opens, so cancelling an edit
  // never leaves half-typed values behind for next time.
  function openForm() {
    setName(event?.name ?? "");
    setType(event?.type ?? "");
    setLocation(event?.location ?? "");
    // <input type="date"> needs "YYYY-MM-DD", so cut the time off the ISO string.
    setDate(event ? event.date.slice(0, 10) : "");
    setContributionAmount(event ? String(event.contributionAmount) : "");
    setStatus(event?.status ?? "Pending");
    setPosterFile(null);
    setLetterFile(null);
    setIsOpen(true);
  }

  // Sends one file to the backend and returns its saved path (or null on failure).
  async function uploadFile(file: File): Promise<string | null> {
    const formData = new FormData();
    formData.append("file", file); // "file" must match the IFormFile parameter name

    const response = await fetch(`${BASE_URL}/Uploads`, {
      method: "POST",
      // No Content-Type header here: the browser sets it, including the
      // multipart boundary. Setting it yourself breaks the upload.
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    if (!response.ok) {
      alert(`Upload failed: ${await response.text()}`);
      return null;
    }

    const data = await response.json();
    return data.path;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (isSaving) return;
    setIsSaving(true);

    try {
      let posterPath = event?.poster ?? "";
      let letterPath = event?.invitationLetter ?? "";

      if (posterFile) {
        const path = await uploadFile(posterFile);
        if (path === null) return;
        posterPath = path;
      }

      if (letterFile) {
        const path = await uploadFile(letterFile);
        if (path === null) return;
        letterPath = path;
      }

      const url = isEdit
        ? `${BASE_URL}/Events/${event.eventId}`
        : `${BASE_URL}/Events`;

      const response = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          type,
          location,
          status,
          date: new Date(date).toISOString(),
          contributionAmount: Number(contributionAmount),
          poster: posterPath,
          invitationLetter: letterPath,
        }),
      });

      if (!response.ok) {
        console.error(
          "Saving event failed:",
          response.status,
          await response.text(),
        );
        alert(`Failed to save event: ${response.status}`);
        return;
      }

      setIsOpen(false);
      window.location.reload();
    } catch (error) {
      console.error("Error saving event:", error);
      alert("An error occurred while saving the event. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  // Only the Chairperson creates or edits events.
  if (role !== "Chairperson") return null;

  return (
    <>
      <button
        onClick={openForm}
        className="bg-brand hover:opacity-90 text-white font-semibold px-10 py-2 rounded-full"
      >
        {isEdit ? "Edit" : "+ Add Event"}
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto flex flex-col gap-4"
          >
            <h2 className="text-lg font-semibold text-gray-900">
              {isEdit ? "Edit Event" : "Add New Event"}
            </h2>

            <input
              type="text"
              placeholder="Event name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="border border-gray-300 rounded-lg px-3 py-2 text-black"
            />
            <input
              type="text"
              placeholder="Type (e.g. Camp, Service)"
              value={type}
              onChange={(e) => setType(e.target.value)}
              required
              className="border border-gray-300 rounded-lg px-3 py-2 text-black"
            />
            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              className="border border-gray-300 rounded-lg px-3 py-2 text-black"
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="border border-gray-300 rounded-lg px-3 py-2 text-black"
            />
            <input
              type="number"
              placeholder="Contribution amount"
              value={contributionAmount}
              onChange={(e) => setContributionAmount(e.target.value)}
              required
              className="border border-gray-300 rounded-lg px-3 py-2 text-black"
            />
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Poster (image)
                {event?.poster ? " - leave empty to keep current" : ""}
              </label>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => setPosterFile(e.target.files?.[0] ?? null)}
                className="text-sm text-brand"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Invitation letter (image or PDF)
                {event?.invitationLetter
                  ? " - leave empty to keep current"
                  : ""}
              </label>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,application/pdf"
                onChange={(e) => setLetterFile(e.target.files?.[0] ?? null)}
                className="text-sm text-brand"
              />
            </div>

            {/* Approving or declining is an edit-time decision. New events
                always start as Pending. */}
            {isEdit && (
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-navy"
              >
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Declined">Declined</option>
              </select>
            )}

            <div className="flex justify-end gap-2 mt-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 rounded-lg text-gray-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-brand hover:opacity-90 text-white font-medium px-4 py-2 rounded-lg"
              >
                {isEdit ? "Save Changes" : "Save Event"}
              </button>
            </div>
          </form>
        </div>
      )}
      {isSaving && (
        <div className="fixed inset-0 z-[100] bg-white/90 flex flex-col items-center justify-center">
          <div className="w-14 h-14 border-4 border-gray-200 border-t-purple-600 rounded-full animate-spin" />

          <h2 className="mt-5 text-xl font-semibold text-navy">
            {isEdit ? "Updating Event" : "Adding Event"}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Please wait while we save your event...
          </p>
        </div>
      )}
    </>
  );
}
