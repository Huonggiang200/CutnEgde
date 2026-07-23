import { useParams, Navigate } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClippedButton } from "@/components/ClippedButton";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FinalCTA } from "@/components/FinalCTA";
import { services } from "@/data/services";
import { businessInfo } from "@/data/business";

export function ServiceDetail() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = services.find(s => s.slug === serviceId);

  if (!service) {
    return <Navigate to="/404" replace />;
  }

  const h1Title = `${service.name} in ${businessInfo.primaryArea}`;

  return (
    <>
      <SEO 
        title={h1Title}
        description={service.fullDescription}
      />
      
      <div className="pt-8 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Breadcrumbs 
          items={[
            { label: "Services", href: "/services" },
            { label: service.name, href: `/services/${service.slug}` }
          ]} 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8">
          <div className="lg:col-span-7">
            <h1 className="font-newsreader text-4xl md:text-[56px] leading-[1.1] text-charcoal mb-6 tracking-tight">
              {h1Title}
            </h1>
            <p className="font-onest text-lg md:text-xl text-charcoal/80 mb-10 leading-relaxed">
              {service.fullDescription}
            </p>
            
            <div className="bg-white p-8 border border-moss/20 rounded-sm shadow-sm mb-12">
              <h2 className="font-onest font-medium text-xl text-forest mb-4">Work typically includes:</h2>
              <ul className="space-y-3">
                {service.includes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-clay mt-2 shrink-0" />
                    <span className="font-onest text-charcoal/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.faqs && service.faqs.length > 0 && (
              <div className="mb-16">
                <h2 className="font-newsreader text-3xl md:text-4xl text-charcoal mb-8">Frequently asked questions</h2>
                <FAQAccordion items={service.faqs} />
              </div>
            )}
          </div>
          
          <div className="lg:col-span-5">
            <div className="sticky top-28 bg-forest text-limestone p-8 clip-diagonal">
              <h3 className="font-newsreader text-3xl text-white mb-4">Request a quote</h3>
              <p className="font-onest text-limestone/80 mb-8 text-[15px]">
                Send your postcode and a few photos of the garden. We’ll review them and get back to you to discuss the work.
              </p>
              <ClippedButton href={`/get-a-quote?service=${service.slug}`} variant="secondary" className="w-full mb-4">
                Get a quote for {service.name.toLowerCase()}
              </ClippedButton>
              <p className="font-onest text-sm text-center text-limestone/60">
                Or call <a href={`tel:${businessInfo.telephone.replace(/\s+/g, '')}`} className="text-white hover:underline">{businessInfo.telephone}</a>
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <FinalCTA />
    </>
  );
}
