import Link from "next/link";
import { Leaf, ArrowLeft, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-teal-50 px-4">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/30">
          <Leaf className="h-8 w-8" />
        </div>

        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          ایران‌هلث
        </h1>
        <p className="mt-2 text-lg text-emerald-700">
          پلتفرم جامع گردشگری درمانی ایران
        </p>
        <p className="mt-4 text-slate-600">
          معرفی خدمات پزشکی، جست‌وجوی درمان و فرم مشاوره — وب‌اپلیکیشن در حال ساخت
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/panel">
            <Button size="lg" className="w-full sm:w-auto">
              <LayoutDashboard className="h-5 w-5" />
              ورود به پنل کاربری
            </Button>
          </Link>
        </div>

        <p className="mt-6 text-sm text-slate-400">
          فاز اول: پنل کاربری — پس از تأیید شما، سایت اصلی تکمیل می‌شود
        </p>
      </div>

      <div className="absolute bottom-6 flex items-center gap-1 text-xs text-slate-400">
        <ArrowLeft className="h-3 w-3" />
        نسخه آزمایشی
      </div>
    </div>
  );
}
