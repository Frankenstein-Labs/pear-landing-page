"use client";

import dynamic from "next/dynamic";

// `ssr: false` is only allowed inside Client Components in Next.js 15+.
const PostHogPageView = dynamic(() => import("./PostHogPageView"), {
  ssr: false,
});

export default function PostHogPageViewClient() {
  return <PostHogPageView />;
}
