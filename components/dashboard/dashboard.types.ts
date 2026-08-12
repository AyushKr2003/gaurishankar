import type { LucideIcon } from "lucide-react";

export type DashboardNavItem = {
  label: string;
  icon: LucideIcon;
  isActive?: boolean;
};

export type DashboardMetric = {
  label: string;
  value: string;
  detail: string;
  trend: string;
  icon: LucideIcon;
};

export type DashboardAction = {
  label: string;
  icon: LucideIcon;
};

export type RecentActivity = {
  title: string;
  meta: string;
  status: string;
};

export type DashboardTask = {
  title: string;
  owner: string;
  due: string;
};
