import {
  // Bell, // used by hidden Notices items
  CalendarDays,
  HandHeart,
  Image as ImageIcon,
  // IndianRupee, // used by hidden Donation items
  ScrollText,
  Sparkles,
  Users,
  // Video, // used by hidden Darshan item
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
  // { label: "Darshan", icon: Video }, // hidden for now
  // { label: "Seva", icon: HandHeart }, // hidden for now
  { label: "Events", icon: CalendarDays },
  // { label: "Donations", icon: IndianRupee }, // hidden for now
  { label: "Gallery", icon: ImageIcon },
  // { label: "Notices", icon: Bell }, // hidden for now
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
  // Donation Receipts hidden for now
  // {
    // label: "Donation Receipts",
    // value: "₹84,500",
    // detail: "Recorded this week",
    // trend: "+18%",
    // icon: IndianRupee,
  // },
  {
    label: "Upcoming Events",
    value: "7",
    detail: "Next 14 days",
    trend: "2 today",
    icon: CalendarDays,
  },
];

export const dashboardActions: DashboardAction[] = [
  // { label: "Add Notice", icon: Bell }, // hidden for now
  { label: "Manage Events", icon: CalendarDays },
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
  // Donation receipt activity hidden for now
  // {
    // title: "Donation receipt generated",
    // meta: "Receipt #GS-2048 · ₹5,100",
    // status: "Done",
  // },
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
