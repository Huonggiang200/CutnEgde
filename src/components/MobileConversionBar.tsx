import { Link, useLocation } from "react-router-dom";
import { businessInfo } from "@/data/business";
import { Phone, CalendarCheck } from "lucide-react";

export function MobileConversionBar() {
  const location = useLocation();
  const isQuotePage = location.pathname === '/get-a-quote';

  if (isQuotePage) return null;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-charcoal text-white border-t border-white/10 safe-area-pb">
      <div className="flex">
        <a 
          href={`tel:${businessInfo.telephone.replace(/\s+/g, '')}`}
          className="flex-1 flex flex-col items-center justify-center py-3 border-r border-white/10 active:bg-white/5 transition-colors"
        >
          <Phone className="w-5 h-5 mb-1 text-limestone" />
          <span className="font-onest text-xs font-medium text-limestone">Call</span>
        </a>
        <Link 
          to="/get-a-quote"
          className="flex-[2] flex flex-col items-center justify-center py-3 bg-clay text-white active:bg-clay/90 transition-colors"
        >
          <CalendarCheck className="w-5 h-5 mb-1" />
          <span className="font-onest text-xs font-medium">Get a quote</span>
        </Link>
      </div>
    </div>
  );
}
