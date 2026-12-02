import DashboardPage from "@/components/dashboard";
import { getUserAndSubscription } from "@/lib/data-fetching";
import { redirect } from "next/navigation";
import { constructMetadata } from "@/lib/utils";
import { Metadata } from "next/types";

export const metadata: Metadata = constructMetadata({
  title: "Billing & Subscriptions",
  description: "Manage your subscription, credits and invoices.",
  canonical: "/dashboard/billing",
});

export default async function Dashboard() {
  const {
    user,
    subscription,
    redirect: redirectTo,
    openAppQueryParams,
  } = await getUserAndSubscription();

  if (redirectTo || !user) {
    return redirect(redirectTo ?? "/signin");
  }

  // Extract access token from openAppQueryParams
  const accessToken =
    new URLSearchParams(openAppQueryParams).get("accessToken") ?? "";

  return (
    <DashboardPage
      subscription={subscription}
      openAppQueryParams={openAppQueryParams}
      user={user}
      accessToken={accessToken}
    />
  );
}
