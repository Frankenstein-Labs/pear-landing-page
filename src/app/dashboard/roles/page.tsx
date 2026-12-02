import { Metadata } from "next/types";

import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Roles & Permissions",
  description: "Define roles and granular permissions.",
  canonical: "/dashboard/roles",
});

export default function RolesPage() {
  return (
    <PagePlaceholder
      title="Roles & Permissions"
      description="Define roles and granular permissions."
    />
  );
}
