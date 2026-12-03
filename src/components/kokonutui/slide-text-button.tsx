/**
 * @author: @kokonut-labs
 * @description: Slide Text Button with animated vertical text transition
 * @version: 1.0.0
 * @date: 2025-11-02
 * @license: MIT
 * @website: https://kokonutui.com
 * @github: https://github.com/kokonut-labs/kokonutui
 *
 * Adaptado para a MOE Atalaia (Vite, sem Next.js):
 * - <a> no lugar de next/link;
 * - `icon` opcional, repetido nos dois rótulos (ex.: ícone do WhatsApp);
 * - variant "site": só a mecânica do deslize; tamanho, cor e cantos vêm das classes do site (.btn .btn-wa).
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SlideTextButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  text?: string;
  hoverText?: string;
  href?: string;
  className?: string;
  variant?: "default" | "ghost" | "site";
  icon?: ReactNode;
  /** Fades and slides the button in when it mounts. */
  animateIn?: boolean;
}

export default function SlideTextButton({
  text = "Browse Components",
  hoverText,
  href = "/docs",
  className,
  variant = "default",
  icon,
  animateIn = true,
  ...props
}: SlideTextButtonProps) {
  const slideText = hoverText ?? text;
  const variantStyles =
    variant === "site"
      ? ""
      : variant === "ghost"
        ? "border border-black/10 text-black hover:bg-black/5 dark:border-white/10 dark:text-white dark:hover:bg-white/5"
        : "bg-black text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90";
  const sizeStyles =
    variant === "site"
      ? ""
      : "h-10 rounded-lg px-8 font-medium text-base tracking-tighter md:min-w-56 transition-[background-color,scale,opacity,translate] duration-[150ms,150ms,200ms,200ms] ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2 dark:focus-visible:outline-white";

  return (
    <a
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden active:scale-[0.97] motion-reduce:active:scale-100",
        sizeStyles,
        // CSS entrance from @starting-style: no JS and no wrapper element.
        // Reduced motion keeps the fade and drops the slide.
        animateIn &&
          "starting:translate-x-2 starting:opacity-0 motion-reduce:starting:translate-x-0",
        variantStyles,
        className
      )}
      href={href}
      {...props}
    >
      {/* Both labels share one grid cell, so the wider one sets the width
          and both stay centred; the hover label waits one row below. */}
      <span className="grid justify-items-center transition-transform duration-200 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none">
        <span className="col-start-1 row-start-1 flex items-center gap-[inherit] opacity-100 transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0">
          {icon}
          <span>{text}</span>
        </span>
        <span
          aria-hidden="true"
          className="col-start-1 row-start-1 flex translate-y-full items-center gap-[inherit] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {icon}
          <span>{slideText}</span>
        </span>
      </span>
    </a>
  );
}
