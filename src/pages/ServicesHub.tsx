import { SEO } from "@/components/SEO";
import { TextLink } from "@/components/TextLink";
import { FinalCTA } from "@/components/FinalCTA";
import { services } from "@/data/services";
import { Link } from "react-router-dom";

export function ServicesHub() {
  const maintenanceServices = services.filter(s => s.category === 'maintenance');
  const tidyServices = services.filter(s => s.category === 'tidy');
  const improveServices = services.filter(s => s.category === 'improve');

  return (
    <>
      <SEO 
        title="Garden Services in North Leeds"
        description="Choose the help your garden needs. We offer garden maintenance, tidy-ups, turfing, fencing and jet washing."
      />
      
      <div className="pt-24 pb-12 md:pt-32 md:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-mist mb-16">
        <div className="max-w-3xl">
          <h1 className="font-newsreader text-[48px] leading-[0.9] md:text-[68px] lg:text-[76px] text-forest mb-6 italic font-medium">
            Choose the help your garden needs.
          </h1>
          <p className="font-onest text-[17px] md:text-lg text-charcoal/80 leading-relaxed mb-8">
            Find the right service for your outdoor space, whether it needs bringing back into shape, keeping under control, or improving.
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="space-y-24">
          {/* Keep it under control */}
          <section>
            <div className="mb-8 border-b border-moss/20 pb-4">
              <h2 className="font-newsreader text-3xl md:text-4xl text-forest">Keep it under control</h2>
              <p className="font-onest text-charcoal/70 mt-2">Regular care for established gardens.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {maintenanceServices.map(service => (
                <Link to={`/services/${service.slug}`} key={service.id} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-sm">
                  <div className="bg-mist aspect-[4/3] mb-4 overflow-hidden clip-diagonal-bottom relative">
                    {service.image ? (
                      <img src={service.image} alt={service.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full bg-forest/5 group-hover:bg-forest/10 transition-colors" />
                    )}
                  </div>
                  <h3 className="font-newsreader text-2xl text-charcoal group-hover:text-clay transition-colors mb-2">{service.name}</h3>
                  <p className="font-onest text-charcoal/80 text-[15px] mb-4">{service.shortDescription}</p>
                  <span className="inline-flex items-center gap-1.5 font-onest text-forest transition-colors">
                    <span className="relative">
                      View service
                      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-current transition-all duration-300 ease-out group-hover:w-full"></span>
                    </span>
                    <span className="text-[1.2em] transition-transform duration-200 group-hover:translate-x-1 leading-none">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Bring it back into shape */}
          <section>
            <div className="mb-8 border-b border-moss/20 pb-4">
              <h2 className="font-newsreader text-3xl md:text-4xl text-forest">Bring it back into shape</h2>
              <p className="font-onest text-charcoal/70 mt-2">One-off resets and heavy clearance.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {tidyServices.map(service => (
                <Link to={`/services/${service.slug}`} key={service.id} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-sm">
                  <div className="bg-mist aspect-[4/3] mb-4 overflow-hidden clip-diagonal-bottom relative">
                    {service.image ? (
                      <img src={service.image} alt={service.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full bg-forest/5 group-hover:bg-forest/10 transition-colors" />
                    )}
                  </div>
                  <h3 className="font-newsreader text-2xl text-charcoal group-hover:text-clay transition-colors mb-2">{service.name}</h3>
                  <p className="font-onest text-charcoal/80 text-[15px] mb-4">{service.shortDescription}</p>
                  <span className="inline-flex items-center gap-1.5 font-onest text-forest transition-colors">
                    <span className="relative">
                      View service
                      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-current transition-all duration-300 ease-out group-hover:w-full"></span>
                    </span>
                    <span className="text-[1.2em] transition-transform duration-200 group-hover:translate-x-1 leading-none">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Improve the outdoor space */}
          <section>
            <div className="mb-8 border-b border-moss/20 pb-4">
              <h2 className="font-newsreader text-3xl md:text-4xl text-forest">Improve the outdoor space</h2>
              <p className="font-onest text-charcoal/70 mt-2">Turfing, fencing and jet washing projects.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {improveServices.map(service => (
                <Link to={`/services/${service.slug}`} key={service.id} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-sm">
                  <div className="bg-mist aspect-[4/3] mb-4 overflow-hidden clip-diagonal-bottom relative">
                    {service.image ? (
                      <img src={service.image} alt={service.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full bg-forest/5 group-hover:bg-forest/10 transition-colors" />
                    )}
                  </div>
                  <h3 className="font-newsreader text-2xl text-charcoal group-hover:text-clay transition-colors mb-2">{service.name}</h3>
                  <p className="font-onest text-charcoal/80 text-[15px] mb-4">{service.shortDescription}</p>
                  <span className="inline-flex items-center gap-1.5 font-onest text-forest transition-colors">
                    <span className="relative">
                      View service
                      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-current transition-all duration-300 ease-out group-hover:w-full"></span>
                    </span>
                    <span className="text-[1.2em] transition-transform duration-200 group-hover:translate-x-1 leading-none">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
      <FinalCTA />
    </>
  );
}
