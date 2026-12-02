import { Metadata } from "next/types";

import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Integrations",
  description: "Connect model providers and external tools.",
  canonical: "/dashboard/integrations",
});

export default function IntegrationsPage() {
  return (
    <PagePlaceholder
      title="Integrations"
      description="Connect model providers and external tools."
    />
  );
}
