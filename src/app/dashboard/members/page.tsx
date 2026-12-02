import { Metadata } from "next/types";

import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Members",
  description: "Invite members and manage their access.",
  canonical: "/dashboard/members",
});

export default function MembersPage() {
  return (
    <PagePlaceholder
      title="Members"
      description="Invite members and manage their access."
    />
  );
}
