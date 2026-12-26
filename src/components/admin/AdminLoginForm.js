"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  LockPasswordIcon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";

export default function AdminLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Login failed. Please check your credentials.");
        setLoading(false);
        return;
      }

      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8FD] flex flex-col justify-between px-4 py-8">
      <div className="max-w-md w-full mx-auto my-auto">
        <div className="flex items-center justify-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full overflow-hidden ring-1 ring-slate-900/10 shrink-0">
              <Image
                src="/bytesencrypt_logo.jpg"
                alt="Bytes Encrypt Logo"
                width={36}
                height={36}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <span className="font-display text-2xl font-extrabold tracking-[-0.04em] text-[#081C44]">
              Bytes Encrypt
            </span>
          </Link>
        </div>

        <div className="rounded-2xl border border-[#E6ECF5] bg-white p-7 sm:p-9 shadow-[0_24px_60px_-20px_rgba(8,28,68,0.14)]">
          <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.14em] text-[#1F6FE5] font-semibold">
            <HugeiconsIcon icon={Shield01Icon} size={15} strokeWidth={2} />
            <span>Admin Portal</span>
          </div>

          <h1 className="mt-2 font-display text-2xl sm:text-[28px] font-extrabold tracking-[-0.02em] text-[#081C44]">
            Sign in to Dashboard
          </h1>
          <p className="mt-1.5 text-sm text-[#5D687D]">
            Manage published articles, media embeds, and drafts securely.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-semibold text-[#081C44] mb-1.5"
              >
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
                className="w-full rounded-lg border border-[#E6ECF5] bg-[#F5F8FD]/50 px-3.5 py-2.5 text-sm text-[#081C44] placeholder:text-[#5D687D]/60 focus:bg-white focus:outline-2 focus:outline-[#0B4FF0]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#081C44] mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-lg border border-[#E6ECF5] bg-[#F5F8FD]/50 px-3.5 py-2.5 text-sm text-[#081C44] placeholder:text-[#5D687D]/60 focus:bg-white focus:outline-2 focus:outline-[#0B4FF0]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B4FF0] hover:bg-[#083EC2] disabled:opacity-60 py-3 px-4 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(11,79,240,0.5)] transition-colors cursor-pointer"
            >
              <HugeiconsIcon
                icon={LockPasswordIcon}
                size={16}
                strokeWidth={1.9}
              />
              <span>{loading ? "Signing in..." : "Login"}</span>
              {!loading && (
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={15}
                  strokeWidth={2}
                />
              )}
            </button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs font-medium text-[#5D687D] hover:text-[#0B4FF0] transition-colors"
          >
            &larr; Return to Bytes Encrypt website
          </Link>
        </div>
      </div>
    </div>
  );
}
