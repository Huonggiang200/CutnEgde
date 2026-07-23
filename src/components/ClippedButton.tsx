import React from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface ClippedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  className?: string;
}

export function ClippedButton({ href, variant = 'primary', children, className, ...props }: ClippedButtonProps) {
  const baseClasses = "group relative inline-flex items-center justify-center gap-2 h-[52px] px-6 md:px-8 font-onest font-bold text-sm uppercase tracking-wider transition-all duration-200 clip-diagonal overflow-hidden rounded-l-[8px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
  
  const variants = {
    primary: "bg-clay text-white hover:bg-clay/90 focus-visible:ring-clay",
    secondary: "bg-limestone text-forest hover:bg-limestone/90 border border-forest/10 focus-visible:ring-limestone focus-visible:ring-offset-forest",
  };

  const innerContent = (
    <>
      <span className="relative z-10">{children}</span>
      <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      {/* Hover effect layer */}
      <div className={cn(
        "absolute inset-0 z-0 translate-x-[-100%] transition-transform duration-300 ease-out group-hover:translate-x-0",
        variant === 'primary' ? "bg-forest" : "bg-white"
      )} />
    </>
  );

  if (href) {
    if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      return (
        <a href={href} className={cn(baseClasses, variants[variant], className)}>
          {innerContent}
        </a>
      );
    }
    return (
      <Link to={href} className={cn(baseClasses, variants[variant], className)}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button className={cn(baseClasses, variants[variant], className)} {...props}>
      {innerContent}
    </button>
  );
}
