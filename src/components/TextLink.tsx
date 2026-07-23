import React from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  showArrow?: boolean;
}

export function TextLink({ href, children, className, showArrow = true }: TextLinkProps) {
  const baseClasses = "group inline-flex items-center gap-1.5 font-onest transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 rounded-sm";
  
  const innerContent = (
    <>
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-current transition-all duration-300 ease-out group-hover:w-full"></span>
      </span>
      {showArrow && <span className="text-[1.2em] transition-transform duration-200 group-hover:translate-x-1 leading-none">→</span>}
    </>
  );

  if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return (
      <a href={href} className={cn(baseClasses, "text-forest", className)}>
        {innerContent}
      </a>
    );
  }

  return (
    <Link to={href} className={cn(baseClasses, "text-forest", className)}>
      {innerContent}
    </Link>
  );
}
