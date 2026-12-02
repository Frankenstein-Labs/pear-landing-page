import { Metadata } from "next/types";

import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Organization",
  description: "Manage your organization profile, branding and defaults.",
  canonical: "/dashboard/organization",
});

export default function OrganizationPage() {
  return (
    <PagePlaceholder
      title="Organization"
      description="Manage your organization profile, branding and defaults."
    />
  );
}
