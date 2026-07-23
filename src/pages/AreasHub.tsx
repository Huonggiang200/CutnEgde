import { SEO } from "@/components/SEO";
import { TextLink } from "@/components/TextLink";
import { FinalCTA } from "@/components/FinalCTA";
import { areas } from "@/data/areas";
import { businessInfo } from "@/data/business";
import { Link } from "react-router-dom";

export function AreasHub() {
  return (
    <>
      <SEO 
        title={`Areas We Cover | ${businessInfo.primaryArea} Garden Services`}
        description={`We provide professional garden maintenance and landscaping services across ${businessInfo.primaryArea}.`}
      />
      
      <div className="pt-24 pb-12 md:pt-32 md:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-mist mb-16">
        <div className="max-w-3xl">
          <h1 className="font-newsreader text-[48px] leading-[0.9] md:text-[68px] lg:text-[76px] text-forest mb-6 italic font-medium">
            Areas we cover
          </h1>
          <p className="font-onest text-[17px] md:text-lg text-charcoal/80 leading-relaxed mb-8">
            Our primary service area is {businessInfo.primaryArea}. If you don't see your specific area listed below, please send us your postcode and we'll confirm if we can help.
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {areas.map(area => (
            <Link 
              key={area.id} 
              to={`/areas/${area.slug}`}
              className="group bg-white border border-moss/20 p-8 rounded-sm hover:border-forest transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <h2 className="font-newsreader text-3xl text-charcoal mb-4 group-hover:text-clay transition-colors">{area.name}</h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {area.postcodePrefixes.map(pc => (
                  <span key={pc} className="font-onest text-xs bg-mist text-forest px-2 py-1 rounded-sm">{pc}</span>
                ))}
              </div>
              <TextLink href={`/areas/${area.slug}`} showArrow>View area</TextLink>
            </Link>
          ))}
        </div>
      </div>
      
      <FinalCTA />
    </>
  );
}
