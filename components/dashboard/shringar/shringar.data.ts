import { Calendar, HardDrive, Sparkles } from "lucide-react";

export type AdminShringarItem = {
  id: string;
  title: string;
  imageUrl: string;
  uploadedAt: string;
  status: "Live" | "Draft";
};

export const shringarMetrics = [
  {
    label: "Total Shringar Photos",
    value: "12",
    detail: "Recorded in database",
    icon: Sparkles,
  },
  {
    label: "Latest Shringar",
    value: "Today 5:00 AM",
    detail: "Maha Aarti Shringar",
    icon: Calendar,
  },
  {
    label: "Public Darshan Status",
    value: "Active",
    detail: "Visible on website",
    icon: HardDrive,
  },
];

export const initialMockShringarItems: AdminShringarItem[] = [
  {
    id: "shringar-1",
    title: "Maha Shivratri Special Divya Shringar",
    imageUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop",
    uploadedAt: "Today, 5:00 AM",
    status: "Live",
  },
  {
    id: "shringar-2",
    title: "Morning Swarna Pushpa Shringar",
    imageUrl: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=800&auto=format&fit=crop",
    uploadedAt: "Yesterday, 6:30 AM",
    status: "Live",
  },
  {
    id: "shringar-3",
    title: "Somvar Bhasma Aarti Shringar",
    imageUrl: "https://images.unsplash.com/photo-1609345635656-921078982ad1?q=80&w=800&auto=format&fit=crop",
    uploadedAt: "Aug 10, 2026",
    status: "Live",
  },
  {
    id: "shringar-4",
    title: "Evening Chandan Alankar Shringar",
    imageUrl: "https://images.unsplash.com/photo-1620052581237-5d36667be337?q=80&w=800&auto=format&fit=crop",
    uploadedAt: "Aug 09, 2026",
    status: "Live",
  },
];
