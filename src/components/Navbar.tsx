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
  // usePathname tells us the current URL so we can highlight the active tab.
  const pathname = usePathname();

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-200">
      {/* Logo */}
      <Link href="/events" className="flex items-center gap-2">
        <Image src="/logo1.png" alt="Church Flow" width={44} height={44} />
        <span className="text-xl font-bold text-gray-900">Church Flow</span>
      </Link>

      {/* Pill tabs, only when logged in */}
      {token && (
        <div className="flex rounded-full border-2 border-navy p-1">
          {tabs.map((tab) => {
            // startsWith so /events/1 still highlights "Events"
            const active = pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`px-8 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                  active ? "bg-navy text-white" : "text-navy hover:bg-gray-100"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      )}

      {/* User block */}
      {token ? (
        <div className="flex items-center gap-3">
          <div className="text-right leading-tight">
            <p className="font-bold text-navy">{name}</p>
            <p className="text-sm font-semibold text-brand">{role}</p>
          </div>
          <div className="w-11 h-11 rounded-full bg-navy text-white flex items-center justify-center font-semibold">
            {name?.charAt(0).toUpperCase()}
          </div>
          <button
            onClick={logout}
            className="text-sm text-gray-500 hover:text-gray-900 ml-2"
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
    </nav>
  );
}
