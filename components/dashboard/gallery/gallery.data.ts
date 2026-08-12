import {
  FolderOpen,
  HardDrive,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";

export type AdminGalleryItem = {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  uploadedAt: string;
  fileSize: string;
  status: "Published" | "Draft";
};

export const galleryCategories = [
  "All",
  "Daily Aarti",
  "Festivals",
  "Shringar & Darshan",
  "Temple Premises",
  "Events",
];

export const galleryMetrics = [
  {
    label: "Total Photos",
    value: "42",
    detail: "12 added this month",
    icon: ImageIcon,
  },
  {
    label: "Categories",
    value: "5 Active",
    detail: "Daily & Festival tags",
    icon: FolderOpen,
  },
  {
    label: "Storage Used",
    value: "18.4 MB",
    detail: "Optimized WebP format",
    icon: HardDrive,
  },
  {
    label: "Status",
    value: "Live",
    detail: "Publicly visible on website",
    icon: Sparkles,
  },
];

export const initialMockGalleryItems: AdminGalleryItem[] = [
  {
    id: "gal-1",
    title: "Maha Shivratri Evening Aarti",
    category: "Festivals",
    imageUrl: "https://images.unsplash.com/photo-1609345635656-921078982ad1?q=80&w=800&auto=format&fit=crop",
    uploadedAt: "Aug 10, 2026",
    fileSize: "1.2 MB",
    status: "Published",
  },
  {
    id: "gal-2",
    title: "Shri GauriShankar Main Sanctum Shringar",
    category: "Shringar & Darshan",
    imageUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop",
    uploadedAt: "Aug 11, 2026",
    fileSize: "2.4 MB",
    status: "Published",
  },
  {
    id: "gal-3",
    title: "Morning Pushpa Swagat & Prarthana",
    category: "Daily Aarti",
    imageUrl: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=800&auto=format&fit=crop",
    uploadedAt: "Aug 09, 2026",
    fileSize: "1.8 MB",
    status: "Published",
  },
  {
    id: "gal-4",
    title: "Temple Outer Courtyard at Sunset",
    category: "Temple Premises",
    imageUrl: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?q=80&w=800&auto=format&fit=crop",
    uploadedAt: "Aug 08, 2026",
    fileSize: "3.1 MB",
    status: "Published",
  },
  {
    id: "gal-5",
    title: "Rudrabhishek Puja Special Samagri",
    category: "Events",
    imageUrl: "https://images.unsplash.com/photo-1620052581237-5d36667be337?q=80&w=800&auto=format&fit=crop",
    uploadedAt: "Aug 07, 2026",
    fileSize: "950 KB",
    status: "Published",
  },
  {
    id: "gal-6",
    title: "Bhasma Aarti Devotee Darshan",
    category: "Daily Aarti",
    imageUrl: "https://images.unsplash.com/photo-1609345635656-921078982ad1?q=80&w=800&auto=format&fit=crop",
    uploadedAt: "Aug 05, 2026",
    fileSize: "1.5 MB",
    status: "Published",
  },
];
