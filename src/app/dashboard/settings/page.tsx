import { Metadata } from "next/types";

import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Settings",
  description: "Configure workspace preferences and security.",
  canonical: "/dashboard/settings",
});

export default function SettingsPage() {
  return (
    <PagePlaceholder
      title="Settings"
      description="Configure workspace preferences and security."
    />
  );
}
