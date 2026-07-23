import { ClippedButton } from "./ClippedButton";
import { businessInfo } from "@/data/business";

export function FinalCTA() {
  return (
    <section className="bg-charcoal py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-t border-mist">
      {/* Diagonal decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-forest/20 clip-diagonal-large pointer-events-none hidden lg:block" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="font-newsreader text-4xl md:text-[56px] text-white mb-6 tracking-tight italic font-medium">
          Tell us what is overgrown, overdue or needs improving.
        </h2>
        <p className="font-onest text-lg text-mist/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Add your postcode and a few photos. We’ll use them to understand the job and discuss the next step.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <ClippedButton href="/get-a-quote" variant="primary">
            Show us your garden
          </ClippedButton>
          <a 
            href={`tel:${businessInfo.telephone.replace(/\s+/g, '')}`}
            className="font-onest font-bold text-sm uppercase tracking-wider text-mist hover:text-white transition-colors flex items-center gap-2 group"
          >
            Call {businessInfo.telephone}
            <span className="block h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-full absolute -bottom-1 left-0"></span>
          </a>
        </div>
      </div>
    </section>
  );
}
