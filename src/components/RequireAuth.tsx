"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RequireAuth({
  children,
}: {
  children: React.ReactNode;
}) {
  const { token, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Only redirect once we're SURE there's no token — not before
    // AuthProvider has had a chance to check localStorage.
    if (!loading && token === null) {
      router.push("/login");
    }
  }, [loading, token, router]);

  if (loading) {
    return null; // still checking localStorage — render nothing yet
  }

  if (!token) {
    return null; // confirmed no token — redirect is in flight
  }

  return <>{children}</>;
}
