"use client";

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 text-center">
      <div className="text-6xl">📡</div>
      <h1 className="mt-6 text-2xl font-bold text-gray-900">
        You&apos;re offline
      </h1>
      <p className="mt-3 text-gray-600">
        It looks like you&apos;ve lost your internet connection. Check your
        connection and try again.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="mt-8 rounded-lg bg-green-500 px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-green-600 active:bg-green-700"
      >
        Try again
      </button>
    </div>
  );
}
