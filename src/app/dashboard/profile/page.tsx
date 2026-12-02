import { Metadata } from "next/types";
import { redirect } from "next/navigation";

import ProfileCard from "@/components/dashboard/profile-card";
import { constructMetadata } from "@/lib/utils";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = constructMetadata({
  title: "Profile",
  description: "Manage your personal profile and account details.",
  canonical: "/dashboard/profile",
});

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/signin?next=${encodeURIComponent("/dashboard/profile")}`);
  }

  return (
    <div className="max-w-3xl">
      <ProfileCard user={user} />
    </div>
  );
}
