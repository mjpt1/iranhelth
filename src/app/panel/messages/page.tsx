"use client";

import { Mail, MailOpen, Reply, Search } from "lucide-react";
import { PanelHeader } from "@/components/panel/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePanelLayout } from "@/app/panel/layout";
import { messages } from "@/data/mock-data";
import { cn } from "@/lib/utils";

export default function MessagesPage() {
  const { onMenuClick } = usePanelLayout();
  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <>
      <PanelHeader
        title="پیام‌ها"
        subtitle="ارتباط با پزشکان، بیمارستان‌ها و پشتیبانی"
        onMenuClick={onMenuClick}
      />

      <div className="space-y-6 p-4 lg:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="default">{unreadCount} خوانده‌نشده</Badge>
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              placeholder="جست‌وجو در پیام‌ها..."
              className="h-10 w-full rounded-xl border border-emerald-100 bg-white ps-9 pe-4 text-sm focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 sm:w-72"
            />
          </div>
        </div>

        <div className="grid gap-3">
          {messages.map((msg) => (
            <Card
              key={msg.id}
              className={cn(
                "cursor-pointer transition-shadow hover:shadow-md",
                !msg.read && "border-emerald-200 bg-emerald-50/40"
              )}
            >
              <CardContent className="flex items-start gap-4 p-4">
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                    msg.read ? "bg-slate-100 text-slate-500" : "bg-emerald-100 text-emerald-600"
                  )}
                >
                  {msg.read ? <MailOpen className="h-5 w-5" /> : <Mail className="h-5 w-5" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className={cn("font-semibold", !msg.read ? "text-slate-900" : "text-slate-700")}>
                      {msg.subject}
                    </p>
                    {!msg.read && (
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    )}
                  </div>
                  <p className="text-sm text-emerald-700">{msg.from}</p>
                  <p className="mt-1 truncate text-sm text-slate-500">{msg.preview}</p>
                  <p className="mt-2 text-xs text-slate-400">{msg.date}</p>
                </div>
                <Button variant="ghost" size="sm" className="shrink-0">
                  <Reply className="h-4 w-4" />
                  پاسخ
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
