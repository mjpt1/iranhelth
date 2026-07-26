import { LucideIcon, TrendingDown, TrendingUp, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { toPersianDigits } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number;
  change: string;
  trend: "up" | "down" | "neutral";
  icon: LucideIcon;
}

const trendConfig = {
  up: { icon: TrendingUp, className: "text-emerald-600 bg-emerald-50" },
  down: { icon: TrendingDown, className: "text-red-600 bg-red-50" },
  neutral: { icon: Minus, className: "text-slate-500 bg-slate-50" },
};

export function StatCard({ label, value, change, trend, icon: Icon }: StatCardProps) {
  const TrendIcon = trendConfig[trend].icon;

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Icon className="h-5 w-5" />
          </div>
          <div className={cn("flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium", trendConfig[trend].className)}>
            <TrendIcon className="h-3 w-3" />
            {change}
          </div>
        </div>
        <div className="mt-4">
          <p className="text-2xl font-bold text-slate-900">{toPersianDigits(value)}</p>
          <p className="mt-1 text-sm text-slate-500">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}
