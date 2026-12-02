"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

const sectionTitles: Record<string, string> = {
  "/dashboard/organization": "Organization",
  "/dashboard/teams": "Teams",
  "/dashboard/members": "Members",
  "/dashboard/roles": "Roles & Permissions",
  "/dashboard/usage": "Usage & Consumption",
  "/dashboard/billing": "Billing & Subscriptions",
  "/dashboard/invoices": "Invoices",
  "/dashboard/limits": "Usage Limits & Quotas",
  "/dashboard/integrations": "Integrations",
  "/dashboard/api-keys": "API Keys",
  "/dashboard/settings": "Settings",
  "/dashboard/profile": "Profile",
};

export function DashboardHeader() {
  const pathname = usePathname();
  const title = sectionTitles[pathname] ?? "Dashboard";

  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <h1 className="text-sm font-medium">{title}</h1>
      <div className="ml-auto">
        <Button asChild variant="ghost" size="sm">
          <Link href="/">Back to site</Link>
        </Button>
      </div>
    </header>
  );
}
