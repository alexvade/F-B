"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { bg, border, ink, inkSoft, surface } from "@/lib/design-tokens";

// Shown in place of the whole app to everyone except super-admins while the
// app is under review. The gate itself lives in the (app) layout, which checks
// the real (not "view as") profile on the server.
export function UnderReview() {
  const router = useRouter();
  const [supabase] = useState(() => createClient());
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full px-4" style={{ background: bg }}>
      <div className="w-full max-w-md p-8 rounded-2xl" style={{ background: surface, border: `1px solid ${border}` }}>
        <img src="/icons/mark-black.png" alt="" width={36} height={36} className="mb-4" style={{ display: "block" }} />
        <h1 className="text-xl font-semibold mb-3" style={{ color: ink }}>
          Team Ops is under review
        </h1>
        <p className="text-sm leading-relaxed mb-3" style={{ color: ink }}>
          The app is currently being reviewed by our IT team to make sure it is compliant with our HPH AI Policy.
        </p>
        <p className="text-sm leading-relaxed mb-6" style={{ color: inkSoft }}>
          Thank you for your patience. We&apos;ll let you know once it is available to use again.
        </p>
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="text-sm font-medium px-4 py-2 rounded-lg disabled:opacity-50"
          style={{ border: `1px solid ${border}`, color: ink, background: bg }}
        >
          {signingOut ? "Signing out…" : "Sign out"}
        </button>
      </div>
    </div>
  );
}
