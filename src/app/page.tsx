"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Spinner from "@/components/Spinner";

export default function Home() {
  const { token, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Wait until AuthProvider has checked localStorage
    if (loading) return;
    router.replace(token ? "/events" : "/login");
  }, [loading, token, router]);

  return <Spinner />;
}
