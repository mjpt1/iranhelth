"use client";

import { MapPin, Plus, Clock } from "lucide-react";
import { PanelHeader } from "@/components/panel/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { usePanelLayout } from "@/app/panel/layout";
import { treatmentRequests } from "@/data/mock-data";
import { TreatmentStatusBadge } from "@/components/panel/status-badges";

export default function TreatmentsPage() {
  const { onMenuClick } = usePanelLayout();

  return (
    <>
      <PanelHeader
        title="درخواست‌های درمان"
        subtitle="پیگیری و مدیریت برنامه‌های درمانی"
        onMenuClick={onMenuClick}
      />

      <div className="space-y-6 p-4 lg:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            {treatmentRequests.length} درخواست فعال
          </p>
          <Button>
            <Plus className="h-4 w-4" />
            درخواست درمان جدید
          </Button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {treatmentRequests.map((item) => (
            <Card key={item.id} className="transition-shadow hover:shadow-md">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  <TreatmentStatusBadge status={item.status} />
                </div>

                <div className="mt-3 space-y-2 text-sm text-slate-600">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-emerald-500" />
                    {item.hospital} — {item.city}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-emerald-500" />
                    آخرین به‌روزرسانی: {item.updatedAt}
                  </p>
                </div>

                <div className="mt-4 rounded-xl bg-emerald-50/80 p-3">
                  <p className="text-xs text-slate-500">هزینه تقریبی</p>
                  <p className="text-lg font-bold text-emerald-700">{item.estimatedCost}</p>
                </div>

                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
                    <span>پیشرفت پرونده</span>
                    <span>{item.progress}٪</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-emerald-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-emerald-400 to-emerald-600"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <Button size="sm" className="flex-1">جزئیات</Button>
                  <Button variant="outline" size="sm" className="flex-1">پیام به پزشک</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
