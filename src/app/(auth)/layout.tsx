export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-gradient-to-b from-green-50 to-white">
      {children}
    </div>
  );
}
