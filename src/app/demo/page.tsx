"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDemo } from "@/context/DemoContext";

export default function DemoPage() {
  const router = useRouter();
  const { activateDemo } = useDemo();

  useEffect(() => {
    activateDemo();
    router.replace("/dashboard");
  }, [activateDemo, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF8F5]">
      <div className="text-center space-y-3">
        <div className="w-8 h-8 border-4 border-[#3B6244] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm font-semibold text-[#78350F]">Loading Community Data...</p>
      </div>
    </div>
  );
}
