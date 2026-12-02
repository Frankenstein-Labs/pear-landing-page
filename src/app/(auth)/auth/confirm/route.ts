import { type EmailOtpType } from "@supabase/supabase-js";
import { type NextRequest, NextResponse } from "next/server";

import { createClient } from "@/utils/supabase/server";
import { safeRedirectPath, safeRedirectTarget } from "@/lib/utils";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = safeRedirectPath(searchParams.get("next"));
  const redirectUrl = searchParams.get("redirectUrl");

  // If redirectUrl is present, use it as the redirect target. Only relative
  // paths, same-origin URLs, and allow-listed desktop protocols are accepted.
  const target = redirectUrl
    ? safeRedirectTarget(
        decodeURIComponent(redirectUrl),
        request.nextUrl.origin,
        next,
      )
    : next;

  if (token_hash && type) {
    const supabase = await createClient();

    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash,
    });
    if (!error) {
      return NextResponse.redirect(new URL(target, request.nextUrl.origin));
    }
  }

  // If verification fails or parameters are missing, redirect to sign-in.
  const signInUrl = new URL("/signin", request.nextUrl.origin);
  signInUrl.searchParams.set("message", "cannot-verify-otp");
  return NextResponse.redirect(signInUrl);
}
