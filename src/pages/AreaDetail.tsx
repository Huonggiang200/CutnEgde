import { useParams, Navigate } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FinalCTA } from "@/components/FinalCTA";
import { ClippedButton } from "@/components/ClippedButton";
import { areas } from "@/data/areas";
import { services } from "@/data/services";
import { TextLink } from "@/components/TextLink";
import { Link } from "react-router-dom";

export function AreaDetail() {
  const { areaId } = useParams<{ areaId: string }>();
  const area = areas.find(a => a.slug === areaId);

  if (!area) {
    return <Navigate to="/404" replace />;
  }

  const h1Title = `Garden services in ${area.name}`;

  return (
    <>
      <SEO 
        title={`${h1Title} | North Leeds`}
        description={area.description}
      />
      
      <div className="pt-8 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Breadcrumbs 
          items={[
            { label: "Areas", href: "/areas" },
            { label: area.name, href: `/areas/${area.slug}` }
          ]} 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8">
          <div className="lg:col-span-8">
            <h1 className="font-newsreader text-4xl md:text-[56px] leading-[1.1] text-charcoal mb-6 tracking-tight">
              {h1Title}
            </h1>
            <p className="font-onest text-lg md:text-xl text-charcoal/80 mb-10 leading-relaxed">
              {area.description} We cover the {area.postcodePrefixes.join(', ')} postcode areas and surrounding streets.
            </p>

            <h2 className="font-newsreader text-3xl text-charcoal mb-6">Popular services in {area.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {services.slice(0, 4).map(service => (
                <Link to={`/services/${service.slug}`} key={service.id} className="block p-6 border border-moss/20 rounded-sm hover:border-forest transition-colors group">
                   <h3 className="font-newsreader text-2xl text-charcoal mb-2 group-hover:text-clay transition-colors">{service.name}</h3>
                   <TextLink href={`/services/${service.slug}`} className="text-sm">More details</TextLink>
                </Link>
              ))}
            </div>
            
            {/* Placeholder for local project evidence */}
            <div className="bg-mist/50 p-8 border border-moss/20 rounded-sm">
              <h2 className="font-newsreader text-2xl text-charcoal mb-4">Recent work in {area.name}</h2>
              <p className="font-onest text-charcoal/70 mb-6 text-[15px]">
                We regularly update our portfolio. View our recent projects to see the standard of our work across North Leeds.
              </p>
              <ClippedButton href="/our-work" variant="secondary">View portfolio</ClippedButton>
            </div>
          </div>
          
          <div className="lg:col-span-4">
             <div className="bg-charcoal text-white p-8 clip-diagonal sticky top-28">
              <h3 className="font-newsreader text-3xl mb-4">Need help with a garden in {area.name}?</h3>
              <p className="font-onest text-limestone/80 mb-8 text-[15px]">
                Send the postcode and a few photos. We'll confirm we cover your street and discuss the quote.
              </p>
              <ClippedButton href="/get-a-quote" className="w-full">Get a quote</ClippedButton>
            </div>
          </div>
        </div>
      </div>
      
      <FinalCTA />
    </>
  );
}
