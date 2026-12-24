"use client";

import dynamic from "next/dynamic";

/**
 * Client boundary for the WebGL scene. `ssr: false` must live in a client
 * component, so this thin wrapper keeps the page a Server Component.
 */
const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full animate-pulse rounded-full bg-[radial-gradient(circle,rgba(0,229,223,0.22),transparent_68%)]" />
  ),
});

export function HeroScene3DClient() {
  return <HeroScene3D />;
}
