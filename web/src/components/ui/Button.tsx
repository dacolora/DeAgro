"use client";

import Link from "next/link";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/icons";
import { trackEvent } from "@/lib/analytics";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-green text-cream hover:bg-brand-green-dark shadow-sm shadow-forest/10",
  secondary:
    "bg-cream text-forest border border-forest/15 hover:border-forest/30 hover:bg-forest/5",
  ghost: "text-forest hover:bg-forest/5",
};

export function Button({
  href,
  variant = "primary",
  icon = "arrow",
  className = "",
  children,
  external,
}: {
  href: string;
  variant?: Variant;
  icon?: "arrow" | "whatsapp" | "none";
  className?: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold font-heading tracking-wide transition-colors ${variants[variant]} ${className}`;

  const content = (
    <>
      {icon === "whatsapp" && <WhatsAppIcon className="h-4 w-4" />}
      {children}
      {icon === "arrow" && (
        <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          if (icon === "whatsapp") trackEvent("whatsapp_click", { href });
        }}
        className={`group ${classes}`}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`group ${classes}`}>
      {content}
    </Link>
  );
}
