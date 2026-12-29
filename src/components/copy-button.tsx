"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const t = useTranslations("contact");
  const [state, setState] = useState<"copy" | "copied" | "copyFailed">("copy");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("copyFailed");
    }
    setTimeout(() => setState("copy"), 2500);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="cursor-pointer bg-ink px-5 py-3 font-bold text-ground hover:underline"
    >
      <span aria-live="polite">{t(state)}</span>
    </button>
  );
}
