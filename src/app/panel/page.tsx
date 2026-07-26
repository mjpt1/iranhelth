"use client";

import Link from "next/link";
import {
  HeartPulse,
  Stethoscope,
  FileText,
  MessageSquare,
  ArrowLeft,
  Calendar,
  Activity,
} from "lucide-react";
import { PanelHeader } from "@/components/panel/header";
import { StatCard } from "@/components/panel/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePanelLayout } from "@/app/panel/layout";
import {
  dashboardStats,
  consultations,
  treatmentRequests,
  recentActivities,
  userProfile,
} from "@/data/mock-data";
import { ConsultationStatusBadge, TreatmentStatusBadge } from "@/components/panel/status-badges";

const statIcons = [HeartPulse, Stethoscope, FileText, MessageSquare];

const activityIcons = {
  consultation: Stethoscope,
  document: FileText,
  message: MessageSquare,
  treatment: HeartPulse,
};

export default function PanelDashboardPage() {
  const { onMenuClick } = usePanelLayout();

  return (
    <>
      <PanelHeader
        title={`سلام، ${userProfile.name.split(" ")[0]}`}
        subtitle="به پنل کاربری ایران‌هلث خوش آمدید"
        onMenuClick={onMenuClick}
      />

      <div className="space-y-6 p-4 lg:p-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} icon={statIcons[i]} />
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <div>
                <CardTitle>مشاوره‌های پیش‌رو</CardTitle>
                <p className="text-sm text-slate-500">نزدیک‌ترین جلسات مشاوره شما</p>
              </div>
              <Link href="/panel/consultations">
                <Button variant="outline" size="sm">مشاهده همه</Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {consultations.slice(0, 2).map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 rounded-xl border border-emerald-50 bg-emerald-50/30 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <Stethoscope className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{item.specialty}</p>
                      <p className="text-sm text-slate-600">{item.doctor}</p>
                      <p className="text-xs text-slate-500">
                        {item.hospital} — {item.city}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                    <ConsultationStatusBadge status={item.status} />
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.date} — {item.time}
                    </div>
                    <Badge variant={item.type === "online" ? "info" : "secondary"}>
                      {item.type === "online" ? "آنلاین" : "حضوری"}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>فعالیت‌های اخیر</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              {recentActivities.map((activity) => {
                const Icon = activityIcons[activity.type];
                return (
                  <div key={activity.id} className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-900">{activity.title}</p>
                      <p className="truncate text-xs text-slate-500">{activity.description}</p>
                      <p className="mt-0.5 text-xs text-emerald-600">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <div>
              <CardTitle>درخواست‌های درمان</CardTitle>
              <p className="text-sm text-slate-500">وضعیت پیگیری درمان‌های شما</p>
            </div>
            <Link href="/panel/treatments">
              <Button variant="outline" size="sm">مشاهده همه</Button>
            </Link>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-emerald-100 text-start text-slate-500">
                    <th className="pb-3 pe-4 font-medium">درمان</th>
                    <th className="pb-3 pe-4 font-medium">بیمارستان</th>
                    <th className="pb-3 pe-4 font-medium">هزینه تقریبی</th>
                    <th className="pb-3 pe-4 font-medium">وضعیت</th>
                    <th className="pb-3 font-medium">پیشرفت</th>
                  </tr>
                </thead>
                <tbody>
                  {treatmentRequests.map((item) => (
                    <tr key={item.id} className="border-b border-emerald-50 last:border-0">
                      <td className="py-4 pe-4 font-medium text-slate-900">{item.title}</td>
                      <td className="py-4 pe-4 text-slate-600">
                        {item.hospital}
                        <span className="block text-xs text-slate-400">{item.city}</span>
                      </td>
                      <td className="py-4 pe-4 text-slate-600">{item.estimatedCost}</td>
                      <td className="py-4 pe-4">
                        <TreatmentStatusBadge status={item.status} />
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 overflow-hidden rounded-full bg-emerald-100">
                            <div
                              className="h-full rounded-full bg-emerald-500 transition-all"
                              style={{ width: `${item.progress}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-500">{item.progress}٪</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="border-emerald-200 bg-gradient-to-br from-emerald-600 to-emerald-700 text-white">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-lg font-bold">درخواست مشاوره جدید</p>
                <p className="mt-1 text-sm text-emerald-100">
                  با متخصصان برتر ایران مشاوره بگیرید
                </p>
              </div>
              <Button variant="secondary" className="shrink-0 bg-white text-emerald-700 hover:bg-emerald-50">
                <Activity className="h-4 w-4" />
                شروع
              </Button>
            </CardContent>
          </Card>

          <Card className="border-dashed border-emerald-200">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-lg font-bold text-slate-900">بازگشت به سایت</p>
                <p className="mt-1 text-sm text-slate-500">
                  جست‌وجوی درمان و خدمات پزشکی
                </p>
              </div>
              <Link href="/">
                <Button variant="outline">
                  <ArrowLeft className="h-4 w-4" />
                  سایت اصلی
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
