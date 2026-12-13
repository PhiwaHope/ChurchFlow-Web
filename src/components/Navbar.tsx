"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const tabs = [
  { label: "Events", href: "/events" },
  { label: "Finance", href: "/finance" },
  { label: "Report", href: "/report" },
];

export default function Navbar() {
  const { token, name, role, logout } = useAuth();
  const pathname = usePathname();

  return (
    // flex-wrap lets items drop onto a second row when they don't fit.
    <nav className="flex flex-wrap items-center justify-between gap-y-3 px-4 py-3 sm:px-8 sm:py-4 bg-white border-b border-gray-200">
      {/* Logo + app name: first in order, left side */}
      <Link href="/events" className="flex items-center gap-2 order-1">
        <Image src="/logo1.png" alt="Church Flow" width={40} height={40} />
        <span className="text-lg sm:text-xl font-bold text-gray-900">
          Church Flow
        </span>
      </Link>

      {/* User block / login: top row, right side on mobile */}
      <div className="order-2 md:order-3">
        {token ? (
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Name and role hidden on very small screens to save space */}
            <div className="hidden sm:block text-right leading-tight">
              <p className="font-bold text-navy">{name}</p>
              <p className="text-sm font-semibold text-brand">{role}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center font-semibold shrink-0">
              {name?.charAt(0).toUpperCase()}
            </div>
            <button
              onClick={logout}
              className="text-sm text-gray-500 hover:text-gray-900"
            >
              Log out
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            className="text-sm font-semibold text-navy hover:underline"
          >
            Log in
          </Link>
        )}
      </div>

      {/* Tabs: full-width second row on mobile (order-3, w-full),
          back in the middle of the row from md upwards */}
      {token && (
        <div className="order-3 md:order-2 w-full md:w-auto flex rounded-full border-2 border-navy p-1">
          {tabs.map((tab) => {
            const active = pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                // flex-1 + text-center: tabs share the row equally on mobile
                className={`flex-1 md:flex-none text-center px-3 sm:px-6 md:px-8 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                  active ? "bg-navy text-white" : "text-navy hover:bg-gray-100"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
