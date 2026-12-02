import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { safeRedirectPath } from "@/lib/utils";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  // if callback in param, means we should redirect to desktop pearai app instead and ignore "next"
  const callback = searchParams.get("callback");
  // if "next" is in param, use it as the redirect URL
  const next = safeRedirectPath(searchParams.get("next"));
  let authError = "";

  if (code) {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          },
        },
      },
    );
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const response = NextResponse.redirect(`${origin}${next}`);
      if (callback && data) {
        // if login in from desktop app
        return NextResponse.redirect(
          `${origin}${next}?callback=${encodeURIComponent(callback)}`,
        );
      }
      return response;
    }
    authError =
      error?.message ?? "Error during code exchange for oauth session";
  } else {
    authError = "No auth code in params";
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(
    `${origin}/auth/auth-code-error?error=${encodeURIComponent(authError)}`,
  );
}
