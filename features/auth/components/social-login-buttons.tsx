"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import { useAuthStore } from "@/features/auth/store/auth-store";
import {
  loginWithGoogle,
  loginWithGithub,
  loginWithFacebook,
  loginWithApple,
} from "@/features/auth/services/social-login";

const PROVIDERS = [
  { id: "google", label: "Google", action: loginWithGoogle },
  { id: "github", label: "GitHub", action: loginWithGithub },
  { id: "facebook", label: "Facebook", action: loginWithFacebook },
  { id: "apple", label: "Apple", action: loginWithApple },
];

export function SocialLoginButtons() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleClick(id: string, action: () => Promise<any>) {
    setError(null);
    setLoadingId(id);
    try {
      const credential = await action();
      setUser(credential.user);
      router.push("/dashboard");
    } catch (err: any) {
      setError(
        err?.code === "auth/operation-not-allowed"
          ? "This sign-in method isn't enabled yet."
          : "Sign-in was cancelled or failed."
      );
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-xs text-slate-600">
        <div className="h-px flex-1 bg-white/10" />
        or continue with
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <div className="grid grid-cols-2 gap-2">
        {PROVIDERS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => handleClick(p.id, p.action)}
            disabled={loadingId !== null}
            className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 disabled:opacity-50"
          >
            {loadingId === p.id && <Loader2 size={14} className="animate-spin" />}
            {p.label}
          </button>
        ))}
      </div>

      {error && <p className="text-center text-xs text-rose-300">{error}</p>}
    </div>
  );
}
