"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Stethoscope,
  HeartPulse,
  FileText,
  MessageSquare,
  User,
  LogOut,
  Leaf,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { userProfile } from "@/data/mock-data";
import { Avatar } from "@/components/ui/avatar";

const navItems = [
  { href: "/panel", label: "داشبورد", icon: LayoutDashboard, exact: true },
  { href: "/panel/consultations", label: "مشاوره‌ها", icon: Stethoscope },
  { href: "/panel/treatments", label: "درخواست‌های درمان", icon: HeartPulse },
  { href: "/panel/documents", label: "مدارک پزشکی", icon: FileText },
  { href: "/panel/messages", label: "پیام‌ها", icon: MessageSquare },
  { href: "/panel/profile", label: "پروفایل", icon: User },
];

interface PanelSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function PanelSidebar({ open, onClose }: PanelSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
        aria-hidden={!open}
      />

      <aside
        className={cn(
          "fixed inset-y-0 start-0 z-50 flex w-72 flex-col border-inline-end border-emerald-800/30 bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 text-white shadow-2xl transition-transform duration-300 lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full rtl:translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between border-b border-emerald-800/40 px-5 py-5">
          <Link href="/panel" className="flex items-center gap-3" onClick={onClose}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 ring-1 ring-emerald-400/30">
              <Leaf className="h-5 w-5 text-emerald-300" />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight">ایران‌هلث</p>
              <p className="text-xs text-emerald-300/80">گردشگری درمانی</p>
            </div>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-emerald-300 hover:bg-emerald-800/50 lg:hidden"
            aria-label="بستن منو"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-emerald-800/40 px-5 py-4">
          <div className="flex items-center gap-3 rounded-xl bg-emerald-800/30 p-3 ring-1 ring-emerald-700/40">
            <Avatar initials={userProfile.avatarInitials} size="md" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{userProfile.name}</p>
              <p className="truncate text-xs text-emerald-300/70">{userProfile.email}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-900/30"
                    : "text-emerald-100/80 hover:bg-emerald-800/40 hover:text-white"
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-emerald-800/40 p-4">
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-emerald-200/70 transition-colors hover:bg-emerald-800/40 hover:text-white"
          >
            <LogOut className="h-5 w-5" />
            خروج از حساب
          </button>
        </div>
      </aside>
    </>
  );
}
