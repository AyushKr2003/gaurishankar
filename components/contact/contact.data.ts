import { Clapperboard, Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";

import type { ContactDetail, SocialLink } from "./contact.types";

export const templeAddress =
  "Shri GauriShankar Baikunthnath Dham, Temple Campus";

export const contactDetails: ContactDetail[] = [
  {
    label: "Contact Number",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
    icon: Phone,
  },
  {
    label: "Email ID",
    value: "contact@example.com",
    href: "mailto:contact@example.com",
    icon: Mail,
  },
  {
    label: "Temple Address",
    value: templeAddress,
    href: "https://www.google.com/maps/search/?api=1&query=Shri%20GauriShankar%20Baikunthnath%20Dham",
    icon: MapPin,
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: Globe,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: Share2,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: Clapperboard,
  },
];

export const googleMapEmbedSrc =
  "https://www.google.com/maps?q=Shri%20GauriShankar%20Baikunthnath%20Dham&output=embed";
