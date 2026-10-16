"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import { BASE_URL } from "@/lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (isLoading) return;

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`${BASE_URL}/Auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        setError("Invalid email or password. Please try again.");
        return;
      }

      const data = await response.json();
      login(data.token);
      router.push("/events");
    } catch (err) {
      console.error("Login failed:", err);
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-white flex flex-col">
      {/* Login area */}
      <section className="flex flex-1 items-center justify-center px-5 py-10">
        <div className="w-full max-w-md">
          {/* Centered logo and branding */}

          {/* Centered logo and branding */}
          <div className="mb-6 text-center">
            <Image
              src="/logo1.png"
              alt="Church Flow logo"
              width={120}
              height={120}
              priority
              className="mx-auto mb-3 h-24 w-24 object-contain"
            />

            <h1 className="text-2xl font-extrabold tracking-tight text-black">
              Church Flow
            </h1>

            <p className="mt-1 text-sm font-medium text-gray-500">
              Church Management System
            </p>

            <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-brand" />

            <h2 className="mt-5 text-3xl font-bold text-navy">Welcome Back</h2>

            <p className="mt-2 text-sm text-gray-500">
              Sign in to manage your church activities
            </p>
          </div>

          {/* Form card */}
          <div className="rounded-3xl border-2 border-[#18296F] bg-white p-7 shadow-xl sm:p-9">
            <div className="mb-7">
              <h3 className="text-xl font-bold text-[#18296F]">Sign In</h3>
              <p className="mt-1 text-sm text-gray-500">
                Enter your account details below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#18296F]"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#18296F] focus:ring-2 focus:ring-[#18296F]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-[#18296F]"
                >
                  Password
                </label>

                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#18296F] focus:ring-2 focus:ring-[#18296F]/15"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-full bg-brand  px-5 py-3 font-bold text-white transition hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? "Signing in..." : "Login"}
              </button>
            </form>

            <div className="mt-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs font-medium text-gray-400">
                CHURCH FLOW
              </span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-gray-400">
            Secure access to your church management portal
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-6 py-4 text-center text-sm text-gray-500">
        <span className="font-semibold text-[#18296F]">Church Flow</span> ·
        Church Management System
      </footer>
    </main>
  );
}
