import { SEO } from "@/components/SEO";
import { FinalCTA } from "@/components/FinalCTA";
import { businessInfo } from "@/data/business";
import { Star } from "lucide-react";
import { ClippedButton } from "@/components/ClippedButton";

export function Reviews() {
  return (
    <>
      <SEO 
        title="Customer Reviews | Cut 'n' Edge Garden Services"
        description="See what customers across North Leeds say after we complete their garden maintenance, clearance or landscaping work."
      />
      
      <div className="pt-12 pb-20 md:pt-20 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h1 className="font-newsreader text-4xl md:text-[56px] text-charcoal mb-6 tracking-tight">
          What customers say after the work is done
        </h1>
        
        <div className="flex items-center gap-4 mb-16 p-6 bg-mist inline-flex border border-moss/20 rounded-sm">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} className="w-6 h-6 fill-clay text-clay" />
            ))}
          </div>
          <div className="font-onest text-charcoal border-l border-moss/30 pl-4">
            <span className="font-bold text-lg">{businessInfo.reviews.rating.toFixed(1)}/5</span>
            <span className="text-charcoal/70 ml-2">from {businessInfo.reviews.count} {businessInfo.reviews.platform} reviews</span>
          </div>
        </div>

        {/* Structured Placeholder for Approved Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
           <div className="border border-dashed border-moss/30 p-12 text-center rounded-sm bg-limestone/50">
             <p className="font-onest text-moss font-medium mb-2">Review Content Pending</p>
             <p className="font-onest text-moss/70 text-sm">Approved customer quotations will be displayed here once verified.</p>
           </div>
           <div className="border border-dashed border-moss/30 p-12 text-center rounded-sm bg-limestone/50">
             <p className="font-onest text-moss font-medium mb-2">Review Content Pending</p>
             <p className="font-onest text-moss/70 text-sm">Approved customer quotations will be displayed here once verified.</p>
           </div>
        </div>

        <div className="flex flex-col items-center justify-center p-8 bg-charcoal text-white rounded-sm">
          <p className="font-onest text-center mb-6">Read all verified reviews on {businessInfo.reviews.platform}.</p>
          <ClippedButton href="#" variant="secondary">View on {businessInfo.reviews.platform}</ClippedButton>
        </div>
      </div>
      
      <FinalCTA />
    </>
  );
}
