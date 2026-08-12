import {
  Bell,
  CalendarDays,
  HandHeart,
  Image as ImageIcon,
  IndianRupee,
  ScrollText,
  Sparkles,
  Users,
  Video,
} from "lucide-react";

import type {
  DashboardAction,
  DashboardMetric,
  DashboardNavItem,
  DashboardTask,
  RecentActivity,
} from "./dashboard.types";

export const dashboardNavItems: DashboardNavItem[] = [
  { label: "Overview", icon: ScrollText, isActive: true },
  { label: "Shringar", icon: Sparkles },
  { label: "Darshan", icon: Video },
  { label: "Seva", icon: HandHeart },
  { label: "Donations", icon: IndianRupee },
  { label: "Gallery", icon: ImageIcon },
  { label: "Notices", icon: Bell },
];

export const dashboardMetrics: DashboardMetric[] = [
  {
    label: "Today's Darshan",
    value: "1,248",
    detail: "Live and on-campus visitors",
    trend: "+12%",
    icon: Users,
  },
  {
    label: "Seva Requests",
    value: "36",
    detail: "Pending priest confirmation",
    trend: "8 urgent",
    icon: HandHeart,
  },
  {
    label: "Donation Receipts",
    value: "₹84,500",
    detail: "Recorded this week",
    trend: "+18%",
    icon: IndianRupee,
  },
  {
    label: "Upcoming Events",
    value: "7",
    detail: "Next 14 days",
    trend: "2 today",
    icon: CalendarDays,
  },
];

export const dashboardActions: DashboardAction[] = [
  { label: "Add Notice", icon: Bell },
  { label: "Update Aarti Time", icon: CalendarDays },
  { label: "Upload Gallery", icon: ImageIcon },
  { label: "Review Seva", icon: ScrollText },
];

export const recentActivities: RecentActivity[] = [
  {
    title: "Rudrabhishek seva request",
    meta: "Amit Sharma · 10:30 AM",
    status: "Pending",
  },
  {
    title: "Gallery photos added",
    meta: "9 images · Homepage gallery",
    status: "Published",
  },
  {
    title: "Donation receipt generated",
    meta: "Receipt #GS-2048 · ₹5,100",
    status: "Done",
  },
  {
    title: "Evening aarti stream checked",
    meta: "Live Darshan · YouTube feed",
    status: "Healthy",
  },
];

export const dashboardTasks: DashboardTask[] = [
  {
    title: "Verify today evening aarti timing",
    owner: "Temple office",
    due: "Today",
  },
  {
    title: "Approve guest book submissions",
    owner: "Admin team",
    due: "Tomorrow",
  },
  {
    title: "Prepare Monday prasad notice",
    owner: "Trust seva",
    due: "Aug 12",
  },
];
