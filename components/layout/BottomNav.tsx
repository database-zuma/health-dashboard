"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, Activity, User, Droplets, Moon } from "lucide-react";

const navItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/activity", icon: Activity, label: "Activity" },
  { href: "/hydration", icon: Droplets, label: "Water" },
  { href: "/sleep", icon: Moon, label: "Sleep" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-lg border-t-[3px] border-card-border">
      <div
        className="flex justify-around items-center h-16"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 w-16 py-1 transition-colors ${
                isActive ? "text-salmon" : "text-text-muted hover:text-text-secondary"
              }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              <span className="text-[10px] font-medium">{item.label}</span>
              {isActive && (
                <div className="absolute bottom-[env(safe-area-inset-bottom)] h-[3px] w-8 bg-salmon rounded-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
