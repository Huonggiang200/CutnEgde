import { businessInfo } from "@/data/business";
import { Star } from "lucide-react";

export function EvidenceStrip() {
  return (
    <div className="w-full bg-forest text-mist py-3 border-y border-white/5 font-onest text-[11px] font-bold tracking-widest uppercase">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-y-3 gap-x-6 opacity-90">
          <div className="flex items-center gap-2">
            <span>Active UK Ltd Company {businessInfo.companyNumber}</span>
          </div>
          <span className="hidden sm:block opacity-30">|</span>
          <div className="flex items-center gap-2">
            <span>{businessInfo.primaryArea} Specialists</span>
          </div>
          <span className="hidden sm:block opacity-30">|</span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <span className="font-bold text-white">{businessInfo.reviews.rating.toFixed(1)}/5 Rating</span>
              <span className="flex text-clay ml-1">
                <Star className="w-3 h-3 fill-clay" /><Star className="w-3 h-3 fill-clay" /><Star className="w-3 h-3 fill-clay" /><Star className="w-3 h-3 fill-clay" /><Star className="w-3 h-3 fill-clay" />
              </span>
            </div>
          </div>
          <span className="hidden lg:block opacity-30">|</span>
          <div className="hidden lg:flex items-center gap-2">
            <span>Real Local Evidence</span>
          </div>
        </div>
      </div>
    </div>
  );
}
