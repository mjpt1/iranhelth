"use client";

import { Bell, Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { userProfile } from "@/data/mock-data";
import { Avatar } from "@/components/ui/avatar";

interface PanelHeaderProps {
  title: string;
  subtitle?: string;
  onMenuClick: () => void;
}

export function PanelHeader({ title, subtitle, onMenuClick }: PanelHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-emerald-100/80 bg-white/80 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-4 py-4 lg:px-8">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onMenuClick}
            aria-label="باز کردن منو"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-slate-900">{title}</h1>
            {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative hidden sm:block">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              placeholder="جست‌وجو..."
              className="h-10 w-48 rounded-xl border border-emerald-100 bg-emerald-50/50 ps-9 pe-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 lg:w-64"
            />
          </div>

          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute end-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" />
          </Button>

          <div className="hidden items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50/50 px-3 py-1.5 sm:flex">
            <Avatar initials={userProfile.avatarInitials} size="sm" />
            <span className="text-sm font-medium text-slate-700">{userProfile.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
