import { Metadata } from "next/types";

import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Usage Limits & Quotas",
  description: "Set spending limits and quotas per member or team.",
  canonical: "/dashboard/limits",
});

export default function LimitsPage() {
  return (
    <PagePlaceholder
      title="Usage Limits & Quotas"
      description="Set spending limits and quotas per member or team."
    />
  );
}
