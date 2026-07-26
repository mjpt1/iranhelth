export type ConsultationStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type TreatmentStatus = "inquiry" | "planning" | "scheduled" | "in-progress" | "completed";

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  nationalId: string;
  city: string;
  country: string;
  avatarInitials: string;
  memberSince: string;
}

export interface DashboardStat {
  label: string;
  value: number;
  change: string;
  trend: "up" | "down" | "neutral";
}

export interface Consultation {
  id: string;
  specialty: string;
  doctor: string;
  hospital: string;
  city: string;
  date: string;
  time: string;
  status: ConsultationStatus;
  type: "online" | "in-person";
}

export interface TreatmentRequest {
  id: string;
  title: string;
  hospital: string;
  city: string;
  estimatedCost: string;
  status: TreatmentStatus;
  updatedAt: string;
  progress: number;
}

export interface Document {
  id: string;
  name: string;
  category: string;
  uploadedAt: string;
  size: string;
}

export interface Message {
  id: string;
  from: string;
  subject: string;
  preview: string;
  date: string;
  read: boolean;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "consultation" | "document" | "message" | "treatment";
}

export const userProfile: UserProfile = {
  name: "سارا احمدی",
  email: "sara.ahmadi@email.com",
  phone: "۰۹۱۲۱۲۳۴۵۶۷",
  nationalId: "۰۰۱۲۳۴۵۶۷۸",
  city: "تهران",
  country: "ایران",
  avatarInitials: "سا",
  memberSince: "۱۴۰۳/۰۸/۱۲",
};

export const dashboardStats: DashboardStat[] = [
  { label: "درخواست‌های درمان", value: 3, change: "+۱ این ماه", trend: "up" },
  { label: "مشاوره‌های فعال", value: 2, change: "۱ در انتظار", trend: "neutral" },
  { label: "مدارک پزشکی", value: 8, change: "+۲ جدید", trend: "up" },
  { label: "پیام‌های خوانده‌نشده", value: 4, change: "۲ امروز", trend: "neutral" },
];

export const consultations: Consultation[] = [
  {
    id: "c1",
    specialty: "جراحی زیبایی",
    doctor: "دکتر مریم رضایی",
    hospital: "بیمارستان پارس",
    city: "تهران",
    date: "۱۴۰۵/۰۵/۰۲",
    time: "۱۰:۳۰",
    status: "confirmed",
    type: "online",
  },
  {
    id: "c2",
    specialty: "قلب و عروق",
    doctor: "دکتر علی محمدی",
    hospital: "مرکز قلب ایران",
    city: "اصفهان",
    date: "۱۴۰۵/۰۵/۰۸",
    time: "۱۴:۰۰",
    status: "pending",
    type: "in-person",
  },
  {
    id: "c3",
    specialty: "ارتوپدی",
    doctor: "دکتر حسین کریمی",
    hospital: "بیمارستان شهید رجایی",
    city: "شیراز",
    date: "۱۴۰۵/۰۴/۲۰",
    time: "۰۹:۰۰",
    status: "completed",
    type: "in-person",
  },
];

export const treatmentRequests: TreatmentRequest[] = [
  {
    id: "t1",
    title: "رینوپلاستی (جراحی بینی)",
    hospital: "بیمارستان پارس",
    city: "تهران",
    estimatedCost: "۴۵۰,۰۰۰,۰۰۰ تومان",
    status: "planning",
    updatedAt: "۱۴۰۵/۰۴/۲۸",
    progress: 45,
  },
  {
    id: "t2",
    title: "درمان ناباروری (IVF)",
    hospital: "مرکز درمان ناباروری سپهر",
    city: "اصفهان",
    estimatedCost: "۸۰,۰۰۰,۰۰۰ تومان",
    status: "inquiry",
    updatedAt: "۱۴۰۵/۰۴/۲۵",
    progress: 15,
  },
  {
    id: "t3",
    title: "آنژیوپلاستی",
    hospital: "مرکز قلب ایران",
    city: "تهران",
    estimatedCost: "۱۲۰,۰۰۰,۰۰۰ تومان",
    status: "scheduled",
    updatedAt: "۱۴۰۵/۰۴/۱۸",
    progress: 70,
  },
];

export const documents: Document[] = [
  { id: "d1", name: "گزارش MRI زانو", category: "تصویربرداری", uploadedAt: "۱۴۰۵/۰۴/۲۲", size: "۲.۴ MB" },
  { id: "d2", name: "آزمایش خون کامل", category: "آزمایشگاه", uploadedAt: "۱۴۰۵/۰۴/۲۰", size: "۱.۱ MB" },
  { id: "d3", name: "نوار قلب", category: "قلب", uploadedAt: "۱۴۰۵/۰۴/۱۵", size: "۸۵۰ KB" },
  { id: "d4", name: "رادیوگرافی قفسه سینه", category: "تصویربرداری", uploadedAt: "۱۴۰۵/۰۴/۱۰", size: "۱.۸ MB" },
];

export const messages: Message[] = [
  {
    id: "m1",
    from: "تیم پشتیبانی ایران‌هلث",
    subject: "تأیید زمان مشاوره",
    preview: "زمان مشاوره آنلاین شما با دکتر رضایی تأیید شد...",
    date: "۱۴۰۵/۰۴/۳۰",
    read: false,
  },
  {
    id: "m2",
    from: "بیمارستان پارس",
    subject: "برنامه درمان پیشنهادی",
    preview: "برنامه درمانی و هزینه‌های تقریبی برای شما ارسال شد...",
    date: "۱۴۰۵/۰۴/۲۸",
    read: false,
  },
  {
    id: "m3",
    from: "دکتر علی محمدی",
    subject: "پاسخ به سوالات پزشکی",
    preview: "با سلام، در پاسخ به سوالات شما درباره...",
    date: "۱۴۰۵/۰۴/۲۵",
    read: true,
  },
];

export const recentActivities: Activity[] = [
  {
    id: "a1",
    title: "مشاوره آنلاین تأیید شد",
    description: "جراحی زیبایی — دکتر مریم رضایی",
    time: "۲ ساعت پیش",
    type: "consultation",
  },
  {
    id: "a2",
    title: "مدرک جدید آپلود شد",
    description: "گزارش MRI زانو",
    time: "دیروز",
    type: "document",
  },
  {
    id: "a3",
    title: "برنامه درمان به‌روز شد",
    description: "رینوپلاستی — پیشرفت ۴۵٪",
    time: "۳ روز پیش",
    type: "treatment",
  },
  {
    id: "a4",
    title: "پیام جدید از پشتیبانی",
    description: "تأیید زمان مشاوره",
    time: "۵ روز پیش",
    type: "message",
  },
];

export const statusLabels: Record<ConsultationStatus, string> = {
  pending: "در انتظار",
  confirmed: "تأیید شده",
  completed: "انجام شده",
  cancelled: "لغو شده",
};

export const treatmentStatusLabels: Record<TreatmentStatus, string> = {
  inquiry: "استعلام",
  planning: "برنامه‌ریزی",
  scheduled: "زمان‌بندی شده",
  "in-progress": "در حال انجام",
  completed: "تکمیل شده",
};
