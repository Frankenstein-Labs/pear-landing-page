import { Metadata } from "next/types";

import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Usage & Consumption",
  description: "Track token consumption and model usage.",
  canonical: "/dashboard/usage",
});

export default function UsagePage() {
  return (
    <PagePlaceholder
      title="Usage & Consumption"
      description="Track token consumption and model usage."
    />
  );
}
