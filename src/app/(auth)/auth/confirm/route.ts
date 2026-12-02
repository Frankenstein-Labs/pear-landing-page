import { cookies } from "next/headers";
import { type EmailOtpType } from "@supabase/supabase-js";
import { type NextRequest, NextResponse } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";

import { safeRedirectPath, safeRedirectTarget } from "@/lib/utils";

type CookieToSet = { name: string; value: string; options?: CookieOptions };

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
    const cookieStore = await cookies();
    const cookiesToSet: CookieToSet[] = [];
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(list) {
            list.forEach((cookie) => {
              cookieStore.set(cookie.name, cookie.value, cookie.options);
              cookiesToSet.push(cookie);
            });
          },
        },
      },
    );

    const { error } = await supabase.auth.verifyOtp({ type, token_hash });
    if (!error) {
      const response = NextResponse.redirect(
        new URL(target, request.nextUrl.origin),
      );
      cookiesToSet.forEach(({ name, value, options }) =>
        response.cookies.set(name, value, options),
      );
      return response;
    }
  }

  // If verification fails or parameters are missing, redirect to sign-in.
  const signInUrl = new URL("/signin", request.nextUrl.origin);
  signInUrl.searchParams.set("message", "cannot-verify-otp");
  return NextResponse.redirect(signInUrl);
}
