"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";
import { useI18n, LOCALE_META, type Locale } from "@/lib/i18n/i18n-context";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const { t, locale, setLocale } = useI18n();
  const router = useRouter();
  const [email, setEmail] = useState("ava@hyperion.dev");
  const [password, setPassword] = useState("••••••••");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 500);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg px-4">
      <div className="absolute top-4 end-4 flex gap-1">
        {(Object.keys(LOCALE_META) as Locale[]).map((l) => (
          <button
            key={l}
            onClick={() => setLocale(l)}
            className={`hy-focus-ring rounded-win px-2.5 py-1 text-xs font-medium ${
              locale === l ? "bg-accent text-accent-fg" : "text-fg-muted hover:bg-bg-elevated"
            }`}
          >
            {LOCALE_META[l].flag} {LOCALE_META[l].label}
          </button>
        ))}
      </div>

      <div className="hy-card hy-acrylic w-full max-w-sm p-6 shadow-win-lg">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-win bg-accent text-accent-fg flex items-center justify-center font-bold">H</div>
          <div>
            <p className="font-semibold leading-none">{t("common.appName")}</p>
            <p className="text-[11px] text-fg-subtle mt-0.5 flex items-center gap-1"><Sparkles size={10} /> AI Project Management OS</p>
          </div>
        </div>

        <h1 className="text-lg font-semibold mb-0.5">{t("auth.welcomeBack")}</h1>
        <p className="text-sm text-fg-subtle mb-5">{t("auth.signInSubtitle")}</p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-fg-muted mb-1 block">{t("auth.email")}</label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="text-xs text-fg-muted mb-1 block">{t("auth.password")}</label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-1.5 text-fg-muted">
              <input type="checkbox" className="accent-accent" defaultChecked /> {t("auth.rememberDevice")}
            </label>
            <a href="#" className="text-accent hover:underline">{t("auth.forgotPassword")}</a>
          </div>
          <Button type="submit" variant="primary" className="w-full" disabled={loading}>
            {loading ? t("common.loading") : t("auth.signIn")}
          </Button>
        </form>

        <p className="text-xs text-fg-subtle text-center mt-4">
          {t("auth.noAccount")} <a href="#" className="text-accent hover:underline">{t("auth.createAccount")}</a>
        </p>
      </div>
    </div>
  );
}
