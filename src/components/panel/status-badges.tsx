import type { ConsultationStatus, TreatmentStatus } from "@/data/mock-data";
import { statusLabels, treatmentStatusLabels } from "@/data/mock-data";
import { Badge } from "@/components/ui/badge";

const consultationVariants: Record<ConsultationStatus, "warning" | "success" | "secondary" | "danger"> = {
  pending: "warning",
  confirmed: "success",
  completed: "secondary",
  cancelled: "danger",
};

const treatmentVariants: Record<TreatmentStatus, "info" | "warning" | "success" | "default" | "secondary"> = {
  inquiry: "info",
  planning: "warning",
  scheduled: "default",
  "in-progress": "success",
  completed: "secondary",
};

export function ConsultationStatusBadge({ status }: { status: ConsultationStatus }) {
  return <Badge variant={consultationVariants[status]}>{statusLabels[status]}</Badge>;
}

export function TreatmentStatusBadge({ status }: { status: TreatmentStatus }) {
  return <Badge variant={treatmentVariants[status]}>{treatmentStatusLabels[status]}</Badge>;
}
