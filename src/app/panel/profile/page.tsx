"use client";

import { Mail, Phone, MapPin, Shield, Save } from "lucide-react";
import { PanelHeader } from "@/components/panel/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { usePanelLayout } from "@/app/panel/layout";
import { userProfile } from "@/data/mock-data";

export default function ProfilePage() {
  const { onMenuClick } = usePanelLayout();

  return (
    <>
      <PanelHeader
        title="پروفایل"
        subtitle="اطلاعات شخصی و تنظیمات حساب کاربری"
        onMenuClick={onMenuClick}
      />

      <div className="space-y-6 p-4 lg:p-8">
        <Card>
          <CardContent className="flex flex-col items-center gap-4 p-6 sm:flex-row sm:items-start">
            <Avatar initials={userProfile.avatarInitials} size="lg" />
            <div className="text-center sm:text-start">
              <h2 className="text-xl font-bold text-slate-900">{userProfile.name}</h2>
              <p className="text-sm text-slate-500">عضو از {userProfile.memberSince}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                <Button variant="outline" size="sm">تغییر تصویر</Button>
                <Button variant="secondary" size="sm">تغییر رمز عبور</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>اطلاعات شخصی</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">نام و نام خانوادگی</label>
                <input
                  type="text"
                  defaultValue={userProfile.name}
                  className="h-10 w-full rounded-xl border border-emerald-100 bg-white px-3 text-sm focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">کد ملی</label>
                <input
                  type="text"
                  defaultValue={userProfile.nationalId}
                  dir="ltr"
                  className="h-10 w-full rounded-xl border border-emerald-100 bg-white px-3 text-sm focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">شهر</label>
                  <input
                    type="text"
                    defaultValue={userProfile.city}
                    className="h-10 w-full rounded-xl border border-emerald-100 bg-white px-3 text-sm focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">کشور</label>
                  <input
                    type="text"
                    defaultValue={userProfile.country}
                    className="h-10 w-full rounded-xl border border-emerald-100 bg-white px-3 text-sm focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>اطلاعات تماس</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
                  <Mail className="h-4 w-4 text-emerald-500" />
                  ایمیل
                </label>
                <input
                  type="email"
                  defaultValue={userProfile.email}
                  dir="ltr"
                  className="h-10 w-full rounded-xl border border-emerald-100 bg-white px-3 text-sm focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
                  <Phone className="h-4 w-4 text-emerald-500" />
                  موبایل
                </label>
                <input
                  type="tel"
                  defaultValue={userProfile.phone}
                  dir="ltr"
                  className="h-10 w-full rounded-xl border border-emerald-100 bg-white px-3 text-sm focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
                  <MapPin className="h-4 w-4 text-emerald-500" />
                  آدرس
                </label>
                <textarea
                  rows={3}
                  placeholder="آدرس کامل محل سکونت"
                  className="w-full rounded-xl border border-emerald-100 bg-white px-3 py-2 text-sm focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-emerald-600" />
              حریم خصوصی و امنیت
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            {[
              "اعلان ایمیل برای مشاوره‌های جدید",
              "اعلان پیامکی برای تأیید نوبت",
              "اشتراک‌گذاری مدارک با پزشک معالج",
            ].map((label) => (
              <label key={label} className="flex cursor-pointer items-center gap-3 rounded-xl border border-emerald-50 p-3 hover:bg-emerald-50/50">
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 rounded border-emerald-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span className="text-sm text-slate-700">{label}</span>
              </label>
            ))}
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button size="lg">
            <Save className="h-4 w-4" />
            ذخیره تغییرات
          </Button>
        </div>
      </div>
    </>
  );
}
