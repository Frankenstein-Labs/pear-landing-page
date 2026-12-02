import {
  BarChart3,
  Building2,
  CreditCard,
  FileText,
  Gauge,
  KeyRound,
  Plug,
  Settings,
  ShieldCheck,
  User,
  UserPlus,
  Users,
} from "lucide-react";

import type { NavGroup } from "@/types/nav";

export const navGroups: NavGroup[] = [
  {
    label: "ORGANIZATION",
    items: [
      {
        title: "Organization",
        url: "/dashboard/organization",
        icon: Building2,
      },
      {
        title: "Teams",
        url: "/dashboard/teams",
        icon: Users,
      },
      {
        title: "Members",
        url: "/dashboard/members",
        icon: UserPlus,
      },
      {
        title: "Roles & Permissions",
        url: "/dashboard/roles",
        icon: ShieldCheck,
      },
    ],
  },
  {
    label: "BILLING & RESOURCES",
    items: [
      {
        title: "Usage & Consumption",
        url: "/dashboard/usage",
        icon: BarChart3,
      },
      {
        title: "Billing & Subscriptions",
        url: "/dashboard/billing",
        icon: CreditCard,
      },
      {
        title: "Invoices",
        url: "/dashboard/invoices",
        icon: FileText,
      },
      {
        title: "Usage Limits & Quotas",
        url: "/dashboard/limits",
        icon: Gauge,
      },
    ],
  },
  {
    label: "PLATFORM",
    items: [
      {
        title: "Integrations",
        url: "/dashboard/integrations",
        icon: Plug,
      },
      {
        title: "API Keys",
        url: "/dashboard/api-keys",
        icon: KeyRound,
      },
      {
        title: "Settings",
        url: "/dashboard/settings",
        icon: Settings,
      },
      {
        title: "Profile",
        url: "/dashboard/profile",
        icon: User,
      },
    ],
  },
];
