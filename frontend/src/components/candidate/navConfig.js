import {
  Bell,
  Bookmark,
  Briefcase,
  ClipboardList,
  FileText,
  LayoutDashboard,
  UserRound,
} from "lucide-react";

// Items without `to` have no route yet; they render as disabled "Soon" entries.
export const NAV_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/candidate/dashboard" },
  { label: "Browse Jobs", icon: Briefcase },
  { label: "My Applications", icon: ClipboardList },
  { label: "Saved Jobs", icon: Bookmark },
  { label: "My Resume", icon: FileText },
  { label: "Profile Settings", icon: UserRound },
  { label: "Notifications", icon: Bell },
];
