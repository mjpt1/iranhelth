"use client";

import { Calendar, MapPin, Video, Building2, Plus } from "lucide-react";
import { PanelHeader } from "@/components/panel/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePanelLayout } from "@/app/panel/layout";
import { consultations } from "@/data/mock-data";
import { ConsultationStatusBadge } from "@/components/panel/status-badges";

export default function ConsultationsPage() {
  const { onMenuClick } = usePanelLayout();

  return (
    <>
      <PanelHeader
        title="مشاوره‌ها"
        subtitle="مدیریت جلسات مشاوره پزشکی"
        onMenuClick={onMenuClick}
      />

      <div className="space-y-6 p-4 lg:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            {consultations.length} مشاوره ثبت شده
          </p>
          <Button>
            <Plus className="h-4 w-4" />
            درخواست مشاوره جدید
          </Button>
        </div>

        <div className="grid gap-4">
          {consultations.map((item) => (
            <Card key={item.id} className="transition-shadow hover:shadow-md">
              <CardContent className="p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                      {item.type === "online" ? (
                        <Video className="h-6 w-6" />
                      ) : (
                        <Building2 className="h-6 w-6" />
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold text-slate-900">{item.specialty}</h3>
                        <ConsultationStatusBadge status={item.status} />
                      </div>
                      <p className="mt-1 text-slate-600">{item.doctor}</p>
                      <p className="text-sm text-slate-500">{item.hospital}</p>
                      <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4 text-emerald-500" />
                          {item.city}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4 text-emerald-500" />
                          {item.date} — {item.time}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant={item.type === "online" ? "info" : "secondary"}>
                      {item.type === "online" ? "مشاوره آنلاین" : "مشاوره حضوری"}
                    </Badge>
                    {item.status === "confirmed" && (
                      <Button size="sm">ورود به جلسه</Button>
                    )}
                    {item.status === "pending" && (
                      <Button variant="outline" size="sm">پیگیری</Button>
                    )}
                    {item.status === "completed" && (
                      <Button variant="secondary" size="sm">مشاهده گزارش</Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
