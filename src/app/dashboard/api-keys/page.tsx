import { Metadata } from "next/types";

import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "API Keys",
  description: "Create and rotate API keys for the PearAI API.",
  canonical: "/dashboard/api-keys",
});

export default function ApiKeysPage() {
  return (
    <PagePlaceholder
      title="API Keys"
      description="Create and rotate API keys for the PearAI API."
    />
  );
}
