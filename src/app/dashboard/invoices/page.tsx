import { Metadata } from "next/types";

import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Invoices",
  description: "Download your invoices and receipts.",
  canonical: "/dashboard/invoices",
});

export default function InvoicesPage() {
  return (
    <PagePlaceholder
      title="Invoices"
      description="Download your invoices and receipts."
    />
  );
}
