import type { Metadata } from "next";

import { AdminDashboard } from "@/components/dashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard | Shri GauriShankar Temple",
  description:
    "Admin overview for Shri GauriShankar Temple operations, seva, darshan, donations, and notices.",
};

export default function DashboardPage() {
  return <AdminDashboard />;
}
