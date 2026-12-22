"use client";

import { WifiOff } from "lucide-react";

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <WifiOff className="size-12 text-green-500" aria-hidden="true" />
      <h1 className="mt-6 text-2xl font-bold text-gray-900">
        You&apos;re offline
      </h1>
      <p className="mt-3 text-gray-600">
        It looks like you&apos;ve lost your internet connection. Check your
        connection and try again.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="mt-8 rounded-lg bg-green-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-green-700 active:bg-green-800"
      >
        Try again
      </button>
    </div>
  );
}
