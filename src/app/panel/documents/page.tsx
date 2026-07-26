"use client";

import { FileText, Upload, Download, Trash2, FolderOpen } from "lucide-react";
import { PanelHeader } from "@/components/panel/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePanelLayout } from "@/app/panel/layout";
import { documents } from "@/data/mock-data";

export default function DocumentsPage() {
  const { onMenuClick } = usePanelLayout();

  return (
    <>
      <PanelHeader
        title="مدارک پزشکی"
        subtitle="آپلود و مدیریت پرونده‌های پزشکی"
        onMenuClick={onMenuClick}
      />

      <div className="space-y-6 p-4 lg:p-8">
        <Card className="border-dashed border-2 border-emerald-200 bg-emerald-50/30">
          <CardContent className="flex flex-col items-center justify-center gap-3 py-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
              <Upload className="h-7 w-7" />
            </div>
            <div>
              <p className="font-semibold text-slate-900">آپلود مدرک جدید</p>
              <p className="mt-1 text-sm text-slate-500">
                فایل PDF، JPG یا PNG — حداکثر ۱۰ مگابایت
              </p>
            </div>
            <Button>
              <Upload className="h-4 w-4" />
              انتخاب فایل
            </Button>
          </CardContent>
        </Card>

        <div className="grid gap-3">
          {documents.map((doc) => (
            <Card key={doc.id} className="transition-shadow hover:shadow-md">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-slate-900">{doc.name}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <Badge variant="secondary">{doc.category}</Badge>
                    <span>{doc.uploadedAt}</span>
                    <span>{doc.size}</span>
                  </div>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button variant="ghost" size="icon" aria-label="دانلود">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" aria-label="حذف">
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-slate-50">
          <CardContent className="flex items-center gap-4 p-5">
            <FolderOpen className="h-8 w-8 text-emerald-600" />
            <div>
              <p className="font-medium text-slate-900">پوشه‌های پیشنهادی</p>
              <p className="text-sm text-slate-500">
                آزمایشگاه، تصویربرداری، نسخه‌ها و گزارش پزشک
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
