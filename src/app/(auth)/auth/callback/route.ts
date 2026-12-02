import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { safeRedirectPath } from "@/lib/utils";

type CookieToSet = { name: string; value: string; options?: CookieOptions };

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const callback = searchParams.get("callback");
  const next = safeRedirectPath(searchParams.get("next"));
  let authError = "";

  if (code) {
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
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const target =
        callback && data
          ? `${origin}${next}?callback=${encodeURIComponent(callback)}`
          : `${origin}${next}`;
      const response = NextResponse.redirect(target);
      cookiesToSet.forEach(({ name, value, options }) =>
        response.cookies.set(name, value, options),
      );
      return response;
    }
    authError =
      error?.message ?? "Error during code exchange for oauth session";
  } else {
    authError = "No auth code in params";
  }

  return NextResponse.redirect(
    `${origin}/auth/auth-code-error?error=${encodeURIComponent(authError)}`,
  );
}
