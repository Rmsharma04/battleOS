import {
  ClipboardList,
  Gavel,
  LayoutDashboard,
  Mic2,
  Settings,
  Trophy,
} from "lucide-react";

export const WORKSPACE_NAV = [
  {
    id: "overview",
    label: "Overview",
    path: "overview",
    icon: LayoutDashboard,
  },
  {
    id: "registration",
    label: "Registration",
    path: "registration",
    icon: ClipboardList,
  },
  {
    id: "stage",
    label: "Stage",
    path: "stage",
    icon: Mic2,
  },
  {
    id: "judges",
    label: "Judges",
    path: "judges",
    icon: Gavel,
  },
  {
    id: "results",
    label: "Results",
    path: "results",
    icon: Trophy,
  },
  {
    id: "settings",
    label: "Settings",
    path: "settings",
    icon: Settings,
  },
];
