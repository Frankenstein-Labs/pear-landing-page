import { Metadata } from "next/types";

import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Teams",
  description: "Create and manage teams inside your organization.",
  canonical: "/dashboard/teams",
});

export default function TeamsPage() {
  return (
    <PagePlaceholder
      title="Teams"
      description="Create and manage teams inside your organization."
    />
  );
}
