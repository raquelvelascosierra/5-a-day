"use client";

import { ChartColumn, NotebookPen, Salad } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/actions/auth";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/log", label: "Log", icon: NotebookPen },
  { href: "/analysis", label: "Analysis", icon: ChartColumn },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="flex h-14 items-center justify-between px-4">
        <h1 className="flex items-center gap-1.5 whitespace-nowrap text-lg font-semibold">
          <Salad className="size-5 text-green-600" aria-hidden="true" />
          5-a-Day
        </h1>
        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-2.5 py-1.5 sm:px-3 text-sm transition-colors",
                  isActive
                    ? "bg-green-100 text-green-800 font-medium"
                    : "text-muted-foreground hover:bg-gray-100"
                )}
              >
                <item.icon className="size-4" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <form action={signOut} className="sm:ml-2">
            <Button variant="ghost" size="sm" type="submit" className="px-2 sm:px-3">
              Sign out
            </Button>
          </form>
        </div>
      </div>
    </header>
  );
}
